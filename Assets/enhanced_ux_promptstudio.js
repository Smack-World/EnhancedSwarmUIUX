/**
 * Module 5: Prompt Studio — Split / Pop-out Window + Custom Sources & Update Check
 * - Crisp Swarm Classic trigger button next to Generate (align-self: flex-start, never stretches).
 * - 2 switchable window modes right in the header (persisted in localStorage):
 *     1. Split (default): Docked right-side split-screen that shrinks SwarmUI's root layout
 *        in real time so nothing is overlapped or hidden.
 *     3. Pop-out: Opens active source (URL or Blob URL for offline .html) in a standalone window
 *        for multi-monitor setups.
 * - Header controls: Source selector, Mode switcher (Split / Pop-out), Refresh, Paste -> Prompt,
 *   Gear Settings, Close, and Esc to close.
 * - Inline Gear Settings: Add/Edit/Delete custom sources (any URL or local .html in IndexedDB),
 *   set default source, link to author's GitHub Releases + 1-click Check for updates.
 */
(function () {
    'use strict';
    const UX = window.SwarmEnhancedUX;
    if (!UX) return;

    const BUILTIN_SOURCES = [
        {
            id: 'builtin_pose_gallery',
            name: 'AI Pose Gallery',
            type: 'url',
            url: 'https://ai-pose-gallery.anhao.app/',
            builtin: true
        },
        {
            id: 'builtin_v4',
            name: 'Brandon Library v4.4',
            type: 'url',
            url: 'https://smack-world.github.io/Brandon-Library/brandon-library-v4/',
            builtin: true
        },
        {
            id: 'builtin_v3',
            name: 'Brandon Library v3',
            type: 'url',
            url: 'https://smack-world.github.io/Brandon-Library/brandon-library-v3/',
            builtin: true
        }
    ];

    const RELEASES_PAGE_URL = 'https://github.com/Smack-World/Brandon-Library/releases/latest';
    const RELEASES_API_URL = 'https://api.github.com/repos/Smack-World/Brandon-Library/releases/latest';

    const LS_CUSTOM_SOURCES = 'eux_ps_custom_sources_v21';
    const LS_DEFAULT_SOURCE = 'eux_ps_default_source_v22';
    const LS_ACTIVE_SOURCE = 'eux_ps_active_source_v22';
    const LS_MODE = 'eux_ps_mode_v21'; // 'split' only (legacy 'float' migrates to 'split')
    const LS_SPLIT_WIDTH = 'eux_ps_split_width_px_v21';

    const IDB_NAME = 'SwarmEnhancedUX_PromptStudioDB';
    const IDB_STORE = 'files';

    function openDb() {
        return new Promise((resolve, reject) => {
            const req = indexedDB.open(IDB_NAME, 1);
            req.onupgradeneeded = () => {
                if (!req.result.objectStoreNames.contains(IDB_STORE)) {
                    req.result.createObjectStore(IDB_STORE);
                }
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async function saveOfflineHtml(key, fileName, htmlText) {
        const db = await openDb();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(IDB_STORE, 'readwrite');
            tx.objectStore(IDB_STORE).put({ fileName, htmlText, savedAt: Date.now() }, key);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    }

    async function loadOfflineHtml(key) {
        try {
            const db = await openDb();
            return await new Promise((resolve, reject) => {
                const tx = db.transaction(IDB_STORE, 'readonly');
                const req = tx.objectStore(IDB_STORE).get(key);
                req.onsuccess = () => resolve(req.result || null);
                req.onerror = () => reject(req.error);
            });
        } catch {
            return null;
        }
    }

    async function deleteOfflineHtml(key) {
        try {
            const db = await openDb();
            return await new Promise((resolve, reject) => {
                const tx = db.transaction(IDB_STORE, 'readwrite');
                tx.objectStore(IDB_STORE).delete(key);
                tx.oncomplete = () => resolve();
                tx.onerror = () => reject(tx.error);
            });
        } catch { /* ignore */ }
    }

    function loadCustomSources() {
        try {
            const raw = localStorage.getItem(LS_CUSTOM_SOURCES);
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr.filter(s => s && s.id && s.name) : [];
        } catch {
            return [];
        }
    }

    function saveCustomSources(list) {
        try {
            localStorage.setItem(LS_CUSTOM_SOURCES, JSON.stringify(list));
        } catch { /* ignore */ }
    }

    function getAllSources() {
        return [...BUILTIN_SOURCES, ...loadCustomSources()];
    }

    function getDefaultSourceId() {
        const id = localStorage.getItem(LS_DEFAULT_SOURCE) || 'builtin_pose_gallery';
        return getAllSources().some(s => s.id === id) ? id : 'builtin_pose_gallery';
    }

    function setDefaultSourceId(id) {
        try { localStorage.setItem(LS_DEFAULT_SOURCE, id); } catch { /* ignore */ }
    }

    let panelEl = null;
    let iframeEl = null;
    let settingsEl = null;
    let isOpen = false;
    let settingsOpen = false;
    const currentMode = 'split';
    try {
        if (localStorage.getItem(LS_MODE) !== 'split') localStorage.setItem(LS_MODE, 'split');
        localStorage.removeItem('eux_ps_float_rect_v21');
    } catch { /* ignore */ }
    let currentSourceId = localStorage.getItem(LS_ACTIVE_SOURCE) || getDefaultSourceId();
    if (!getAllSources().some(s => s.id === currentSourceId)) {
        currentSourceId = getDefaultSourceId();
    }
    let splitWidthPx = parseInt(localStorage.getItem(LS_SPLIT_WIDTH) || '0', 10) || 0;
    let activeBlobUrl = null;
    let editingSourceId = null;

    function getSourceById(id) {
        return getAllSources().find(s => s.id === id) || BUILTIN_SOURCES[0];
    }

    function clampSplitWidth(px) {
        const minW = 360;
        const maxW = Math.max(minW, Math.min(Math.floor(window.innerWidth * 0.8), window.innerWidth - 360));
        return Math.max(minW, Math.min(px, maxW));
    }

    function getEffectiveSplitWidth() {
        const target = splitWidthPx >= 360 ? splitWidthPx : Math.round(window.innerWidth * 0.44);
        return clampSplitWidth(target);
    }

    // SwarmUI's layout.js writes inline widths like calc(100vw - 28rem) onto the TOP section
    // (input sidebar, main image area, current image, batch, alt prompt region, image editor).
    // 'vw' ignores <body> width, so in Split mode we rewrite 100vw -> var(--eux-avail-w),
    // where --eux-avail-w = 100vw normally and calc(100vw - split width) when Split is active.
    let vwObserver = null;
    function rewriteVw(el) {
        const st = el.getAttribute && el.getAttribute('style');
        if (st && st.indexOf('100vw') !== -1) {
            el.setAttribute('style', st.replace(/100vw/g, 'var(--eux-avail-w)'));
        }
    }
    function patchViewportWidths() {
        document.querySelectorAll('[style*="100vw"]').forEach(rewriteVw);
        if (vwObserver) return;
        vwObserver = new MutationObserver(muts => {
            if (!isOpen) return;
            for (const m of muts) {
                if (m.type === 'attributes') {
                    if (panelEl && panelEl.contains(m.target)) continue;
                    rewriteVw(m.target);
                } else {
                    m.addedNodes.forEach(n => {
                        if (n.nodeType !== 1) return;
                        if (panelEl && (n === panelEl || panelEl.contains(n))) return;
                        rewriteVw(n);
                        n.querySelectorAll && n.querySelectorAll('[style*="100vw"]').forEach(rewriteVw);
                    });
                }
            }
        });
        vwObserver.observe(document.body, { attributes: true, attributeFilter: ['style'], subtree: true, childList: true });
    }

    function syncCenterPromptWidth() {
        try {
            if (!document.documentElement.classList.contains('eux-split-active')) {
                document.documentElement.style.removeProperty('--eux-center-w');
                return;
            }
            const center = document.querySelector('.current_image_wrapbox') || document.querySelector('.main-image-area');
            if (center) {
                const w = Math.max(280, Math.floor(center.getBoundingClientRect().width) - 8);
                document.documentElement.style.setProperty('--eux-center-w', w + 'px');
            }
        } catch {}
    }
    try {
        window.addEventListener('resize', () => requestAnimationFrame(syncCenterPromptWidth));
        const _roTarget = document.querySelector('.current_image_wrapbox');
        if (_roTarget && typeof ResizeObserver === 'function') {
            new ResizeObserver(() => syncCenterPromptWidth()).observe(_roTarget);
        }
    } catch {}

    function clearSplitLayout() {
        document.documentElement.classList.remove('eux-split-active');
        document.documentElement.style.removeProperty('--eux-split-width');
        document.documentElement.style.removeProperty('--eux-center-w');
        if (vwObserver) {
            vwObserver.disconnect();
            vwObserver = null;
        }
    }

    let applyingLayout = false;
    function applyLayout() {
        if (!panelEl || applyingLayout) return;
        applyingLayout = true;
        try {
            applyLayoutInner();
        } finally {
            applyingLayout = false;
        }
    }
    function applyLayoutInner() {

        if (!isOpen) {
            panelEl.classList.remove('eux-open', 'eux-ps-split');
            clearSplitLayout();
            window.dispatchEvent(new Event('resize'));
            return;
        }

        panelEl.classList.add('eux-open');

        panelEl.classList.add('eux-ps-split');
        const w = getEffectiveSplitWidth();
        panelEl.style.left = '';
        panelEl.style.top = '0px';
        panelEl.style.right = '0px';
        panelEl.style.height = '100vh';
        panelEl.style.width = w + 'px';
        document.documentElement.style.setProperty('--eux-split-width', w + 'px');
        document.documentElement.classList.add('eux-split-active');
        requestAnimationFrame(syncCenterPromptWidth);
        setTimeout(syncCenterPromptWidth, 120);
        patchViewportWidths();
        window.dispatchEvent(new Event('resize'));
    }

    function updateModeButtons() {
        if (!panelEl) return;
        const gearBtn = panelEl.querySelector('#eux-ps-settings-btn');
        if (gearBtn) gearBtn.classList.toggle('eux-btn-active', settingsOpen);
    }

    function populateSourceSelect() {
        if (!panelEl) return;
        const sel = panelEl.querySelector('#eux-ps-source-select');
        if (!sel) return;
        const all = getAllSources();
        if (!all.some(s => s.id === currentSourceId)) {
            currentSourceId = getDefaultSourceId();
        }
        sel.innerHTML = all.map(s => {
            const tag = s.type === 'offline' ? ' [HTML]' : '';
            return `<option value="${UX.escapeHtml(s.id)}">${UX.escapeHtml(s.name + tag)}</option>`;
        }).join('');
        sel.value = currentSourceId;
    }

    async function loadFrameSource(forceReload = false) {
        if (!iframeEl) return;
        const src = getSourceById(currentSourceId);
        if (!src) return;

        try {
            if (src.type === 'offline') {
                const saved = await loadOfflineHtml(src.id);
                if (saved && saved.htmlText) {
                    iframeEl.removeAttribute('src');
                    if (forceReload) iframeEl.srcdoc = '';
                    iframeEl.srcdoc = saved.htmlText;
                } else {
                    iframeEl.removeAttribute('src');
                    iframeEl.srcdoc = `<html><body style="background:#1a1b20;color:#d6d8e0;font-family:sans-serif;padding:24px;">
                        <h3>Local HTML not found</h3>
                        <p>Open Settings (⚙) to upload an offline .html file for this source.</p>
                    </body></html>`;
                }
            } else {
                iframeEl.removeAttribute('srcdoc');
                const targetUrl = src.url || BUILTIN_SOURCES[0].url;
                if (forceReload) {
                    iframeEl.src = 'about:blank';
                    setTimeout(() => { if (iframeEl) iframeEl.src = targetUrl; }, 30);
                } else {
                    iframeEl.src = targetUrl;
                }
            }
        } catch (err) {
            UX.toast(err.message, true);
        }
    }

    async function openPopoutWindow() {
        const src = getSourceById(currentSourceId);
        if (!src) return;

        let urlToOpen = src.url || BUILTIN_SOURCES[0].url;
        if (src.type === 'offline') {
            const saved = await loadOfflineHtml(src.id);
            if (!saved || !saved.htmlText) {
                UX.toast('No offline HTML saved for this source.', true);
                return;
            }
            if (activeBlobUrl) {
                try { URL.revokeObjectURL(activeBlobUrl); } catch { /* ignore */ }
            }
            const blob = new Blob([saved.htmlText], { type: 'text/html;charset=utf-8' });
            activeBlobUrl = URL.createObjectURL(blob);
            urlToOpen = activeBlobUrl;
        }

        const pop = window.open(urlToOpen, 'PromptStudioPopout', 'width=960,height=900,resizable=yes,scrollbars=yes');
        if (!pop) {
            UX.toast('Popup blocked by browser. Allow popups for SwarmUI to use Pop-out.', true);
            return;
        }
        closePanel();
    }

    async function pasteClipboardToPrompt() {
        try {
            const text = await navigator.clipboard.readText();
            if (!text || !text.trim()) {
                UX.toast(UX.t('clipboardFail'), true);
                return;
            }
            const promptEl = document.getElementById('alt_prompt_textbox')
                || document.getElementById('input_prompt')
                || document.querySelector('textarea[id*="prompt"]');
            if (!promptEl) {
                UX.toast('Prompt textbox not found.', true);
                return;
            }
            promptEl.value = text;
            UX.fireNativeInputChange(promptEl);
            UX.toast(UX.t('clipboardPasted'));
        } catch {
            UX.toast(UX.t('clipboardFail'), true);
        }
    }

    function renderSettingsPanel() {
        if (!settingsEl) return;
        const all = getAllSources();
        const defId = getDefaultSourceId();
        const editing = editingSourceId ? loadCustomSources().find(s => s.id === editingSourceId) : null;

        const rowsHtml = all.map(s => {
            const isDef = s.id === defId;
            const sub = s.type === 'offline' ? ('Local HTML: ' + (s.fileName || 'saved')) : s.url;
            return `
                <div class="eux-ps-src-row" data-id="${UX.escapeHtml(s.id)}">
                    <div class="eux-ps-src-meta">
                        <div class="eux-ps-src-name">
                            ${UX.escapeHtml(s.name)}
                            ${isDef ? `<span class="eux-badge-inline">${UX.escapeHtml(UX.t('defaultBadge'))}</span>` : ''}
                        </div>
                        <div class="eux-ps-src-url">${UX.escapeHtml(sub)}</div>
                    </div>
                    <div class="eux-ps-src-btns">
                        ${!isDef ? `<button type="button" class="basic-button eux-btn eux-btn-sm" data-sact="default" data-id="${UX.escapeHtml(s.id)}">${UX.escapeHtml(UX.t('setDefault'))}</button>` : ''}
                        ${!s.builtin ? `
                            <button type="button" class="basic-button eux-btn eux-btn-sm" data-sact="edit" data-id="${UX.escapeHtml(s.id)}">${UX.escapeHtml(UX.t('edit'))}</button>
                            <button type="button" class="basic-button eux-btn eux-btn-sm eux-btn-danger" data-sact="del" data-id="${UX.escapeHtml(s.id)}">${UX.icon('trash', 12)}</button>
                        ` : ''}
                    </div>
                </div>
            `;
        }).join('');

        settingsEl.innerHTML = `
            <div class="eux-ps-settings-inner">
                <div class="eux-ps-settings-head">
                    <strong>${UX.icon('settings', 14)} ${UX.escapeHtml(UX.t('customSources'))}</strong>
                    <button type="button" class="basic-button eux-btn eux-btn-sm" id="eux-ps-settings-close">${UX.icon('close', 13)} ${UX.escapeHtml(UX.t('close'))}</button>
                </div>

                <div class="eux-ps-ux-box">
                    <div class="eux-ps-form-title">${UX.escapeHtml(UX.t('uxSettingsTitle'))}</div>
                    <label class="eux-ps-toggle-row">
                        <input type="checkbox" id="eux-cfg-comfy-theme"${UX.config.comfyTheme !== false ? ' checked' : ''}>
                        <span><strong>${UX.escapeHtml(UX.t('comfyThemeLabel'))}</strong><small>${UX.escapeHtml(UX.t('comfyThemeHint'))}</small></span>
                    </label>
                    <label class="eux-ps-toggle-row">
                        <input type="checkbox" id="eux-cfg-perf-mode"${UX.config.perfMode !== false ? ' checked' : ''}>
                        <span><strong>${UX.escapeHtml(UX.t('perfModeLabel'))}</strong><small>${UX.escapeHtml(UX.t('perfModeHint'))}</small></span>
                    </label>
                    <label class="eux-ps-toggle-row">
                        <input type="checkbox" id="eux-cfg-fast-delete"${UX.config.fastDelete !== false ? ' checked' : ''}>
                        <span><strong>${UX.escapeHtml(UX.t('fastDeleteLabel'))}</strong><small>${UX.escapeHtml(UX.t('fastDeleteHint'))}</small></span>
                    </label>
                </div>

                <div class="eux-ps-src-list">${rowsHtml}</div>

                <div class="eux-ps-form">
                    <div class="eux-ps-form-title">${UX.escapeHtml(editing ? UX.t('editSource') : UX.t('addSource'))}</div>
                    <div class="eux-ps-form-grid">
                        <label>
                            <span>${UX.escapeHtml(UX.t('sourceName'))}</span>
                            <input type="text" id="eux-ps-f-name" class="eux-input" placeholder="e.g. Pose Gallery / Prompt Tool" value="${UX.escapeHtml(editing ? editing.name : '')}">
                        </label>
                        <label>
                            <span>${UX.escapeHtml(UX.t('sourceUrl'))}</span>
                            <input type="url" id="eux-ps-f-url" class="eux-input" placeholder="https://..." value="${UX.escapeHtml(editing && editing.type === 'url' ? editing.url : '')}">
                        </label>
                    </div>
                    <div class="eux-ps-form-row">
                        <label class="basic-button eux-btn eux-btn-sm" style="cursor:pointer;">
                            ${UX.icon('file', 13)} ${UX.escapeHtml(UX.t('uploadLocalHtml'))}
                            <input type="file" id="eux-ps-f-file" accept=".html,.htm" style="display:none;">
                        </label>
                        <span id="eux-ps-f-filename" class="eux-ps-muted">${UX.escapeHtml(editing && editing.type === 'offline' ? (editing.fileName || '') : '')}</span>
                        <div style="margin-left:auto;display:flex;gap:6px;">
                            ${editing ? `<button type="button" class="basic-button eux-btn eux-btn-sm" id="eux-ps-f-cancel">${UX.escapeHtml(UX.t('cancel'))}</button>` : ''}
                            <button type="button" class="basic-button eux-btn eux-btn-sm eux-btn-primary" id="eux-ps-f-save">${UX.icon('plus', 13)} ${UX.escapeHtml(UX.t('save'))}</button>
                        </div>
                    </div>
                </div>

                <div class="eux-ps-updates-box">
                    <div class="eux-ps-updates-row">
                        <a href="${RELEASES_PAGE_URL}" target="_blank" rel="noopener noreferrer" class="basic-button eux-btn eux-btn-sm" style="text-decoration:none;">
                            ${UX.icon('external', 13)} ${UX.escapeHtml(UX.t('authorReleases'))}
                        </a>
                        <button type="button" class="basic-button eux-btn eux-btn-sm" id="eux-ps-check-updates">
                            ${UX.icon('refresh', 13)} ${UX.escapeHtml(UX.t('checkUpdates'))}
                        </button>
                    </div>
                    <div id="eux-ps-update-status" class="eux-ps-muted"></div>
                </div>
            </div>
        `;

        let pendingHtmlText = null;
        let pendingFileName = editing && editing.type === 'offline' ? (editing.fileName || '') : '';

        settingsEl.querySelector('#eux-ps-settings-close').addEventListener('click', () => {
            settingsOpen = false;
            editingSourceId = null;
            settingsEl.style.display = 'none';
            updateModeButtons();
        });

        settingsEl.querySelector('#eux-cfg-comfy-theme')?.addEventListener('change', e => {
            UX.config.comfyTheme = !!e.target.checked;
            UX.saveConfig();
        });
        settingsEl.querySelector('#eux-cfg-perf-mode')?.addEventListener('change', e => {
            UX.config.perfMode = !!e.target.checked;
            UX.saveConfig();
        });
        settingsEl.querySelector('#eux-cfg-fast-delete')?.addEventListener('change', e => {
            UX.config.fastDelete = !!e.target.checked;
            UX.saveConfig();
        });

        settingsEl.querySelector('#eux-ps-f-file').addEventListener('change', async e => {
            const file = e.target.files?.[0];
            if (!file) return;
            pendingHtmlText = await file.text();
            pendingFileName = file.name;
            const fnEl = settingsEl.querySelector('#eux-ps-f-filename');
            if (fnEl) fnEl.textContent = file.name;
            const nameInput = settingsEl.querySelector('#eux-ps-f-name');
            if (nameInput && !nameInput.value.trim()) {
                nameInput.value = file.name.replace(/\.html?$/i, '');
            }
            const urlInput = settingsEl.querySelector('#eux-ps-f-url');
            if (urlInput) urlInput.value = '';
        });

        settingsEl.querySelector('#eux-ps-f-cancel')?.addEventListener('click', () => {
            editingSourceId = null;
            renderSettingsPanel();
        });

        settingsEl.querySelector('#eux-ps-f-save').addEventListener('click', async () => {
            const name = (settingsEl.querySelector('#eux-ps-f-name')?.value || '').trim();
            const url = (settingsEl.querySelector('#eux-ps-f-url')?.value || '').trim();
            if (!name) {
                UX.toast('Enter a source name.', true);
                return;
            }
            const isOffline = Boolean(pendingHtmlText) || (!url && editing && editing.type === 'offline');
            if (!isOffline && !url) {
                UX.toast('Enter a URL or upload a local .html file.', true);
                return;
            }

            const list = loadCustomSources();
            const id = editing ? editing.id : ('custom_' + Date.now());
            const entry = isOffline
                ? { id, name, type: 'offline', fileName: pendingFileName || 'local.html', builtin: false }
                : { id, name, type: 'url', url, builtin: false };

            if (isOffline && pendingHtmlText) {
                await saveOfflineHtml(id, entry.fileName, pendingHtmlText);
            }

            const idx = list.findIndex(s => s.id === id);
            if (idx >= 0) list[idx] = entry;
            else list.push(entry);

            saveCustomSources(list);
            editingSourceId = null;
            currentSourceId = id;
            localStorage.setItem(LS_ACTIVE_SOURCE, id);
            populateSourceSelect();
            await loadFrameSource();
            renderSettingsPanel();
            UX.toast(isOffline ? UX.t('offlineSaved') : UX.t('sourceSaved'));
        });

        settingsEl.querySelectorAll('[data-sact="default"]').forEach(btn => {
            btn.addEventListener('click', () => {
                setDefaultSourceId(btn.dataset.id);
                renderSettingsPanel();
            });
        });

        settingsEl.querySelectorAll('[data-sact="edit"]').forEach(btn => {
            btn.addEventListener('click', () => {
                editingSourceId = btn.dataset.id;
                renderSettingsPanel();
            });
        });

        settingsEl.querySelectorAll('[data-sact="del"]').forEach(btn => {
            btn.addEventListener('click', async () => {
                const id = btn.dataset.id;
                const list = loadCustomSources().filter(s => s.id !== id);
                saveCustomSources(list);
                await deleteOfflineHtml(id);
                if (getDefaultSourceId() === id) setDefaultSourceId('builtin_v4');
                if (currentSourceId === id) {
                    currentSourceId = getDefaultSourceId();
                    localStorage.setItem(LS_ACTIVE_SOURCE, currentSourceId);
                    await loadFrameSource();
                }
                if (editingSourceId === id) editingSourceId = null;
                populateSourceSelect();
                renderSettingsPanel();
            });
        });

        settingsEl.querySelector('#eux-ps-check-updates').addEventListener('click', async () => {
            const statusEl = settingsEl.querySelector('#eux-ps-update-status');
            if (statusEl) statusEl.textContent = UX.t('checkingUpdates');
            try {
                const resp = await fetch(RELEASES_API_URL, { headers: { Accept: 'application/vnd.github+json' } });
                if (!resp.ok) throw new Error('HTTP ' + resp.status);
                const data = await resp.json();
                const tag = data.tag_name || data.name || 'latest';
                const dateStr = data.published_at ? new Date(data.published_at).toLocaleDateString() : '';
                const href = data.html_url || RELEASES_PAGE_URL;
                if (statusEl) {
                    statusEl.innerHTML = `<span>${UX.escapeHtml(UX.t('latestVersion', { tag, date: dateStr }))}</span> — <a href="${UX.escapeHtml(href)}" target="_blank" rel="noopener noreferrer" style="color:var(--eux-text);text-decoration:underline;">${UX.escapeHtml(data.name || tag)}</a>`;
                }
            } catch (err) {
                if (statusEl) statusEl.textContent = UX.t('updateCheckFail', { err: err?.message || 'network error' });
            }
        });
    }

    function wireSplitResize(handle) {
        let dragging = false;
        let startX = 0;
        let startWidth = 0;

        handle.addEventListener('mousedown', e => {
            if (currentMode !== 'split') return;
            e.preventDefault();
            dragging = true;
            startX = e.clientX;
            startWidth = panelEl.getBoundingClientRect().width;
            panelEl.classList.add('eux-drawer-resizing');
            if (iframeEl) iframeEl.style.pointerEvents = 'none';
            document.body.style.userSelect = 'none';
        });

        window.addEventListener('mousemove', e => {
            if (!dragging) return;
            const delta = startX - e.clientX;
            const nextW = clampSplitWidth(Math.round(startWidth + delta));
            splitWidthPx = nextW;
            panelEl.style.width = nextW + 'px';
            document.documentElement.style.setProperty('--eux-split-width', nextW + 'px');
                requestAnimationFrame(syncCenterPromptWidth);
        });

        window.addEventListener('mouseup', () => {
            if (!dragging) return;
            dragging = false;
            panelEl.classList.remove('eux-drawer-resizing');
            if (iframeEl) iframeEl.style.pointerEvents = '';
            document.body.style.userSelect = '';
            if (splitWidthPx >= 360) {
                try { localStorage.setItem(LS_SPLIT_WIDTH, String(splitWidthPx)); } catch { /* ignore */ }
            }
            window.dispatchEvent(new Event('resize'));
        });
    }

    function ensurePanel() {
        if (panelEl && panelEl.isConnected) return panelEl;

        panelEl = document.createElement('div');
        panelEl.id = 'eux-prompt-studio-drawer';
        panelEl.className = 'eux-drawer';
        panelEl.innerHTML = `
            <div class="eux-drawer-resize-handle" id="eux-ps-resize-handle" title="Drag to resize"></div>
            <div class="eux-drawer-header" id="eux-ps-header">
                <strong class="eux-drawer-title">${UX.icon('comfyNode', 14)} Prompt Studio</strong>
                <select id="eux-ps-source-select" class="eux-select eux-ps-source-select"></select>
                <div class="eux-drawer-actions">
                    <div class="eux-ps-mode-group" role="group" aria-label="Window Mode">
                        <button type="button" class="basic-button eux-btn eux-btn-sm eux-ps-open-tab-btn" id="eux-ps-open-tab" title="${UX.escapeHtml(UX.t('openInNewTab'))}">↗ ${UX.escapeHtml(UX.t('openInNewTab'))}</button>
                        <button type="button" class="basic-button eux-btn eux-btn-sm" id="eux-ps-mode-popout" title="${UX.escapeHtml(UX.t('popoutWindow'))}">${UX.icon('external', 13)}</button>
                    </div>
                    <button type="button" class="basic-button eux-btn eux-btn-sm" id="eux-ps-refresh" title="${UX.escapeHtml(UX.t('refreshFrame'))}">${UX.icon('refresh', 13)}</button>
                    <button type="button" class="basic-button eux-btn eux-btn-sm eux-btn-primary" id="eux-ps-paste" title="${UX.escapeHtml(UX.t('pasteToPrompt'))}">${UX.icon('clipboard', 13)} ${UX.escapeHtml(UX.t('pasteToPrompt'))}</button>
                    <button type="button" class="basic-button eux-btn eux-btn-sm" id="eux-ps-settings-btn" title="${UX.escapeHtml(UX.t('settings'))}">${UX.icon('settings', 13)}</button>
                    <button type="button" class="basic-button eux-btn eux-btn-sm" id="eux-ps-close" title="${UX.escapeHtml(UX.t('close'))}">${UX.icon('close', 13)}</button>
                </div>
            </div>
            <div class="eux-ps-body">
                <iframe class="eux-drawer-frame" id="eux-ps-frame" sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-popups allow-modals"></iframe>
                <div class="eux-ps-settings-overlay" id="eux-ps-settings" style="display:none;"></div>
            </div>
        `;

        document.body.appendChild(panelEl);
        iframeEl = panelEl.querySelector('#eux-ps-frame');
        settingsEl = panelEl.querySelector('#eux-ps-settings');

        populateSourceSelect();
        wireSplitResize(panelEl.querySelector('#eux-ps-resize-handle'));

        panelEl.querySelector('#eux-ps-source-select').addEventListener('change', e => {
            currentSourceId = e.target.value;
            localStorage.setItem(LS_ACTIVE_SOURCE, currentSourceId);
            loadFrameSource();
        });

        panelEl.querySelector('#eux-ps-mode-popout').addEventListener('click', openPopoutWindow);
        panelEl.querySelector('#eux-ps-open-tab').addEventListener('click', async () => {
            const src = getSourceById(currentSourceId);
            if (!src) return;
            if (src.type === 'offline') {
                openPopoutWindow();
            } else if (src.url) {
                window.open(src.url, '_blank', 'noopener,noreferrer');
            }
        });
        panelEl.querySelector('#eux-ps-refresh').addEventListener('click', () => loadFrameSource(true));
        panelEl.querySelector('#eux-ps-paste').addEventListener('click', pasteClipboardToPrompt);

        panelEl.querySelector('#eux-ps-settings-btn').addEventListener('click', () => {
            settingsOpen = !settingsOpen;
            if (settingsOpen) {
                renderSettingsPanel();
                settingsEl.style.display = 'flex';
            } else {
                editingSourceId = null;
                settingsEl.style.display = 'none';
            }
            updateModeButtons();
        });

        panelEl.querySelector('#eux-ps-close').addEventListener('click', closePanel);

        window.addEventListener('resize', () => {
            if (isOpen) applyLayout();
        });

        return panelEl;
    }

    function openPanel() {
        ensurePanel();
        isOpen = true;
        populateSourceSelect();
        applyLayout();
        if (!iframeEl.src && !iframeEl.srcdoc) {
            loadFrameSource();
        }
    }

    function closePanel() {
        isOpen = false;
        settingsOpen = false;
        if (settingsEl) settingsEl.style.display = 'none';
        applyLayout();
    }

    function findPromptButtonMount() {
        const genBtn = document.getElementById('alt_generate_button');
        if (genBtn && genBtn.parentElement) return genBtn.parentElement;
        const candidates = [
            document.getElementById('alt_prompt_buttons'),
            document.querySelector('.alt-prompt-buttons-wrapper'),
            document.querySelector('#alt_prompt_region .alt_prompt_buttons'),
            document.getElementById('alt_prompt_region')
        ];
        for (const el of candidates) {
            if (el) return el;
        }
        return null;
    }

    function syncPromptButtonHeight(btn) {
        if (!btn) return;
        const genBtn = document.getElementById('alt_generate_button');
        if (!genBtn) return;
        const h = Math.round(genBtn.getBoundingClientRect().height);
        if (h >= 24 && h <= 80) {
            btn.style.height = h + 'px';
        }
        const r = getComputedStyle(genBtn).borderTopLeftRadius;
        if (r && r !== '0px') {
            btn.style.borderRadius = r;
        }
    }

    function mountPromptButton() {
        let btn = document.getElementById('eux-prompt-studio-trigger');
        if (btn && btn.isConnected) {
            const want = UX.config.showPromptStudio ? '' : 'none';
            if (btn.style.display !== want) btn.style.display = want;
            return;
        }

        const mount = findPromptButtonMount();
        if (!mount) return;

        btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'eux-prompt-studio-trigger';
        btn.className = 'basic-button eux-btn eux-btn-sm eux-prompt-studio-btn';
        btn.innerHTML = UX.icon('comfyNode', 14) + ' ' + UX.bi('promptStudio');
        btn.style.display = UX.config.showPromptStudio ? '' : 'none';

        mount.appendChild(btn);
        syncPromptButtonHeight(btn);
    }

    // Resilient document-level delegated click handler
    document.addEventListener('click', e => {
        const trigger = e.target && typeof e.target.closest === 'function'
            ? e.target.closest('#eux-prompt-studio-trigger')
            : null;
        if (!trigger) return;
        e.preventDefault();
        e.stopPropagation();
        if (isOpen) closePanel();
        else openPanel();
    });

    // Esc key closes settings first, then panel
    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape' || !isOpen) return;
        if (settingsOpen && settingsEl) {
            settingsOpen = false;
            editingSourceId = null;
            settingsEl.style.display = 'none';
            updateModeButtons();
        } else {
            closePanel();
        }
    });

    UX.onReady(() => {
        mountPromptButton();
        setInterval(mountPromptButton, 5000);
        window.addEventListener('resize', () => { const b = document.getElementById('eux-prompt-studio-trigger'); if (b) syncPromptButtonHeight(b); }, { passive: true });
        UX.onConfigChange(() => {
            const btn = document.getElementById('eux-prompt-studio-trigger');
            if (btn) btn.innerHTML = UX.icon('comfyNode', 14) + ' ' + UX.bi('promptStudio');
            mountPromptButton();
        });
    });

    // ------------------------------------------------------------------
    // Prompt paste rails: slim vertical dual control tucked along the left
    // inner edge of #alt_prompt_textbox and #alt_negativeprompt_textbox.
    //   Top half (crimson):     Paste & Replace  — replaces the whole field.
    //   Bottom half (slate-blue): Paste at Cursor — inserts at the caret/selection.
    // Both keep Ctrl+Z undo (execCommand 'insertText') and guard empty clipboard.
    // Height/position follow the textarea's rendered box (ResizeObserver).
    // ------------------------------------------------------------------
    const PASTE_RAIL_ICON = '<svg class="esux-paste-rail-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4"/><path d="M8.5 10.5h7"/><path d="M13.3 8.3l2.2 2.2-2.2 2.2"/><path d="M15.5 16.5h-7"/><path d="M10.7 14.3l-2.2 2.2 2.2 2.2"/></svg>';
    const PASTE_CURSOR_ICON = '<svg class="esux-paste-rail-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3.5" width="12" height="17" rx="2"/><path d="M7.5 4V2.8h5V4"/><path d="M7 9h6"/><path d="M7 12.5h4"/><path d="M19.5 8v11"/><path d="M17.5 8h4"/><path d="M17.5 19h4"/><path d="M12.5 16h4"/><path d="M14.8 14.2l-2.2 1.8 2.2 1.8"/></svg>';
    const CLEAR_ICON = '<svg class="esux-paste-rail-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15.5L13.2 6.3a1.8 1.8 0 0 1 2.6 0l3.9 3.9a1.8 1.8 0 0 1 0 2.6L14.5 18H8.2z"/><path d="M9.3 10.2l5.5 5.5"/><path d="M12 18h8"/></svg>';
    const COPY_ICON = '<svg class="esux-paste-rail-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="12" rx="2"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/></svg>';
    const PASTE_RAIL_CHECK = '<svg class="esux-paste-rail-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    const pasteRails = [];
    const lastSel = new WeakMap();

    // Last caret/selection per textarea. hasCaret stays false until the user actually
    // placed the cursor / selection there; until then Paste-at-Cursor appends at the end.
    function rememberSel(el, userPlaced = true) {
        try {
            if (typeof el.selectionStart !== 'number') return;
            const prev = lastSel.get(el);
            lastSel.set(el, { start: el.selectionStart, end: el.selectionEnd, dir: el.selectionDirection || 'none', hasCaret: userPlaced || !!(prev && prev.hasCaret) });
        } catch { /* ignore */ }
    }

    function caretForInsert(el, captured) {
        const len = el.value.length;
        const endSel = { start: len, end: len, dir: 'none' };
        if (captured && captured.hasCaret !== false && typeof captured.start === 'number') return captured;
        const last = lastSel.get(el);
        if (last && last.hasCaret) return last;
        return endSel;
    }

    function pasteRailLabel(rail) {
        const top = rail.querySelector('.esux-paste-replace');
        const bot = rail.querySelector('.esux-paste-cursor');
        if (top) { top.title = UX.t('pasteReplaceTip'); top.setAttribute('aria-label', UX.t('pasteReplace')); }
        if (bot) { bot.title = UX.t('pasteCursorTip'); bot.setAttribute('aria-label', UX.t('pasteCursor')); }
        const clr = rail.querySelector('.esux-paste-clear');
        if (clr) { clr.title = UX.t('clearPromptTip'); clr.setAttribute('aria-label', UX.t('clearPrompt')); }
        const cpy = rail.querySelector('.esux-paste-copy');
        if (cpy) { cpy.title = UX.t('copyPromptTip'); cpy.setAttribute('aria-label', UX.t('copyPrompt')); }
    }

    function flashPasteRail(btn, cls, icon) {
        btn.classList.remove('esux-paste-done', 'esux-paste-warn');
        void btn.offsetWidth;
        btn.classList.add(cls);
        const ico = btn.querySelector('.esux-paste-rail-ico-wrap');
        if (cls === 'esux-paste-done' && ico) ico.innerHTML = PASTE_RAIL_CHECK;
        clearTimeout(btn._esuxFlashTimer);
        btn._esuxFlashTimer = setTimeout(() => {
            btn.classList.remove('esux-paste-done', 'esux-paste-warn');
            if (ico) ico.innerHTML = icon;
        }, 1100);
    }

    function normNL(s) { return String(s).replace(/\r\n?/g, '\n'); }

    function focusQuiet(el) { try { el.focus({ preventScroll: true }); } catch { try { el.focus(); } catch { /* ignore */ } } }

    function notifyPromptChanged(el) {
        UX.fireNativeInputChange(el);
        if (typeof el.oninput === 'function') { try { el.oninput(new Event('input')); } catch { /* ignore */ } }
    }

    function replaceTextUndoable(el, text) {
        focusQuiet(el);
        try { el.setSelectionRange(0, el.value.length); } catch { try { el.select(); } catch { /* ignore */ } }
        let ok = false;
        try { ok = document.execCommand('insertText', false, text); } catch { ok = false; }
        // execCommand keeps the browser undo history (Ctrl+Z restores the old text).
        if (!ok || normNL(el.value) !== normNL(text)) el.value = text;
        notifyPromptChanged(el);
        focusQuiet(el);
        try { el.setSelectionRange(el.value.length, el.value.length); el.scrollTop = el.scrollHeight; } catch { /* ignore */ }
        rememberSel(el, true);
    }

    function insertTextUndoable(el, text, sel) {
        const len = el.value.length;
        let start = sel && typeof sel.start === 'number' ? sel.start : len;
        let end = sel && typeof sel.end === 'number' ? sel.end : start;
        start = Math.max(0, Math.min(start, len));
        end = Math.max(start, Math.min(end, len));
        const expected = el.value.slice(0, start) + text + el.value.slice(end);
        focusQuiet(el);
        try { el.setSelectionRange(start, end); } catch { /* ignore */ }
        let ok = false;
        try { ok = document.execCommand('insertText', false, text); } catch { ok = false; }
        if (!ok || normNL(el.value) !== normNL(expected)) {
            el.value = expected;
        }
        notifyPromptChanged(el);
        focusQuiet(el);
        const caret = Math.min(start + text.length, el.value.length);
        try { el.setSelectionRange(caret, caret); } catch { /* ignore */ }
        rememberSel(el, true);
        return { start, end, caret };
    }

    async function readClipboardText(btn, el, icon) {
        let text;
        try {
            if (!navigator.clipboard || typeof navigator.clipboard.readText !== 'function') throw new Error('clipboard unavailable');
            text = await navigator.clipboard.readText();
        } catch {
            UX.toast(UX.t('pasteReplaceBlocked'), true);
            flashPasteRail(btn, 'esux-paste-warn', icon);
            return null;
        }
        if (text == null || !String(text).trim()) {
            UX.toast(UX.t('pasteReplaceEmpty'), true);
            flashPasteRail(btn, 'esux-paste-warn', icon);
            focusQuiet(el);
            return null;
        }
        return String(text);
    }

    async function pasteReplaceInto(el, btn) {
        if (!el) return;
        const text = await readClipboardText(btn, el, PASTE_RAIL_ICON);
        if (text == null) return;
        replaceTextUndoable(el, text);
        flashPasteRail(btn, 'esux-paste-done', PASTE_RAIL_ICON);
    }

    async function pasteAtCursorInto(el, btn, sel) {
        if (!el) return;
        const text = await readClipboardText(btn, el, PASTE_CURSOR_ICON);
        if (text == null) {
            // restore caret after the notice
            if (sel) { focusQuiet(el); try { el.setSelectionRange(sel.start, sel.end, sel.dir); } catch { /* ignore */ } }
            return;
        }
        insertTextUndoable(el, text, sel);
        flashPasteRail(btn, 'esux-paste-done', PASTE_CURSOR_ICON);
    }

    function clearPromptBox(el, btn) {
        if (!el || el.value === '') return; // already empty: do nothing
        focusQuiet(el);
        try { el.setSelectionRange(0, el.value.length); } catch { try { el.select(); } catch { /* ignore */ } }
        let ok = false;
        try { ok = document.execCommand('delete', false); } catch { ok = false; }
        if (!ok || el.value !== '') {
            try { el.setSelectionRange(0, el.value.length); ok = document.execCommand('insertText', false, ''); } catch { ok = false; }
        }
        // execCommand keeps Ctrl+Z undo; direct assignment only as a last resort.
        if (el.value !== '') el.value = '';
        notifyPromptChanged(el);
        focusQuiet(el);
        try { el.setSelectionRange(0, 0); } catch { /* ignore */ }
        lastSel.set(el, { start: 0, end: 0, dir: 'none', hasCaret: true });
        flashPasteRail(btn, 'esux-paste-done', CLEAR_ICON);
    }

    function fallbackCopyText(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        let ok = false;
        try { ta.select(); ta.setSelectionRange(0, text.length); ok = document.execCommand('copy'); } catch { ok = false; }
        ta.remove();
        return ok;
    }

    async function copyPromptBox(el, btn) {
        if (!el) return;
        const text = el.value;
        if (text === '') {
            UX.toast(UX.t('copyPromptEmpty'));
            return; // empty field: subtle notice, no error flash
        }
        let ok = false;
        try {
            if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                await navigator.clipboard.writeText(text);
                ok = true;
            }
        } catch { ok = false; }
        if (!ok) ok = fallbackCopyText(text);
        if (ok) {
            flashPasteRail(btn, 'esux-paste-done', COPY_ICON);
        } else {
            UX.toast(UX.t('copyPromptFail'), true);
            flashPasteRail(btn, 'esux-paste-warn', COPY_ICON);
        }
    }

    function positionPasteRails() {
        for (const { rail, el } of pasteRails) {
            const host = rail.offsetParent || rail.parentElement;
            if (!host) continue;
            const hidden = el.offsetWidth === 0 || el.offsetHeight === 0 || getComputedStyle(el).visibility === 'hidden';
            rail.style.display = hidden ? 'none' : '';
            if (hidden) continue;
            const hr = host.getBoundingClientRect();
            const er = el.getBoundingClientRect();
            const sx = host.scrollLeft || 0, sy = host.scrollTop || 0;
            const inset = 4;
            const borderBottom = Math.max(0, el.offsetHeight - el.clientTop - el.clientHeight);
            const h = Math.max(12, er.height - el.clientTop - borderBottom - inset * 2);
            rail.style.left = (er.left - hr.left + sx + inset + el.clientLeft) + 'px';
            rail.style.top = (er.top - hr.top + sy + inset + el.clientTop) + 'px';
            rail.style.height = h + 'px';
            rail.classList.toggle('esux-paste-rail-short', er.height < 44 || h < 40);
            rail.classList.toggle('esux-paste-rail-tiny', h < 26);
        }
    }

    function mountPasteRails() {
        const boxes = [
            ['alt_prompt_textbox', 'esux-paste-rail-pos'],
            ['alt_negativeprompt_textbox', 'esux-paste-rail-neg']
        ];
        for (const [id, cls] of boxes) {
            const el = document.getElementById(id);
            if (!el || el.dataset.esuxPasteRail === '1') continue;
            const host = el.parentElement;
            if (!host) continue;
            el.dataset.esuxPasteRail = '1';
            if (getComputedStyle(host).position === 'static') host.classList.add('esux-paste-rail-host');
            el.classList.add('esux-paste-rail-target');
            for (const evName of ['keyup', 'mouseup', 'select', 'input', 'focus', 'click']) el.addEventListener(evName, () => rememberSel(el, true));
            document.addEventListener('selectionchange', () => { if (document.activeElement === el) rememberSel(el, true); });

            const rail = document.createElement('div');
            rail.className = 'esux-paste-rail ' + cls;
            rail.innerHTML =
                '<button type="button" class="esux-paste-half esux-paste-replace"><span class="esux-paste-rail-ico-wrap">' + PASTE_RAIL_ICON + '</span></button>' +
                '<button type="button" class="esux-paste-half esux-paste-cursor"><span class="esux-paste-rail-ico-wrap">' + PASTE_CURSOR_ICON + '</span></button>' +
                '<button type="button" class="esux-paste-half esux-paste-copy"><span class="esux-paste-rail-ico-wrap">' + COPY_ICON + '</span></button>' +
                '<button type="button" class="esux-paste-half esux-paste-clear"><span class="esux-paste-rail-ico-wrap">' + CLEAR_ICON + '</span></button>';
            pasteRailLabel(rail);
            const top = rail.querySelector('.esux-paste-replace');
            const bot = rail.querySelector('.esux-paste-cursor');
            const cpy = rail.querySelector('.esux-paste-copy');
            const clr = rail.querySelector('.esux-paste-clear');
            // mousedown preventDefault keeps focus + caret inside the textarea.
            let captured = null;
            for (const b of [top, bot, cpy, clr]) {
                b.addEventListener('mousedown', e => {
                    e.preventDefault();
                    if (document.activeElement === el) rememberSel(el, true);
                    captured = caretForInsert(el, null);
                });
                b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') e.stopPropagation(); });
            }
            top.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); pasteReplaceInto(el, top); });
            bot.addEventListener('click', e => {
                e.preventDefault(); e.stopPropagation();
                const sel = captured || caretForInsert(el, null);
                captured = null;
                pasteAtCursorInto(el, bot, sel);
            });
            cpy.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); copyPromptBox(el, cpy); });
            clr.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); clearPromptBox(el, clr); });
            host.appendChild(rail);
            pasteRails.push({ rail, el });
            if (typeof ResizeObserver === 'function') {
                const ro = new ResizeObserver(() => positionPasteRails());
                ro.observe(el);
                ro.observe(host);
            }
        }
        positionPasteRails();
    }

    UX.onReady(() => {
        mountPasteRails();
        setInterval(mountPasteRails, 4000);
        window.addEventListener('resize', positionPasteRails, { passive: true });
        window.addEventListener('scroll', positionPasteRails, { passive: true, capture: true });
        for (const evName of ['input', 'change']) document.addEventListener(evName, e => {
            if (e.target && (e.target.id === 'alt_prompt_textbox' || e.target.id === 'alt_negativeprompt_textbox')) requestAnimationFrame(positionPasteRails);
        }, true);
        UX.onConfigChange(() => {
            for (const { rail } of pasteRails) pasteRailLabel(rail);
            positionPasteRails();
        });
    });

})();

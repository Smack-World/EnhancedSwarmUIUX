/**
 * Module 3: Always-Ready Multi-Select + Native SwarmUI Delete (History & Presets)
 * - NO custom Recycle Bin: delegates directly to SwarmUI's native DeleteImage / DeletePreset APIs.
 * - Lightweight checkboxes on every non-folder card/row:
 *     - Thumbnail cards: subtle top-left checkbox (visible on hover / checked / focus).
 *     - Details List / compact rows (< 72px): inline flex checkbox on the LEFT (never overlaps text).
 * - Resolves exact relative path including active subfolder/branch for every selected item.
 * - Single confirmation, sequential native API calls, single native browser refresh.
 */
(function () {
    'use strict';
    const UX = window.SwarmEnhancedUX;
    if (!UX) return;

    const state = {
        preset: { selected: new Set(), lastSig: '', busy: false },
        image: { selected: new Set(), lastSig: '', busy: false }
    };

    function isFolderCard(card) {
        if (!card) return true;
        if (card.classList.contains('browser-folder-block') || card.classList.contains('model-block-folder')) return true;
        const name = card.dataset?.name || '';
        if (!name || name.endsWith('/')) return true;
        return false;
    }

    function isListModeCard(card, container) {
        if (!card) return false;
        if (card.classList.contains('browser-details-list-entry') ||
            card.classList.contains('browser-list-entry') ||
            card.classList.contains('model-block-list')) {
            return true;
        }
        if (container && (
            container.classList.contains('browser-details-list') ||
            container.classList.contains('browser-list') ||
            container.querySelector('.browser-details-list-entry')
        )) {
            return true;
        }
        const rect = card.getBoundingClientRect();
        if (rect.height > 0 && rect.height < 72) return true;
        return false;
    }

    function getContainer(kind) {
        return document.getElementById(kind === 'preset' ? 'preset_list' : 'image_history');
    }

    function getCards(kind) {
        const container = getContainer(kind);
        if (!container) return [];
        const selector = '.model-block, .image-block, .browser-list-entry, .browser-details-list-entry';
        return Array.from(container.querySelectorAll(selector)).filter(c => !isFolderCard(c));
    }

    /**
     * Resolves the exact relative path expected by SwarmUI's native DeleteImage({ path })
     * including the current subfolder/branch (e.g. "raw/2026-12-21/file.png").
     */
    function resolveImageDeletePath(card) {
        let rawName = (card.dataset && card.dataset.name) ? card.dataset.name.trim() : '';
        const rawSrc = (card.dataset && card.dataset.src) ? card.dataset.src.trim() : '';

        let fromSrc = '';
        if (rawSrc) {
            let cleanSrc = rawSrc.split('?')[0].split('#')[0];
            try { cleanSrc = decodeURIComponent(cleanSrc); } catch { /* ignore */ }
            if (typeof window.getImageOutPrefix === 'function') {
                const pref = String(window.getImageOutPrefix() || '').replace(/^\/+|\/+$/g, '');
                const stripped = cleanSrc.replace(/^\/+/, '');
                if (pref && stripped.toLowerCase().startsWith(pref.toLowerCase() + '/')) {
                    fromSrc = stripped.slice(pref.length + 1);
                }
            }
            if (!fromSrc) {
                const m = cleanSrc.match(/^\/?(?:Output|View)\/[^/]+\/(.+)$/i);
                if (m && m[1]) fromSrc = m[1];
            }
        }

        let path = rawName.replace(/^\/+/, '');
        const mName = path.match(/^(?:Output|View)\/[^/]+\/(.+)$/i);
        if (mName && mName[1]) path = mName[1];

        const curFolder = (window.imageHistoryBrowser && typeof window.imageHistoryBrowser.folder === 'string')
            ? window.imageHistoryBrowser.folder.replace(/^\/+|\/+$/g, '')
            : '';

        if (fromSrc && (!path || (!path.includes('/') && fromSrc.includes('/')))) {
            path = fromSrc;
        } else if (path && curFolder && !path.includes('/')) {
            path = curFolder + '/' + path;
        }

        return path;
    }

    /**
     * Resolves the exact preset title expected by SwarmUI's native DeletePreset({ preset })
     * including any preset subfolder prefix (e.g. "MyFolder/MyPreset").
     */
    function resolvePresetDeleteName(card) {
        let name = (card.dataset && card.dataset.name) ? card.dataset.name.trim() : '';
        if (!name) return '';
        const curFolder = (window.presetBrowser && typeof window.presetBrowser.folder === 'string')
            ? window.presetBrowser.folder.replace(/^\/+|\/+$/g, '')
            : '';
        if (curFolder && !name.includes('/')) {
            const candidate = curFolder + '/' + name;
            if (Array.isArray(window.allPresets) && window.allPresets.some(p => p && p.title === candidate)) {
                return candidate;
            }
        }
        return name;
    }

    function getItemKey(kind, card) {
        return kind === 'image' ? resolveImageDeletePath(card) : resolvePresetDeleteName(card);
    }

    function syncCheckboxes(kind) {
        const container = getContainer(kind);
        if (!container) return;
        const st = state[kind];
        const cards = getCards(kind);
        const presentKeys = new Set();

        for (const card of cards) {
            const key = getItemKey(kind, card);
            if (!key) continue;
            presentKeys.add(key);

            const listMode = isListModeCard(card, container);
            card.classList.add('eux-selectable-card');
            card.classList.toggle('eux-list-row', listMode);

            let cb = card.querySelector(':scope > .eux-select-check');
            if (!cb) {
                cb = document.createElement('input');
                cb.type = 'checkbox';
                cb.className = 'eux-select-check';
                cb.title = 'Select';
                cb.addEventListener('click', e => e.stopPropagation());
                cb.addEventListener('change', e => {
                    e.stopPropagation();
                    const curKey = cb.dataset.euxKey || getItemKey(kind, card);
                    if (cb.checked) st.selected.add(curKey);
                    else st.selected.delete(curKey);
                    card.classList.toggle('eux-card-selected', cb.checked);
                    renderToolbar(kind);
                });
                card.insertBefore(cb, card.firstChild);
            }

            cb.dataset.euxKey = key;
            const isChecked = st.selected.has(key);
            if (cb.checked !== isChecked) cb.checked = isChecked;
            card.classList.toggle('eux-card-selected', isChecked);
        }

        // Prune stale selections that are no longer in the current view/folder
        for (const k of Array.from(st.selected)) {
            if (!presentKeys.has(k)) st.selected.delete(k);
        }
    }

    async function deleteSelectedNative(kind) {
        const st = state[kind];
        if (st.busy) return;
        const items = Array.from(st.selected);
        if (items.length === 0) return;

        const ok = await UX.showConfirm(
            UX.t('deleteConfirmTitle'),
            UX.t('deleteConfirmBody', { n: items.length })
        );
        if (!ok) return;

        st.busy = true;
        renderToolbar(kind, true);

        let succeeded = 0;
        let failed = 0;
        let lastErr = '';

        const historySection = kind === 'image' ? document.getElementById('imagehistorybrowser-content') : null;
        const batchSection = kind === 'image' ? document.getElementById('current_image_batch') : null;
        const curImg = (kind === 'image' && window.currentImageHelper && typeof window.currentImageHelper.getCurrentImage === 'function')
            ? window.currentImageHelper.getCurrentImage()
            : null;

        const optimisticTokens = new Map();
        if (kind === 'image' && UX.config.fastDelete !== false && typeof UX.optimisticHideImage === 'function') {
            for (const key of items) {
                const tok = UX.optimisticHideImage(key);
                if (tok && !tok.duplicate) optimisticTokens.set(key, tok);
            }
        }

        for (const key of items) {
            try {
                const res = kind === 'image'
                    ? await UX.apiCall('DeleteImage', { path: key })
                    : await UX.apiCall('DeletePreset', { preset: key });

                if (res && (res.error || res.success === false)) {
                    failed++;
                    lastErr = res.error || 'Delete failed';
                    continue;
                }

                succeeded++;
                st.selected.delete(key);

                if (kind === 'image') {
                    // Clean up DOM card immediately just like native outputhistory.js
                    const cards = getCards('image');
                    for (const c of cards) {
                        if (getItemKey('image', c) === key || c.dataset.name === key) {
                            const src = c.dataset.src || '';
                            if (curImg && src && curImg.dataset && curImg.dataset.src === src && typeof window.setCurrentImage === 'function') {
                                try { window.setCurrentImage(null); } catch { /* ignore */ }
                            }
                            if (batchSection && src) {
                                const bDiv = batchSection.querySelector(`.image-block[data-src="${CSS.escape(src)}"]`);
                                if (bDiv && typeof window.removeImageBlockFromBatch === 'function') {
                                    try { window.removeImageBlockFromBatch(bDiv); } catch { /* ignore */ }
                                }
                            }
                            c.remove();
                        }
                    }
                    if (historySection) {
                        const direct = historySection.querySelector(`.image-block[data-name="${CSS.escape(key)}"]`);
                        if (direct) direct.remove();
                    }
                }
            } catch (err) {
                failed++;
                lastErr = err?.message || 'API error';
            }
        }

        st.busy = false;
        st.selected.clear();
        syncCheckboxes(kind);
        renderToolbar(kind, true);

        if (failed === 0) {
            UX.toast(UX.t('deletedToast', { n: succeeded }));
        } else {
            UX.toast(UX.t('deletePartialToast', { ok: succeeded, fail: failed }) + (lastErr ? ' (' + lastErr + ')' : ''), true);
        }

        // Single native SwarmUI browser refresh
        try {
            if (kind === 'image') {
                if (window.imageHistoryBrowser && typeof window.imageHistoryBrowser.lightRefresh === 'function') {
                    window.imageHistoryBrowser.lightRefresh();
                } else if (window.imageHistoryBrowser && typeof window.imageHistoryBrowser.refresh === 'function') {
                    window.imageHistoryBrowser.refresh();
                }
            } else {
                if (typeof window.loadUserData === 'function') {
                    window.loadUserData();
                } else if (window.presetBrowser && typeof window.presetBrowser.lightRefresh === 'function') {
                    window.presetBrowser.lightRefresh();
                }
            }
        } catch { /* ignore */ }
    }

    function renderToolbar(kind, force = false) {
        const headerId = kind === 'preset' ? 'presetbrowser-header' : 'imagehistorybrowser-header';
        const header = document.getElementById(headerId);
        if (!header) return;

        const st = state[kind];
        const count = st.selected.size;
        const allKeys = getCards(kind).map(c => getItemKey(kind, c)).filter(Boolean);
        const allOn = allKeys.length > 0 && allKeys.every(k => st.selected.has(k));
        const sig = `${count}|${allOn ? 1 : 0}|${st.busy ? 1 : 0}|${UX.config.lang}`;
        let bar = header.querySelector('.eux-trash-toolbar');
        if (bar && !force && st.lastSig === sig) return;
        st.lastSig = sig;

        if (!bar) {
            bar = document.createElement('span');
            bar.className = 'eux-trash-toolbar';
            header.appendChild(bar);
        }

        const disabledAttr = st.busy ? ' disabled' : '';
        bar.innerHTML = `
            <button type="button" class="basic-button eux-btn eux-btn-sm${allOn ? ' eux-btn-active eux-selall-on' : ''}" data-act="all" aria-pressed="${allOn}"${disabledAttr}>${UX.icon(allOn ? 'check' : 'checkEmpty', 13)} ${UX.bi('selectAllFolder')}</button>
            ${count > 0 ? `
                <button type="button" class="basic-button eux-btn eux-btn-sm eux-btn-danger" data-act="delete"${disabledAttr}>${UX.icon('trash', 13)} ${UX.bi('deleteSelected', { n: count })}</button>
            ` : ''}
        `;

        bar.querySelector('[data-act="all"]')?.addEventListener('click', () => {
            if (allOn) {
                st.selected.clear();
            } else {
                for (const card of getCards(kind)) {
                    const key = getItemKey(kind, card);
                    if (key) st.selected.add(key);
                }
            }
            syncCheckboxes(kind);
            renderToolbar(kind);
        });

        bar.querySelector('[data-act="delete"]')?.addEventListener('click', () => {
            deleteSelectedNative(kind);
        });
    }

    function observeList(kind) {
        const container = getContainer(kind);
        if (!container || container.dataset.euxTrashObserved) return;
        container.dataset.euxTrashObserved = '1';
        let t = null;
        const obs = new MutationObserver(() => {
            clearTimeout(t);
            t = setTimeout(() => {
                syncCheckboxes(kind);
                renderToolbar(kind);
            }, 200);
        });
        obs.observe(container, { childList: true, subtree: true });
    }

    function boot() {
        renderToolbar('preset', true);
        renderToolbar('image', true);
        syncCheckboxes('preset');
        syncCheckboxes('image');
        observeList('preset');
        observeList('image');

        const ensureMounted = () => {
            observeList('preset');
            observeList('image');
            const ph = document.getElementById('presetbrowser-header');
            if (ph && !ph.querySelector('.eux-trash-toolbar')) renderToolbar('preset', true);
            const ih = document.getElementById('imagehistorybrowser-header');
            if (ih && !ih.querySelector('.eux-trash-toolbar')) renderToolbar('image', true);
        };
        setInterval(ensureMounted, 4000);

        UX.onConfigChange(() => {
            renderToolbar('preset', true);
            renderToolbar('image', true);
        });
    }

    UX.onReady(boot);
})();

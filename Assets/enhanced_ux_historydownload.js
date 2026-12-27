/**
 * Module 10 (v2.5.3-preview): History "Download selected"
 * - Adds a small dark graphite button "Скачать выбранные (N)" / "Download selected (N)" to the Image History header,
 *   right after the Enhanced UX Select All / Delete toolbar (.eux-trash-toolbar), or next to a third-party
 *   FastImageHistory "Select All" bar, or after SwarmUI's native multi-select controls.
 * - Collects the selection from every multi-select that can be used in History:
 *     1. Enhanced UX checkboxes (.eux-select-check:checked) on History cards,
 *     2. SwarmUI native multi-select (.browser-multiselect-item-selected, imageHistoryBrowser.getMultiSelectedFiles()),
 *     3. third-party checkboxes (input[type=checkbox]:checked) on History cards, e.g. FastImageHistory.
 * - Full-resolution URL = the card's dataset.src (same URL SwarmUI's own Download button uses), without ?preview=true.
 * - Chrome / Edge on localhost: native folder picker (showDirectoryPicker) and files are written straight into it.
 *   Other browsers: sequential <a download> downloads.
 */
(function () {
    'use strict';
    if (window.__esuxHistoryDownloadLoaded) return;
    window.__esuxHistoryDownloadLoaded = true;
    const UX = window.SwarmEnhancedUX || null;

    const TXT = {
        download: { en: 'Download selected', ru: 'Скачать выбранные' },
        saving: { en: 'Saving {i}/{n}…', ru: 'Сохраняю {i}/{n}…' },
        savedDir: { en: 'Saved {ok} of {n} to the selected folder.', ru: 'Сохранено {ok} из {n} в выбранную папку.' },
        savedSeq: { en: 'Started downloading {n} file(s).', ru: 'Запущено скачивание файлов: {n}.' },
        none: { en: 'Select images in History first.', ru: 'Сначала отметьте изображения в History.' },
        failed: { en: 'Could not save {n} file(s).', ru: 'Не удалось сохранить файлов: {n}.' },
        hint: { en: 'Download the images selected in History (choose a folder)', ru: 'Скачать отмеченные в History изображения (с выбором папки)' }
    };
    function lang() { return UX && UX.config && UX.config.lang === 'en' ? 'en' : 'ru'; }
    function plain(key, vars) {
        let s = lang() === 'ru' ? TXT[key].ru : TXT[key].en;
        if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll('{' + k + '}', String(v));
        return s;
    }
    function toast(msg, err) { if (UX && UX.toast) UX.toast(msg, err); else console.log('[EnhancedUX download]', msg); }
    const sleep = ms => new Promise(r => setTimeout(r, ms));

    const CARD_SEL = '.image-block, .model-block, .browser-list-entry, .browser-details-list-entry';
    let busy = false;
    let progressText = '';

    function historyBrowser() {
        try { if (typeof imageHistoryBrowser !== 'undefined' && imageHistoryBrowser) return imageHistoryBrowser; } catch { /* ignore */ }
        return window.imageHistoryBrowser || null;
    }

    function contentEl() {
        const b = historyBrowser();
        return document.getElementById('imagehistorybrowser-content') || (b && b.contentDiv) || document.getElementById('image_history');
    }

    function isFolderCard(card) {
        if (!card) return true;
        if (card.classList.contains('browser-folder-block') || card.classList.contains('model-block-folder')) return true;
        const name = (card.dataset && card.dataset.name) || '';
        return !name || name.endsWith('/');
    }

    function outPrefix() {
        try { if (typeof getImageOutPrefix === 'function') return String(getImageOutPrefix() || 'Output'); } catch { /* ignore */ }
        return 'Output';
    }

    function encodePath(p) {
        return String(p).split('/').map(seg => encodeURIComponent(seg)).join('/');
    }

    /** Strip preview/thumbnail query flags; keep everything else. */
    function stripPreviewQuery(url) {
        if (!url || url.startsWith('data:') || url.startsWith('blob:')) return url;
        const hashIdx = url.indexOf('#');
        const hash = hashIdx >= 0 ? url.slice(hashIdx) : '';
        let base = hashIdx >= 0 ? url.slice(0, hashIdx) : url;
        const q = base.indexOf('?');
        if (q < 0) return base + hash;
        const params = base.slice(q + 1).split('&').filter(p => p && !/^(preview|noanim|thumb|thumbnail)(=|$)/i.test(p));
        base = base.slice(0, q);
        return base + (params.length ? '?' + params.join('&') : '') + hash;
    }

    function lookupLastFiles(name) {
        const b = historyBrowser();
        if (!b || !Array.isArray(b.lastFiles) || !name) return '';
        const f = b.lastFiles.find(x => x && x.name === name);
        return f && f.data && f.data.src ? f.data.src : '';
    }

    /** Full-resolution URL for a History card. */
    function urlForCard(card) {
        if (!card) return '';
        const ds = card.dataset || {};
        // dataset.src on a History tile is file.data.src (full image). dataset.fullsrc is a relative path, not a URL.
        let url = ds.src || '';
        if (!url) url = lookupLastFiles(ds.name);
        if (!url) {
            const a = card.querySelector('a[download][href]');
            if (a) url = a.getAttribute('href');
        }
        if (!url) {
            const img = card.querySelector('img, video');
            if (img) url = img.getAttribute('src') || img.dataset.src || '';
        }
        if (!url && ds.name) url = outPrefix() + '/' + encodePath(ds.name);
        return stripPreviewQuery(url || '');
    }

    function cardOf(el) {
        return el && el.closest ? el.closest(CARD_SEL) : null;
    }

    /** All selected History images as [{ url, name }], deduplicated by URL, in DOM order. */
    function collectSelected() {
        const content = contentEl();
        const cards = new Set();
        if (content) {
            // 1. Enhanced UX checkboxes
            for (const cb of content.querySelectorAll('input.eux-select-check:checked')) {
                const c = cardOf(cb); if (c && !isFolderCard(c)) cards.add(c);
            }
            // 2. SwarmUI native multi-select
            for (const c of content.querySelectorAll('.browser-multiselect-item-selected')) {
                if (c.matches(CARD_SEL) && !isFolderCard(c)) cards.add(c);
            }
            // 3. Third-party checkboxes on cards (e.g. FastImageHistory)
            for (const cb of content.querySelectorAll('input[type="checkbox"]:checked')) {
                if (cb.classList.contains('eux-select-check')) continue;
                const c = cardOf(cb); if (c && !isFolderCard(c)) cards.add(c);
            }
        }
        // Native API as a backup (covers selections whose tile is not matched above).
        const extraUrls = [];
        try {
            const b = historyBrowser();
            if (b && typeof b.getMultiSelectedFiles === 'function') {
                for (const f of b.getMultiSelectedFiles() || []) {
                    if (f && f.data && f.data.src) extraUrls.push({ url: stripPreviewQuery(f.data.src), name: f.name });
                }
            }
        } catch { /* ignore */ }

        const ordered = content ? Array.from(content.querySelectorAll(CARD_SEL)).filter(c => cards.has(c)) : Array.from(cards);
        const out = [];
        const seen = new Set();
        for (const c of ordered) {
            const url = urlForCard(c);
            if (!url || seen.has(url)) continue;
            seen.add(url);
            out.push({ url, name: (c.dataset && c.dataset.name) || '' });
        }
        for (const x of extraUrls) {
            if (!x.url || seen.has(x.url)) continue;
            seen.add(x.url);
            out.push(x);
        }
        return out;
    }

    function fileNameFromUrl(url, fallbackName) {
        let path = String(url || '');
        if (path.startsWith('data:')) {
            const m = path.match(/^data:([^;,]+)/);
            const ext = m ? (m[1].split('/')[1] || 'png').replace('jpeg', 'jpg') : 'png';
            return 'image.' + ext;
        }
        path = path.split('#')[0].split('?')[0];
        let name = path.slice(path.lastIndexOf('/') + 1);
        try { name = decodeURIComponent(name); } catch { /* ignore */ }
        if (!name && fallbackName) name = String(fallbackName).split('/').pop();
        name = name.replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').trim();
        return name || 'image.png';
    }

    /** Give each entry a unique filename inside this batch: name.png, name_2.png, name_3.png ... */
    function dedupeNames(entries) {
        const used = new Set();
        return entries.map(e => {
            const base = fileNameFromUrl(e.url, e.name);
            const dot = base.lastIndexOf('.');
            const stem = dot > 0 ? base.slice(0, dot) : base;
            const ext = dot > 0 ? base.slice(dot) : '';
            let candidate = base, k = 2;
            while (used.has(candidate.toLowerCase())) candidate = stem + '_' + (k++) + ext;
            used.add(candidate.toLowerCase());
            return Object.assign({}, e, { fileName: candidate });
        });
    }

    function triggerAnchorDownload(url, fileName) {
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName || '';
        a.rel = 'noopener';
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => a.remove(), 1000);
    }

    async function saveToDirectory(dir, files) {
        let ok = 0, failed = 0;
        for (let i = 0; i < files.length; i++) {
            progressText = plain('saving', { i: i + 1, n: files.length });
            renderButtons();
            try {
                const res = await fetch(files[i].url, { credentials: 'same-origin' });
                if (!res.ok) throw new Error('HTTP ' + res.status);
                const blob = await res.blob();
                const fh = await dir.getFileHandle(files[i].fileName, { create: true });
                const w = await fh.createWritable();
                await w.write(blob);
                await w.close();
                ok++;
            } catch (e) {
                failed++;
                console.warn('[EnhancedUX download] failed', files[i].url, e);
            }
        }
        return { ok, failed };
    }

    async function downloadSelected() {
        if (busy) return;
        const sel = collectSelected();
        if (!sel.length) { toast(plain('none'), true); return; }
        const files = dedupeNames(sel);
        busy = true;
        renderButtons();
        try {
            if (typeof window.showDirectoryPicker === 'function') {
                let dir = null;
                try {
                    dir = await window.showDirectoryPicker({ id: 'esux-history-export', mode: 'readwrite', startIn: 'pictures' });
                } catch (e) {
                    if (e && e.name === 'AbortError') return; // user cancelled
                    console.warn('[EnhancedUX download] folder picker blocked/failed, falling back to browser download', e);
                    toast(isRu() ? 'Chrome не пускает в корень системной папки — скачиваю напрямую в Загрузки.' : 'Browser blocked system root folder — downloading directly instead.', false);
                }
                if (dir) {
                    const r = await saveToDirectory(dir, files);
                    toast(plain('savedDir', { ok: r.ok, n: files.length }) + (r.failed ? ' ' + plain('failed', { n: r.failed }) : ''), r.failed > 0);
                    return;
                }
            }
            for (let i = 0; i < files.length; i++) {
                progressText = plain('saving', { i: i + 1, n: files.length });
                renderButtons();
                triggerAnchorDownload(files[i].url, files[i].fileName);
                if (i < files.length - 1) await sleep(150);
            }
            toast(plain('savedSeq', { n: files.length }), false);
        } finally {
            busy = false;
            progressText = '';
            renderButtons();
        }
    }

    // ------------------------------------------------------------------ button placement
    function findFastHistoryBar() {
        const roots = [document.getElementById('imagehistorybrowser-header'), document.getElementById('image_history'), document.getElementById('fast_image_history')].filter(Boolean);
        for (const root of roots) {
            for (const el of root.querySelectorAll('button, a, label, span')) {
                if (el.closest('.esux-histdl-btn') || el.closest('.eux-trash-toolbar')) continue;
                const t = (el.textContent || '').trim();
                if (/^(select all|выбрать все|выбрать всё)$/i.test(t) && el.children.length <= 2) {
                    return el.closest('button, a, label') || el;
                }
            }
        }
        return null;
    }

    function placeButton() {
        let btn = document.getElementById('esux-histdl-btn');
        const header = document.getElementById('imagehistorybrowser-header');
        const toolbar = header ? header.querySelector('.eux-trash-toolbar') : null;
        const fast = toolbar ? null : findFastHistoryBar();
        let anchor = null, mode = '';
        if (toolbar) { anchor = toolbar; mode = 'after'; }
        else if (fast) { anchor = fast; mode = 'after'; }
        else {
            const native = document.getElementById('imagehistorybrowser_multiselect_action') || document.getElementById('imagehistorybrowser_multiselect_toggle');
            if (native) { anchor = native; mode = 'after'; }
            else if (header) { anchor = header; mode = 'append'; }
        }
        if (!anchor) return null;
        if (!btn) {
            btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'esux-histdl-btn';
            btn.className = 'basic-button esux-histdl-btn';
            btn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); downloadSelected(); });
        }
        if (mode === 'after') {
            if (anchor.nextElementSibling !== btn) anchor.insertAdjacentElement('afterend', btn);
        } else if (btn.parentElement !== anchor) {
            anchor.appendChild(btn);
        }
        return btn;
    }

    function renderButtons() {
        const btn = placeButton();
        if (!btn) return;
        const n = busy ? -1 : collectSelected().length;
        let text;
        if (busy && progressText) text = progressText;
        else text = '⤓ ' + plain('download') + (n > 0 ? ' (' + n + ')' : '');
        if (btn.textContent !== text) btn.textContent = text;
        btn.classList.toggle('esux-histdl-has', n > 0);
        btn.disabled = busy || n === 0;
        btn.title = plain('hint');
    }

    function boot() {
        let scheduled = null;
        const schedule = () => { clearTimeout(scheduled); scheduled = setTimeout(renderButtons, 120); };
        const start = () => {
            renderButtons();
            const root = document.getElementById('image_history') || document.body;
            new MutationObserver(schedule).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'checked'] });
            document.addEventListener('change', e => { if (e.target && e.target.matches && e.target.matches('input[type="checkbox"]')) schedule(); }, true);
            document.addEventListener('click', e => {
                const t = e.target;
                if (t && t.closest && t.closest('#image_history, #imagehistorybrowser-header, #imagehistorybrowser-content, .eux-trash-toolbar')) schedule();
            }, true);
            setInterval(renderButtons, 2500);
            if (UX && UX.onConfigChange) UX.onConfigChange(renderButtons);
        };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
        else start();
    }
    boot();

    window.SwarmEnhancedUXHistoryDownload = { collectSelected, dedupeNames, fileNameFromUrl, urlForCard, stripPreviewQuery, downloadSelected, renderButtons };
})();

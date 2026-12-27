/**
 * Module 4: Hover Preview Zoom (3-4x) for Details List & Small Thumbnails
 * - Works across Models, LoRAs, Presets, and Image History without altering native layouts.
 * - Triggers on hover of small thumbnails (<= 110px) or compact Details List / list rows.
 * - Uses pointer-events: none + viewport edge clamping for crisp, flicker-free display.
 */
(function () {
    'use strict';
    const UX = window.SwarmEnhancedUX;
    if (!UX) return;

    const LIST_CONTAINERS = '.browser-fullcontent-container, #model_list, #lora_list, #preset_list, #image_history';
    const ENTRY_SELECTOR = '.browser-details-list-entry, .browser-list-entry, .model-block, .image-block';

    let popover = null;
    let popImg = null;
    let popLabel = null;
    let activeEntry = null;
    let hideTimer = null;

    function ensurePopover() {
        if (popover) return;
        popover = document.createElement('div');
        popover.id = 'eux-hover-preview';
        popover.className = 'eux-hover-zoom eux-hover-preview';
        popover.innerHTML = '<img class="eux-hover-preview-img" alt=""><div class="eux-hover-preview-label eux-hover-zoom-caption"></div>';
        document.body.appendChild(popover);
        popImg = popover.querySelector('.eux-hover-preview-img');
        popLabel = popover.querySelector('.eux-hover-preview-label');
    }

    function findThumbnailImg(entry) {
        if (!entry) return null;
        if (entry.classList.contains('browser-folder-block') || entry.classList.contains('model-block-folder')) return null;
        const img = entry.querySelector('img.image-block-img-inner') || entry.querySelector('img');
        if (!img) return null;
        const src = img.currentSrc || img.getAttribute('src') || img.dataset?.src || '';
        if (!src || src.endsWith('/imgs/folder.jpg') || src.includes('model_placeholder')) return null;
        return { img, src };
    }

    function shouldZoom(entry, img) {
        if (entry.classList.contains('browser-details-list-entry') ||
            entry.classList.contains('browser-list-entry') ||
            entry.classList.contains('model-block-list')) {
            return true;
        }
        const rect = img.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && Math.max(rect.width, rect.height) <= 110) {
            return true;
        }
        const entryRect = entry.getBoundingClientRect();
        if (entryRect.height > 0 && entryRect.height < 80) {
            return true;
        }
        return false;
    }

    function positionPopover(clientX, clientY) {
        if (!popover) return;
        const pad = 16;
        const offset = 18;
        // In Split mode the docked Prompt Studio panel covers the right side: keep the popup left of it.
        let vw = window.innerWidth;
        if (document.documentElement.classList.contains('eux-split-active')) {
            const drawer = document.getElementById('eux-prompt-studio-drawer');
            const dl = drawer ? drawer.getBoundingClientRect().left : 0;
            if (dl > 0 && dl < vw) vw = dl;
        }
        const vh = window.innerHeight;
        const pw = popover.offsetWidth || 256;
        const ph = popover.offsetHeight || 270;

        let left = clientX + offset;
        let top = clientY - Math.round(ph * 0.35);

        if (left + pw + pad > vw) {
            left = clientX - pw - offset;
        }
        if (left < pad) left = pad;
        if (top + ph + pad > vh) top = vh - ph - pad;
        if (top < pad) top = pad;

        popover.style.left = left + 'px';
        popover.style.top = top + 'px';
    }

    function hidePopover() {
        activeEntry = null;
        if (popover) popover.classList.remove('eux-visible');
    }

    function showForEntry(entry, clientX, clientY) {
        // History "Large preview" (Module 12) replaces this small zoom inside Image History while it is enabled.
        const hlp = window.SwarmEnhancedUXHistoryHoverPreview;
        if (hlp && hlp.isEnabled && hlp.isEnabled()) {
            const hist = document.getElementById('image_history');
            if (hist && hist.contains(entry)) {
                hidePopover();
                return;
            }
        }
        const found = findThumbnailImg(entry);
        if (!found || !shouldZoom(entry, found.img)) {
            hidePopover();
            return;
        }

        ensurePopover();
        clearTimeout(hideTimer);
        activeEntry = entry;

        if (popImg.getAttribute('src') !== found.src) {
            popImg.setAttribute('src', found.src);
        }

        const labelText = entry.dataset?.name
            || entry.querySelector('.model-descblock-name, .browser-list-entry-name, .image-block-name')?.textContent?.trim()
            || found.img.getAttribute('alt')
            || '';
        popLabel.textContent = labelText;
        popLabel.style.display = labelText ? '' : 'none';

        popover.classList.add('eux-visible');
        positionPopover(clientX, clientY);
    }

    UX.onReady(() => {
        document.addEventListener('mouseover', e => {
            const target = e.target;
            if (!target || typeof target.closest !== 'function') return;
            const inContainer = target.closest(LIST_CONTAINERS);
            if (!inContainer) {
                if (activeEntry) hidePopover();
                return;
            }
            const entry = target.closest(ENTRY_SELECTOR);
            if (!entry) {
                if (activeEntry) hidePopover();
                return;
            }
            if (entry === activeEntry) return;
            showForEntry(entry, e.clientX, e.clientY);
        }, true);

        document.addEventListener('mousemove', e => {
            if (!activeEntry || !popover || !popover.classList.contains('eux-visible')) return;
            positionPopover(e.clientX, e.clientY);
        }, { passive: true });

        document.addEventListener('mouseout', e => {
            if (!activeEntry) return;
            const related = e.relatedTarget;
            if (related && typeof related.closest === 'function' && related.closest(ENTRY_SELECTOR) === activeEntry) {
                return;
            }
            clearTimeout(hideTimer);
            hideTimer = setTimeout(hidePopover, 60);
        }, true);

        document.addEventListener('scroll', () => { if (activeEntry) hidePopover(); }, { capture: true, passive: true });
        window.addEventListener('blur', hidePopover);
    });
})();

/**
 * Module 12 (v2.0.0 fix): Image History "Large preview" (Крупный предпросмотр) on hover.
 * - Adds a checkbox "Large preview / Крупный предпросмотр" to the Image History header strip,
 *   right after the "Today only" checkbox (next to Select all). State persisted in localStorage
 *   (esux_history_hover_preview), OFF by default so existing behaviour is unchanged until enabled.
 * - When ON, hovering any History photo in ANY display format (Cards, Small/Big Cards, Thumbnails,
 *   Small/Big/Giant Thumbnails, List, Details List) shows a large floating preview.
 * - The preview has pointer-events: none and is placed on the opposite half of the viewport from the
 *   cursor (and beyond the hovered tile), with a generous gap, so the mouse can move freely across
 *   neighbouring thumbnails. It stays put while moving inside the same tile (no chasing / flicker).
 * - Shows the tile thumbnail instantly, then swaps to the full-resolution file (dataset.src) for images;
 *   videos / audio / html keep their preview thumbnail. Folders are skipped.
 * - Hides on leaving the tile/History, scrolling, clicking, Escape, opening the full-view modal, or turning off.
 * - While ON, the older small hover zoom (Module 4) is suppressed inside History to avoid double popups.
 */
(function () {
    'use strict';
    if (window.__esuxHistoryHoverPreviewLoaded) return;
    window.__esuxHistoryHoverPreviewLoaded = true;

    const UX = window.SwarmEnhancedUX || null;
    const KEY = 'esux_history_hover_preview';
    const GAP = 40;          // clearance between cursor / hovered tile and the preview
    const MARGIN = 12;       // viewport margin
    const ENTRY_SEL = '.image-block, .model-block, .browser-list-entry, .browser-details-list-entry';
    const VIDEO_RE = /\.(mp4|mpeg|mov|webm|mkv|avi)$/i;
    const AUDIO_RE = /\.(mp3|wav|aac|ogg|flac|m4a)$/i;

    const TXT = {
        label: { en: 'Large preview', ru: 'Крупный предпросмотр' },
        title: { en: 'Show a large preview of a History image while hovering over it (works in every display format)', ru: 'Показывать крупный предпросмотр изображения в History при наведении мыши (работает в любом режиме отображения)' }
    };
    function lang() { return UX && UX.config && UX.config.lang === 'en' ? 'en' : 'ru'; }
    function esc(s) { return (UX && UX.escapeHtml) ? UX.escapeHtml(s) : String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
    function labelHtml() {
        const en = esc(TXT.label.en), ru = esc(TXT.label.ru);
        if (lang() !== 'ru') return '<span class="eux-bi-en">' + en + '</span>';
        return '<span class="eux-bi-en">' + en + '</span> <span class="eux-bi-ru">' + ru + '</span>';
    }
    function titleText() { return lang() === 'ru' ? TXT.title.ru + ' / ' + TXT.title.en : TXT.title.en; }

    function lsGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } }
    function isEnabled() { return lsGet(KEY) === '1'; }
    function setEnabled(on) { lsSet(KEY, on ? '1' : '0'); }

    // Exposed so the small Module 4 hover zoom can step aside inside History.
    window.SwarmEnhancedUXHistoryHoverPreview = { isEnabled };

    // ------------------------------------------------------------------ toggle in the History header
    function placeToggle(box) {
        const header = document.getElementById('imagehistorybrowser-header');
        if (!header) return;
        const scope = header.querySelector('.esux-history-scope');
        const toolbar = header.querySelector('.eux-trash-toolbar');
        if (scope) {
            if (scope.nextElementSibling !== box) scope.insertAdjacentElement('afterend', box);
        } else if (toolbar) {
            if (box.nextElementSibling !== toolbar) header.insertBefore(box, toolbar);
        } else if (box.parentElement !== header) {
            header.appendChild(box);
        }
    }

    function renderToggle() {
        const header = document.getElementById('imagehistorybrowser-header');
        if (!header) return;
        let box = header.querySelector('.esux-history-hoverprev');
        if (!box) {
            box = document.createElement('label');
            box.className = 'esux-history-scope esux-history-hoverprev';
            box.innerHTML = '<input type="checkbox" class="esux-history-today-checkbox" id="esux_history_hover_preview">' +
                '<span class="esux-history-today-label"></span>';
            box.querySelector('input').addEventListener('change', e => {
                setEnabled(e.target.checked);
                if (!e.target.checked) hide();
            });
        }
        placeToggle(box);
        const cb = box.querySelector('input');
        const on = isEnabled();
        if (cb.checked !== on) cb.checked = on;
        const sig = lang();
        if (box.dataset.sig === sig) return;
        box.dataset.sig = sig;
        box.title = titleText();
        cb.title = titleText();
        box.querySelector('.esux-history-today-label').innerHTML = labelHtml();
    }

    // ------------------------------------------------------------------ preview element
    let pop = null, popImg = null, popCap = null;
    let activeEntry = null;
    let loadToken = 0;
    let lastX = 0, lastY = 0;

    function ensurePop() {
        if (pop) return;
        pop = document.createElement('div');
        pop.id = 'esux-history-large-preview';
        pop.className = 'esux-hlp';
        pop.setAttribute('aria-hidden', 'true');
        pop.innerHTML = '<img class="esux-hlp-img" alt="" draggable="false"><div class="esux-hlp-caption"></div>';
        document.body.appendChild(pop);
        popImg = pop.querySelector('.esux-hlp-img');
        popCap = pop.querySelector('.esux-hlp-caption');
    }

    function usableWidth() {
        let vw = window.innerWidth;
        if (document.documentElement.classList.contains('eux-split-active')) {
            const drawer = document.getElementById('eux-prompt-studio-drawer');
            const dl = drawer ? drawer.getBoundingClientRect().left : 0;
            if (dl > 0 && dl < vw) vw = dl;
        }
        return vw;
    }

    function historyRoot() {
        return document.getElementById('image_history');
    }

    function inHistory(el) {
        const root = historyRoot();
        return !!(root && el && root.contains(el));
    }

    function isFolder(entry) {
        if (entry.classList.contains('browser-folder-block') || entry.classList.contains('model-block-folder')) return true;
        const name = (entry.dataset && entry.dataset.name) || '';
        return name.endsWith('/');
    }

    function stripPreview(url) {
        if (!url || url.startsWith('data:') || url.startsWith('blob:')) return url;
        const hi = url.indexOf('#');
        const hash = hi >= 0 ? url.slice(hi) : '';
        let base = hi >= 0 ? url.slice(0, hi) : url;
        const q = base.indexOf('?');
        if (q < 0) return base + hash;
        const params = base.slice(q + 1).split('&').filter(p => p && !/^(preview|noanim|thumb|thumbnail)(=|$)/i.test(p));
        return base.slice(0, q) + (params.length ? '?' + params.join('&') : '') + hash;
    }

    function cleanPath(url) {
        return String(url || '').split('#')[0].split('?')[0];
    }

    /** Returns { thumb, full, name } or null if the entry is not a previewable file. */
    function sourcesFor(entry) {
        if (!entry || isFolder(entry)) return null;
        const img = entry.querySelector('img.image-block-img-inner') || entry.querySelector('img');
        const thumb = img ? (img.getAttribute('src') || img.dataset.src || '') : '';
        if (thumb && (thumb.endsWith('/imgs/folder.jpg') || thumb.includes('model_placeholder'))) return null;
        const ds = entry.dataset || {};
        let full = ds.src || '';
        if (!full) {
            try {
                const b = (typeof imageHistoryBrowser !== 'undefined' && imageHistoryBrowser) || window.imageHistoryBrowser;
                if (b && Array.isArray(b.lastFiles) && ds.name) {
                    const f = b.lastFiles.find(x => x && x.name === ds.name);
                    if (f && f.data && f.data.src) full = f.data.src;
                }
            } catch { /* ignore */ }
        }
        if (!full) full = stripPreview(thumb);
        full = stripPreview(full);
        if (!thumb && !full) return null;
        const path = cleanPath(ds.name || '') || cleanPath(full || thumb);
        const isVideo = VIDEO_RE.test(path);
        const isAudio = AUDIO_RE.test(path);
        const isHtml = /\.html?$/i.test(path);
        // Videos/audio/html: the full file is not an image, so keep the server preview thumbnail.
        const useFull = !(isVideo || isAudio || isHtml);
        return { thumb: thumb || full, full: useFull ? full : '', name: ds.name || '' };
    }

    function measureStageBounds() {
        const vw = usableWidth();
        const vh = window.innerHeight;
        const vPad = 16;

        // Top bound: bottom of SwarmUI's top navigation tab bar (#toptablist / .top-nav-bar)
        let topEdge = 0;
        const topEl = document.getElementById('toptablist') || document.querySelector('.top-nav-bar');
        if (topEl) {
            const tr = topEl.getBoundingClientRect();
            if (tr.height > 0 && tr.bottom > 0 && tr.bottom < vh * 0.3) topEdge = tr.bottom;
        }

        // Bottom bound: top edge of the draggable blue horizontal splitter bar above History
        let splitTop = vh;
        for (const el of [
            document.getElementById('t2i-mid-split-bar'),
            document.querySelector('.t2i-mid-split-bar'),
            document.getElementById('bottom_info_bar'),
            document.getElementById('imagehistorybrowser')
        ]) {
            if (!el) continue;
            const r = el.getBoundingClientRect();
            if (r.height > 0 && r.top > 0 && r.top < splitTop) splitTop = r.top;
        }

        // Horizontal center column bounds: between left parameter sidebar and usable right edge
        let leftBound = MARGIN;
        for (const el of [document.getElementById('t2i-top-split-bar'), document.getElementById('input_sidebar')]) {
            if (!el) continue;
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.right > leftBound && r.right < vw * 0.65) leftBound = r.right + MARGIN;
        }
        const rightBound = Math.max(leftBound + 200, vw - MARGIN);
        const topBound = Math.round(topEdge + vPad);
        const bottomBound = Math.round(splitTop - vPad);
        return { vw, vh, topBound, bottomBound, availH: bottomBound - topBound, leftBound, rightBound, availW: rightBound - leftBound, splitTop };
    }

    /** Scale the image up (or down) to fill the target box, keeping aspect ratio. */
    function fitImageTo(maxBoxW, maxBoxH) {
        const nw = popImg.naturalWidth, nh = popImg.naturalHeight;
        const capH = (popCap && popCap.style.display !== 'none') ? 24 : 0;
        const imgMaxW = Math.max(120, maxBoxW - 14);
        const imgMaxH = Math.max(120, maxBoxH - 14 - capH);
        popImg.style.maxHeight = imgMaxH + 'px';
        if (!nw || !nh) { popImg.style.width = ''; popImg.style.height = ''; return; }
        const scale = Math.min(imgMaxW / nw, imgMaxH / nh);
        popImg.style.width = Math.round(nw * scale) + 'px';
        popImg.style.height = Math.round(nh * scale) + 'px';
    }

    function position(entry) {
        if (!pop) return;
        const b = measureStageBounds();

        // Preferred placement: symmetrically centered in the upper stage ABOVE the History splitter bar.
        if (b.splitTop >= 220 && b.availH >= 180) {
            const boxW = Math.min(b.availW, Math.round(b.vw * 0.78));
            const boxH = b.availH;
            pop.style.maxWidth = boxW + 'px';
            pop.style.maxHeight = boxH + 'px';
            fitImageTo(boxW, boxH);
            const pr = pop.getBoundingClientRect();
            const pw = pr.width || pop.offsetWidth;
            const ph = pr.height || pop.offsetHeight;
            let left = b.leftBound + Math.round((b.availW - pw) / 2);
            let top = b.topBound + Math.round((b.availH - ph) / 2);
            left = Math.max(b.leftBound, Math.min(left, b.rightBound - pw));
            top = Math.max(b.topBound, Math.min(top, b.bottomBound - ph));
            pop.style.left = Math.round(left) + 'px';
            pop.style.top = Math.round(top) + 'px';
            return;
        }

        // Fallback when History panel is maximized (upper space < 220px): place on the side opposite the cursor.
        const halfMax = Math.max(160, Math.floor(b.vw / 2 - GAP - MARGIN));
        const boxW = Math.min(Math.round(b.vw * 0.62), halfMax);
        const boxH = Math.min(Math.round(b.vh * 0.84), b.vh - 2 * MARGIN);
        pop.style.maxWidth = boxW + 'px';
        pop.style.maxHeight = boxH + 'px';
        fitImageTo(boxW, boxH);
        const pw = pop.offsetWidth;
        const ph = pop.offsetHeight;
        const rect = entry ? entry.getBoundingClientRect() : { left: lastX, right: lastX };
        const cursorLeftHalf = lastX < b.vw / 2;
        let left;
        if (cursorLeftHalf) {
            left = Math.max(lastX, rect.right) + GAP;
            if (left + pw + MARGIN > b.vw) left = b.vw - pw - MARGIN;
            if (left < lastX + GAP && left + pw > lastX - GAP) left = Math.max(MARGIN, Math.min(left, b.vw - pw - MARGIN));
        } else {
            left = Math.min(lastX, rect.left) - GAP - pw;
            if (left < MARGIN) left = MARGIN;
        }
        left = Math.max(MARGIN, Math.min(left, b.vw - pw - MARGIN));
        let top = lastY - Math.round(ph / 2);
        top = Math.max(MARGIN, Math.min(top, b.vh - ph - MARGIN));
        pop.style.left = Math.round(left) + 'px';
        pop.style.top = Math.round(top) + 'px';
    }

    function hide() {
        activeEntry = null;
        loadToken++;
        if (pop) pop.classList.remove('esux-hlp-visible');
    }

    function modalOpen() {
        const m = document.getElementById('image_fullview_modal');
        return !!(m && (m.classList.contains('show') || m.style.display === 'block'));
    }

    function show(entry, x, y) {
        const src = sourcesFor(entry);
        if (!src) { hide(); return; }
        ensurePop();
        activeEntry = entry;
        lastX = x; lastY = y;
        const token = ++loadToken;

        popImg.style.width = ''; popImg.style.height = '';
        popImg.onload = () => { if (activeEntry === entry) position(entry); };
        popImg.setAttribute('src', src.thumb);
        if (src.full && src.full !== src.thumb) {
            const loader = new Image();
            loader.onload = () => {
                if (token !== loadToken || activeEntry !== entry) return;
                if (loader.naturalWidth > 0) {
                    popImg.setAttribute('src', src.full);
                    position(entry);
                }
            };
            loader.onerror = () => { /* keep thumbnail */ };
            loader.src = src.full;
        }

        const name = src.name ? String(src.name).split('/').pop() : '';
        popCap.textContent = name;
        popCap.style.display = name ? '' : 'none';

        pop.classList.add('esux-hlp-visible');
        position(entry);
        // Re-measure once the (cached) thumbnail has its natural size.
        if (!popImg.complete) popImg.onload = () => { if (activeEntry === entry) position(entry); };
        requestAnimationFrame(() => { if (activeEntry === entry) position(entry); });
    }

    function start() {
        renderToggle();
        setInterval(renderToggle, 2000);
        if (UX && UX.onConfigChange) UX.onConfigChange(renderToggle);
        window.addEventListener('storage', e => { if (e.key === KEY) { renderToggle(); if (!isEnabled()) hide(); } });

        document.addEventListener('mouseover', e => {
            if (!isEnabled()) { if (activeEntry) hide(); return; }
            const t = e.target;
            if (!t || typeof t.closest !== 'function') return;
            if (!inHistory(t)) { if (activeEntry) hide(); return; }
            const entry = t.closest(ENTRY_SEL);
            if (!entry || !inHistory(entry) || entry.classList.contains('browser-section-loader')) {
                if (activeEntry) hide();
                return;
            }
            if (modalOpen()) { hide(); return; }
            if (entry === activeEntry) return;
            show(entry, e.clientX, e.clientY);
        }, true);

        // Track cursor only to know where a newly entered tile should anchor; the preview itself stays put.
        document.addEventListener('mousemove', e => {
            if (!activeEntry) { lastX = e.clientX; lastY = e.clientY; }
        }, { passive: true, capture: true });

        document.addEventListener('mouseout', e => {
            if (!activeEntry) return;
            const rel = e.relatedTarget;
            if (!rel) { hide(); return; }
            if (typeof rel.closest === 'function' && rel.closest(ENTRY_SEL) === activeEntry) return;
            hide();
        }, true);

        document.addEventListener('scroll', () => { if (activeEntry) hide(); }, { capture: true, passive: true });
        document.addEventListener('wheel', () => { if (activeEntry) hide(); }, { capture: true, passive: true });
        document.addEventListener('mousedown', () => { if (activeEntry) hide(); }, true);
        document.addEventListener('dragstart', () => { if (activeEntry) hide(); }, true);
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && activeEntry) hide(); }, true);
        window.addEventListener('blur', hide);
        window.addEventListener('resize', hide);
        document.addEventListener('change', e => {
            // Display format changed -> tiles are rebuilt.
            if (e.target && e.target.id === 'imagehistorybrowser-format-selector' && activeEntry) hide();
        }, true);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();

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

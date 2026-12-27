/**
 * Module 6: ComfyUI Unified Theme Flags, Smooth-Scroll Performance Boost & Optimistic Instant Image Delete
 * - Keeps root classes (esux-comfy-theme, esux-perf-mode, esux-fast-delete) synced with UX.config.
 * - Uses passive scroll listeners to suppress expensive hover/transition work during active scrolling.
 * - Guards open dropdowns in parameter groups so containment never clips popovers/menus.
 * - Intercepts DeleteImage calls (genericRequest / deleteImage / native card delete buttons) to fade &
 *   hide deleted thumbnails in <50ms while the backend call runs, and restores cleanly if it fails.
 */
(function () {
    'use strict';
    const UX = window.SwarmEnhancedUX;
    if (!UX) return;

    const inFlightDeletes = new Set();
    const activeTokensByKey = new Map();

    // =========================================================================
    // 1. Smooth Scroll Compositing & Dropdown Clipping Guard
    // =========================================================================
    let scrollTimer = null;
    function onPassiveScroll(e) {
        if (UX.config.perfMode === false) return;
        const t = e.target;
        if (!t || t === document || t === window) return;
        if (typeof t.matches !== 'function') return;
        if (!t.matches('#input_sidebar, .input-sidebar, #main_inputs_area, .tab-content, #imagehistorybrowser-content, .browser-content-container')) {
            return;
        }
        document.documentElement.classList.add('esux-scrolling');
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
            document.documentElement.classList.remove('esux-scrolling');
        }, 140);
    }

    function getAncestorInputGroups(el) {
        const groups = [];
        let cur = el && el.nodeType === 1 ? el.closest('.input-group') : null;
        while (cur) {
            groups.push(cur);
            cur = cur.parentElement ? cur.parentElement.closest('.input-group') : null;
        }
        return groups;
    }

    function markPopoverOpenForElement(el) {
        for (const grp of getAncestorInputGroups(el)) {
            grp.classList.add('esux-popover-open');
        }
    }

    function syncPopoverOpenGroups() {
        const openGroups = document.querySelectorAll('.input-group.esux-popover-open');
        for (const grp of openGroups) {
            if (!grp.querySelector('.sui-popover-visible')) {
                grp.classList.remove('esux-popover-open');
            }
        }
    }

    function wrapPopoverHelpers() {
        let wrappedAny = false;
        if (typeof window.showPopover === 'function' && !window.showPopover.__esuxWrapped) {
            const origShow = window.showPopover;
            const wrappedShow = function (id) {
                const pop = document.getElementById('popover_' + id);
                if (pop) markPopoverOpenForElement(pop);
                return origShow.apply(this, arguments);
            };
            wrappedShow.__esuxWrapped = true;
            wrappedShow.__esuxOrig = origShow;
            window.showPopover = wrappedShow;
            wrappedAny = true;
        }
        if (typeof window.doPopoverHover === 'function' && !window.doPopoverHover.__esuxWrapped) {
            const origHover = window.doPopoverHover;
            const wrappedHover = function (id) {
                const pop = document.getElementById('popover_' + id);
                if (pop) markPopoverOpenForElement(pop);
                return origHover.apply(this, arguments);
            };
            wrappedHover.__esuxWrapped = true;
            wrappedHover.__esuxOrig = origHover;
            window.doPopoverHover = wrappedHover;
            wrappedAny = true;
        }
        if (typeof window.hidePopover === 'function' && !window.hidePopover.__esuxWrapped) {
            const origHide = window.hidePopover;
            const wrappedHide = function () {
                const res = origHide.apply(this, arguments);
                syncPopoverOpenGroups();
                return res;
            };
            wrappedHide.__esuxWrapped = true;
            wrappedHide.__esuxOrig = origHide;
            window.hidePopover = wrappedHide;
            wrappedAny = true;
        }
        if (typeof window.hidePopoverHover === 'function' && !window.hidePopoverHover.__esuxWrapped) {
            const origHideHover = window.hidePopoverHover;
            const wrappedHideHover = function () {
                const res = origHideHover.apply(this, arguments);
                syncPopoverOpenGroups();
                return res;
            };
            wrappedHideHover.__esuxWrapped = true;
            wrappedHideHover.__esuxOrig = origHideHover;
            window.hidePopoverHover = wrappedHideHover;
            wrappedAny = true;
        }
        return wrappedAny || (window.showPopover && window.showPopover.__esuxWrapped);
    }

    function wireDropdownGuard() {
        document.addEventListener('focusin', e => {
            for (const grp of getAncestorInputGroups(e.target)) {
                grp.classList.add('esux-group-focused');
            }
        }, { passive: true });
        document.addEventListener('focusout', e => {
            const groups = getAncestorInputGroups(e.target);
            if (groups.length > 0) {
                setTimeout(() => {
                    for (const grp of groups) {
                        if (!grp.contains(document.activeElement)) {
                            grp.classList.remove('esux-group-focused');
                        }
                    }
                }, 80);
            }
        }, { passive: true });

        // Lift containment BEFORE SwarmUI's onclick="doPopover(...)" measures & positions fixed popovers
        document.addEventListener('pointerdown', e => {
            const btn = e.target && typeof e.target.closest === 'function'
                ? e.target.closest('.auto-input-qbutton, .info-popover-button')
                : null;
            if (btn) markPopoverOpenForElement(btn);
        }, { capture: true, passive: true });

        document.addEventListener('click', () => {
            setTimeout(syncPopoverOpenGroups, 60);
        }, { passive: true });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') setTimeout(syncPopoverOpenGroups, 30);
        }, { passive: true });

        wrapPopoverHelpers();
    }

    // =========================================================================
    // 2. Optimistic Instant Visual Image Delete Engine
    // =========================================================================
    function normalizeKey(raw) {
        if (!raw) return '';
        let s = String(raw).trim();
        try { s = decodeURIComponent(s); } catch { /* ignore */ }
        return s;
    }

    function findMatchingImageCards(keyOrSrc, explicitCard) {
        const cards = new Set();
        if (explicitCard && explicitCard.isConnected) cards.add(explicitCard);

        const norm = normalizeKey(keyOrSrc);
        if (!norm) return Array.from(cards);

        const scopes = [
            document.getElementById('imagehistorybrowser-content'),
            document.getElementById('current_image_batch'),
            document
        ].filter(Boolean);

        const seen = new Set();
        for (const scope of scopes) {
            if (scope === document && cards.size > 0) break;
            const list = scope.querySelectorAll('.image-block');
            for (const c of list) {
                if (seen.has(c)) continue;
                seen.add(c);
                const dName = normalizeKey(c.dataset?.name || c.getAttribute('data-name') || '');
                const dSrc = normalizeKey(c.dataset?.src || c.getAttribute('data-src') || '');
                const imgSrc = normalizeKey(c.querySelector('img')?.getAttribute('src') || '');
                if (
                    dName === norm ||
                    dSrc === norm ||
                    (dSrc && dSrc.endsWith('/' + norm)) ||
                    (imgSrc && (imgSrc === norm || imgSrc.endsWith('/' + norm)))
                ) {
                    cards.add(c);
                }
            }
        }
        return Array.from(cards);
    }

    function optimisticHideImage(keyOrSrc, explicitCard = null) {
        if (UX.config.fastDelete === false) return null;
        const normKey = normalizeKey(keyOrSrc) || (explicitCard?.dataset?.name || explicitCard?.dataset?.src || '');
        if (!normKey) return null;

        // Guard against double-delete clicks for the same image
        if (inFlightDeletes.has(normKey)) {
            return { duplicate: true, key: normKey };
        }
        inFlightDeletes.add(normKey);

        const cards = findMatchingImageCards(normKey, explicitCard);
        const saved = cards.map(card => {
            const snap = {
                card,
                origDisplay: card.style.display,
                origOpacity: card.style.opacity,
                origPointerEvents: card.style.pointerEvents,
                origTransition: card.style.transition,
                origTransform: card.style.transform,
                collapseTimer: null
            };
            // Immediate visual fade (< 16ms) + smooth 120ms collapse
            card.classList.add('esux-deleting');
            card.setAttribute('aria-hidden', 'true');
            card.style.pointerEvents = 'none';
            card.style.opacity = '0';
            card.style.transform = 'scale(0.96)';
            snap.collapseTimer = setTimeout(() => {
                if (card.classList.contains('esux-deleting')) {
                    card.classList.add('esux-deleted-collapsed');
                    card.style.display = 'none';
                }
            }, 120);
            return snap;
        });

        const token = { key: normKey, saved, settled: false };
        activeTokensByKey.set(normKey, token);
        return token;
    }

    function optimisticCommitImage(token) {
        if (!token || token.duplicate || token.settled) return;
        token.settled = true;
        inFlightDeletes.delete(token.key);
        activeTokensByKey.delete(token.key);

        for (const s of token.saved) {
            clearTimeout(s.collapseTimer);
            if (s.card && s.card.isConnected) {
                s.card.remove();
            }
        }
    }

    function optimisticRestoreImage(token, errMsg) {
        if (!token || token.duplicate || token.settled) return;
        token.settled = true;
        inFlightDeletes.delete(token.key);
        activeTokensByKey.delete(token.key);

        for (const s of token.saved) {
            clearTimeout(s.collapseTimer);
            const c = s.card;
            if (!c) continue;
            c.classList.remove('esux-deleting', 'esux-deleted-collapsed');
            c.removeAttribute('aria-hidden');
            c.style.display = s.origDisplay;
            c.style.opacity = s.origOpacity;
            c.style.pointerEvents = s.origPointerEvents;
            c.style.transition = s.origTransition;
            c.style.transform = s.origTransform;
        }

        const msg = UX.t('deleteRestoredToast', { err: errMsg || 'API error' });
        UX.toast(msg, true);
    }

    function wrapGenericRequest() {
        if (typeof window.genericRequest !== 'function') return false;
        if (window.genericRequest.__esuxWrapped) return true;

        const orig = window.genericRequest;
        const wrapped = function (url, data, callback, depth, errorHandle) {
            const isDeleteImg = typeof url === 'string' && url.replace(/^\/+/, '').toLowerCase() === 'deleteimage';
            if (!isDeleteImg || UX.config.fastDelete === false) {
                return orig.apply(this, arguments);
            }

            const imgPath = data && (data.path || data.image || data.src || '');
            let token = activeTokensByKey.get(normalizeKey(imgPath)) || null;
            if (!token && imgPath) {
                token = optimisticHideImage(imgPath);
                if (token && token.duplicate) {
                    return;
                }
            }

            const wrappedSuccess = function (res) {
                if (res && (res.error || res.success === false)) {
                    optimisticRestoreImage(token, res.error || 'Delete failed');
                } else {
                    optimisticCommitImage(token);
                }
                if (typeof callback === 'function') {
                    return callback.apply(this, arguments);
                }
            };

            const wrappedError = function (err) {
                const errText = typeof err === 'string' ? err : (err?.message || 'Network/Server error');
                optimisticRestoreImage(token, errText);
                if (typeof errorHandle === 'function') {
                    return errorHandle.apply(this, arguments);
                }
            };

            try {
                const ret = orig.call(this, url, data, wrappedSuccess, depth, wrappedError);
                if (ret && typeof ret.catch === 'function') {
                    ret.catch(err => {
                        optimisticRestoreImage(token, err?.message || String(err));
                    });
                }
                return ret;
            } catch (err) {
                optimisticRestoreImage(token, err?.message || String(err));
                throw err;
            }
        };
        wrapped.__esuxWrapped = true;
        wrapped.__esuxOrig = orig;
        window.genericRequest = wrapped;
        return true;
    }

    function wrapDeleteImageHelper() {
        if (typeof window.deleteImage !== 'function') return;
        if (window.deleteImage.__esuxWrapped) return;
        const orig = window.deleteImage;
        const wrapped = function (img, ...rest) {
            if (UX.config.fastDelete !== false) {
                const key = typeof img === 'string' ? img : (img?.dataset?.name || img?.dataset?.src || img?.src || '');
                const card = img && img.nodeType === 1 ? img.closest('.image-block') : null;
                if (key) {
                    const tok = optimisticHideImage(key, card);
                    if (tok && tok.duplicate) return;
                }
            }
            return orig.call(this, img, ...rest);
        };
        wrapped.__esuxWrapped = true;
        window.deleteImage = wrapped;
    }

    // Expose API for enhanced_ux_trash.js and testing
    UX.optimisticHideImage = optimisticHideImage;
    UX.optimisticCommitImage = optimisticCommitImage;
    UX.optimisticRestoreImage = optimisticRestoreImage;
    UX.isDeleteInFlight = key => inFlightDeletes.has(normalizeKey(key));

    UX.onReady(() => {
        UX.applyRootFlags();
        document.addEventListener('scroll', onPassiveScroll, { capture: true, passive: true });
        wireDropdownGuard();

        if (!wrapGenericRequest() || !wrapPopoverHelpers()) {
            let tries = 0;
            const iv = setInterval(() => {
                tries++;
                const okReq = wrapGenericRequest();
                const okPop = wrapPopoverHelpers();
                if ((okReq && okPop) || tries >= 12) clearInterval(iv);
            }, 500);
        }
        wrapDeleteImageHelper();
    });
})();

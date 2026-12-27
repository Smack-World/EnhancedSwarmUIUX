/**
 * Module 2 (v2.5.0-preview): Inputs Parameter Groups — "Group Active" in the left sidebar bottom bar
 * - v2.5.1: sticky #eux-groups-toolbar at the TOP (right before #main_inputs_area) with the
 *   "Group Active / Ungroup" button (ON by default) + discreet ↻ refresh.
 * - Tiny discreet ↻ button (visible only while Group Active is checked) re-pulls newly enabled
 *   sections into the active group on demand, so sections do not jump while adjusting sliders.
 * - Default ON on first visit (no saved value). The user's choice persists in localStorage
 *   (esux_groups_active_v1).
 * - Also frames the quick current-model selector (#current_model in #bottom_info_bar).
 * - Models tab: auto-scrolls to the currently selected model (.model-selected in #model_list) when opened.
 * - Zero lag: NO drag-and-drop, NO observers beyond a light childList watch, NO animations.
 */
(function () {
    'use strict';
    const UX = window.SwarmEnhancedUX;
    if (!UX) return;

    const KEY_GROUPED = 'esux_groups_active_v1';

    function lsGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } }

    // Default ON when nothing was saved yet.
    let groupedActive = (() => { const v = lsGet(KEY_GROUPED); return v === null ? true : v === '1'; })();

    const TXT = {
        groupActive: { en: 'Group Active', ru: 'Группировать активные' },
        refresh: { en: 'Re-group newly enabled sections', ru: 'Перегруппировать: подтянуть только что включённые разделы наверх' },
        groupTitle: { en: 'Keep enabled / preset sections grouped at the top of Inputs', ru: 'Держать включённые разделы и разделы из пресетов наверху списка Inputs' }
    };
    function lang() { return UX.config && UX.config.lang === 'en' ? 'en' : 'ru'; }
    function biLabel(key) {
        const p = TXT[key];
        if (lang() !== 'ru' || p.en === p.ru) return '<span class="eux-bi-en">' + UX.escapeHtml(p.en) + '</span>';
        return '<span class="eux-bi-en">' + UX.escapeHtml(p.en) + '</span> <span class="eux-bi-ru">' + UX.escapeHtml(p.ru) + '</span>';
    }
    function plain(key) { const p = TXT[key]; return lang() === 'ru' ? p.ru : p.en; }

    function getArea() {
        return document.getElementById('main_inputs_area');
    }

    function getGroups(area) {
        if (!area) return [];
        return Array.from(area.querySelectorAll(':scope > .input-group'));
    }

    function getGroupKey(grp, idx) {
        if (grp.id) return grp.id;
        if (!grp.dataset.euxGroupKey) {
            const label = grp.querySelector('.input-group-header .header-label')?.textContent?.trim() || ('group_' + idx);
            grp.dataset.euxGroupKey = 'eux_grp_' + label.toLowerCase().replace(/[^a-z0-9]+/g, '_');
        }
        return grp.dataset.euxGroupKey;
    }

    function getPresetDrivenGroups() {
        const groupKeys = new Set();
        try {
            const presets = window.currentPresets;
            if (!Array.isArray(presets) || presets.length === 0) return groupKeys;
            const paramKeys = new Set();
            for (const p of presets) {
                if (p && p.param_map && typeof p.param_map === 'object') {
                    for (const k of Object.keys(p.param_map)) {
                        paramKeys.add(k.toLowerCase());
                    }
                }
            }
            for (const key of paramKeys) {
                const input = document.getElementById('input_' + key);
                if (!input) continue;
                const grp = input.closest('#main_inputs_area > .input-group');
                if (grp) groupKeys.add(getGroupKey(grp, 0));
            }
        } catch { /* ignore */ }
        return groupKeys;
    }

    function isGroupDirectlyActive(groupEl) {
        if (groupEl.querySelector('.input-group-header-activated')) return true;
        const headerCb = groupEl.querySelector('.input-group-header input[type="checkbox"]');
        if (headerCb && headerCb.checked) return true;
        const paramToggles = groupEl.querySelectorAll('.input-group-content input[type="checkbox"][id$="_toggle"]');
        for (const cb of paramToggles) {
            if (cb.checked) return true;
        }
        return false;
    }

    function applyGrouping() {
        const area = getArea();
        if (!area) return;

        const groups = getGroups(area);

        if (!groupedActive) {
            area.classList.remove('eux-groups-flex');
            for (const grp of groups) {
                grp.style.order = '';
                grp.classList.remove('eux-group-active-grouped', 'eux-group-preset-grouped');
                const oldBadge = grp.querySelector('.eux-preset-badge');
                if (oldBadge) oldBadge.remove();
            }
            updateControl();
            return;
        }

        const presetGroups = getPresetDrivenGroups();
        area.classList.add('eux-groups-flex');

        groups.forEach((grp, idx) => {
            const key = getGroupKey(grp, idx);
            const oldBadge = grp.querySelector('.eux-preset-badge');
            if (oldBadge) oldBadge.remove();
            grp.classList.remove('eux-group-active-grouped', 'eux-group-preset-grouped');

            const keyLower = key.toLowerCase();
            if (keyLower.includes('starred')) {
                grp.style.order = String(-1000 + idx);
                return;
            }
            if (keyLower.includes('coreparameters') || keyLower.includes('resolution')) {
                grp.style.order = String(-900 + idx);
                return;
            }

            const active = isGroupDirectlyActive(grp);
            const fromPreset = presetGroups.has(key);

            if (active) {
                grp.classList.add('eux-group-active-grouped');
                grp.style.order = String(-500 + idx);
            } else if (fromPreset) {
                grp.classList.add('eux-group-preset-grouped');
                grp.style.order = String(-300 + idx);
                const label = grp.querySelector('.input-group-header .header-label');
                if (label) {
                    const badge = document.createElement('span');
                    badge.className = 'eux-preset-badge';
                    badge.textContent = UX.t('fromPreset');
                    label.appendChild(badge);
                }
            } else {
                grp.style.order = String(idx + 100);
            }
        });

        updateControl();
    }

    function updateControl() {
        const groupBtn = document.getElementById('eux-groups-toggle-active');
        if (groupBtn) {
            groupBtn.classList.toggle('eux-btn-active', groupedActive);
            groupBtn.setAttribute('aria-pressed', groupedActive ? 'true' : 'false');
            groupBtn.innerHTML = UX.icon('layers', 13) + ' ' + UX.bi(groupedActive ? 'ungroupActive' : 'groupActive');
        }
        const rf = document.getElementById('eux-groups-refresh');
        if (rf) { rf.style.display = groupedActive ? '' : 'none'; rf.title = plain('refresh'); }
    }

    function setGrouped(on, persist) {
        groupedActive = !!on;
        if (persist) lsSet(KEY_GROUPED, groupedActive ? '1' : '0');
        applyGrouping();
    }

    /** Places the sticky Group Active / Ungroup toolbar at the TOP, right before #main_inputs_area. */
    function ensureControl() {
        // v2.5.1: remove any leftover bottom-bar control / framing from v2.5.0.
        const oldBottom = document.getElementById('eux-groups-bottom-control');
        if (oldBottom) oldBottom.remove();
        for (const bar of document.querySelectorAll('.advanced_input_checkbox.esux-sidebar-bottom-framed')) {
            bar.classList.remove('esux-sidebar-bottom-framed');
        }

        const area = getArea();
        if (!area || !area.parentElement) { frameModelSelector(); return; }

        let bar = document.getElementById('eux-groups-toolbar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'eux-groups-toolbar';
            bar.className = 'eux-groups-toolbar';
            bar.innerHTML =
                '<button type="button" class="basic-button eux-btn eux-btn-sm" id="eux-groups-toggle-active"></button>' +
                '<button type="button" class="eux-groups-refresh" id="eux-groups-refresh" aria-label="refresh">&#x21bb;</button>';
            bar.querySelector('#eux-groups-toggle-active').addEventListener('click', e => {
                e.preventDefault();
                setGrouped(!groupedActive, true);
            });
            bar.querySelector('#eux-groups-refresh').addEventListener('click', e => {
                e.preventDefault();
                if (groupedActive) applyGrouping();
            });
        }
        if (bar.nextElementSibling !== area || bar.parentElement !== area.parentElement) {
            area.parentElement.insertBefore(bar, area);
        }
        frameModelSelector();
        updateControl();
    }

    /** Frames the quick current-model selector in the bottom info bar. */
    function frameModelSelector() {
        const sel = document.getElementById('current_model');
        if (!sel) return;
        sel.classList.add('esux-current-model-framed');
        const wrap = sel.closest('.bottom-info-bar-component') || sel.parentElement;
        if (wrap) wrap.classList.add('esux-current-model-cell');
    }

    // ------------------------------------------------------------ Models tab auto-scroll
    function modelsTabVisible() {
        const tab = document.getElementById('Models-Tab');
        if (!tab) return false;
        if (!(tab.classList.contains('active') || tab.classList.contains('show'))) return false;
        return tab.offsetParent !== null || tab.getClientRects().length > 0;
    }

    function scrollToSelectedModel() {
        const list = document.getElementById('model_list');
        if (!list) return false;
        const sel = list.querySelector('.model-selected');
        if (!sel) return false;
        try { sel.scrollIntoView({ block: 'center', behavior: 'instant' }); }
        catch { try { sel.scrollIntoView({ block: 'center' }); } catch { /* ignore */ } }
        return true;
    }

    let scrollTimers = [];
    function scheduleScrollToSelected() {
        for (const t of scrollTimers) clearTimeout(t);
        scrollTimers = [];
        // Retry a few times: the list may render asynchronously after the tab opens.
        for (const delay of [0, 80, 250, 600, 1200]) {
            scrollTimers.push(setTimeout(() => {
                if (modelsTabVisible()) scrollToSelectedModel();
            }, delay));
        }
    }

    function hookModelsTab() {
        const header = document.getElementById('modelstabheader');
        if (header && !header.dataset.esuxScrollHook) {
            header.dataset.esuxScrollHook = '1';
            header.addEventListener('click', () => scheduleScrollToSelected());
        }
        document.addEventListener('shown.bs.tab', e => {
            const t = e.target;
            if (t && (t.id === 'modelstabheader' || t.getAttribute('href') === '#Models-Tab')) scheduleScrollToSelected();
        });
        const tab = document.getElementById('Models-Tab');
        if (tab && !tab.dataset.esuxScrollHook) {
            tab.dataset.esuxScrollHook = '1';
            let wasVisible = modelsTabVisible();
            new MutationObserver(() => {
                const vis = modelsTabVisible();
                if (vis && !wasVisible) scheduleScrollToSelected();
                wasVisible = vis;
            }).observe(tab, { attributes: true, attributeFilter: ['class', 'style'] });
            const list = document.getElementById('model_list');
            if (list) {
                let t = null;
                new MutationObserver(() => {
                    // After a (re)render while the tab is visible and nothing is scrolled yet? Keep it light:
                    // only auto-scroll right after the tab becomes visible is handled above; here we just
                    // catch the first render after opening when the list was empty.
                    if (!modelsTabVisible()) return;
                    if (list.dataset.esuxPendingScroll !== '1') return;
                    clearTimeout(t);
                    t = setTimeout(() => { if (scrollToSelectedModel()) list.dataset.esuxPendingScroll = '0'; }, 120);
                }).observe(list, { childList: true, subtree: true });
            }
        }
        if (header && !header.dataset.esuxScrollHook2) {
            header.dataset.esuxScrollHook2 = '1';
            header.addEventListener('click', () => { const l = document.getElementById('model_list'); if (l) l.dataset.esuxPendingScroll = '1'; });
        }
    }

    UX.onReady(() => {
        ensureControl();
        hookModelsTab();
        if (groupedActive) applyGrouping();
        // Inputs are often rendered after load; re-apply a few times early on.
        for (const d of [800, 2000, 4000]) setTimeout(() => { ensureControl(); hookModelsTab(); if (groupedActive) applyGrouping(); }, d);

        const area = getArea();
        if (area) {
            let timer = null;
            const obs = new MutationObserver(() => {
                clearTimeout(timer);
                timer = setTimeout(() => {
                    ensureControl();
                    if (groupedActive) applyGrouping();
                }, 200);
            });
            obs.observe(area, { childList: true });
        }

        // Reuse Parameters / preset changes toggle inputs without adding groups: re-group after them.
        const wrapReuse = (tries = 0) => {
            const fn = window.copy_current_image_params;
            if (typeof fn !== 'function') { if (tries < 60) setTimeout(() => wrapReuse(tries + 1), 250); return; }
            if (fn.__esuxGroupsWrapped) return;
            const wrapped = function () {
                const res = fn.apply(this, arguments);
                if (groupedActive) { setTimeout(applyGrouping, 150); setTimeout(applyGrouping, 600); }
                return res;
            };
            wrapped.__esuxGroupsWrapped = true;
            window.copy_current_image_params = wrapped;
        };
        wrapReuse();
        document.addEventListener('click', e => {
            if (!groupedActive) return;
            const t = e.target;
            if (t && typeof t.closest === 'function' && t.closest('#Presets-Tab .preset-block, #Presets-Tab .browser-list-entry, #Presets-Tab .browser-details-list-entry')) {
                setTimeout(applyGrouping, 300);
            }
        }, true);

        UX.onConfigChange(updateControl);
    });

    window.SwarmEnhancedUXGroups = {
        isGrouped: () => groupedActive,
        setGrouped: on => setGrouped(on, true),
        regroup: () => applyGrouping(),
        scrollToSelectedModel
    };
})();

/**
 * Module 2: Inputs Parameter Groups — Lightweight On-Demand "Group Active / Ungroup"
 * - Zero lag: NO drag-and-drop handles, NO ↑/↓ reorder buttons, NO heavy observers, NO animations.
 * - Single clean toggle button at top of Inputs: [Group Active / Ungroup]
 * - When toggled ON: collects active/enabled & preset-driven parameter groups cleanly at the top.
 * - When toggled OFF: removes flex ordering completely so SwarmUI's native order is restored untouched.
 */
(function () {
    'use strict';
    const UX = window.SwarmEnhancedUX;
    if (!UX) return;

    let groupedActive = false;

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
            updateToolbarLabel();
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

        updateToolbarLabel();
    }

    function updateToolbarLabel() {
        const groupBtn = document.getElementById('eux-groups-toggle-active');
        if (groupBtn) {
            groupBtn.classList.toggle('eux-btn-active', groupedActive);
            groupBtn.innerHTML = UX.icon('layers', 13) + ' ' + UX.bi(groupedActive ? 'ungroupActive' : 'groupActive');
        }
    }

    function ensureToolbar() {
        const area = getArea();
        if (!area || !area.parentElement) return;
        if (document.getElementById('eux-groups-toolbar')) return;

        const bar = document.createElement('div');
        bar.id = 'eux-groups-toolbar';
        bar.className = 'eux-groups-toolbar';
        bar.innerHTML = `
            <button type="button" class="basic-button eux-btn eux-btn-sm" id="eux-groups-toggle-active"></button>
        `;

        area.parentElement.insertBefore(bar, area);

        bar.querySelector('#eux-groups-toggle-active').addEventListener('click', () => {
            groupedActive = !groupedActive;
            applyGrouping();
        });

        updateToolbarLabel();
    }

    UX.onReady(() => {
        ensureToolbar();
        const area = getArea();
        if (area) {
            let timer = null;
            const obs = new MutationObserver(() => {
                clearTimeout(timer);
                timer = setTimeout(() => {
                    ensureToolbar();
                    if (groupedActive) applyGrouping();
                }, 200);
            });
            obs.observe(area, { childList: true });
        }
        UX.onConfigChange(updateToolbarLabel);
    });
})();

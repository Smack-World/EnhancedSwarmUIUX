/**
 * Enhanced SwarmUI UX — Selected-LoRA strip: ComfyUI-style chips + one-click pause/enable toggle.
 * Pause = that LoRA's weight is written as 0 into the existing "LoRA Weights" parameter (loraweights),
 * while the chip keeps showing the remembered weight. Play restores the remembered weight exactly.
 * The LoRA stays in the request (author's system untouched); only its weight becomes 0 while paused.
 * Paused state + remembered weights persist in localStorage (survives reload / param memory restore).
 */
(function () {
    'use strict';
    const UX = window.SwarmEnhancedUX;
    if (!UX || typeof loraHelper === 'undefined') return;

    const KEY = 'eux_lora_paused_v1';
    let paused = (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } })();
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(paused)); } catch {} };

    const TIP_ON = 'LoRA on — click to bypass temporarily (weight sent as 0)\nLoRA включена — нажмите, чтобы временно отключить (вес уйдёт как 0)';
    const TIP_OFF = 'LoRA paused — click to enable again (previous weight is restored)\nLoRA на паузе — нажмите, чтобы снова включить (прежний вес вернётся)';

    const ICON_PLAY = '<svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true"><path d="M5 3.2v9.6L12.5 8z" fill="currentColor"/></svg>';
    const ICON_PAUSE = '<svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true"><rect x="4" y="3" width="3" height="10" rx="0.8" fill="currentColor"/><rect x="9" y="3" width="3" height="10" rx="0.8" fill="currentColor"/></svg>';

    let internal = false;
    let loadedOnce = false;

    function weightsInput() { return loraHelper.getLoraWeightsInput(); }

    /** Rewrite the loraweights parameter so paused LoRAs are sent with weight 0. */
    function enforceParam() {
        const wi = weightsInput();
        if (!wi || !loraHelper.selected) return;
        const sel = loraHelper.selected;
        if (!sel.length) return;
        const cur = wi.value === '' ? [] : wi.value.split(',');
        const vals = sel.map((l, i) => {
            if (paused[l.name] !== undefined) return '0';
            return cur.length > i && cur[i] !== '' ? cur[i] : String(l.weight);
        });
        const str = vals.join(',');
        if (wi.value !== str) {
            wi.value = str;
            if (typeof triggerChangeFor === 'function') triggerChangeFor(wi);
            const t = document.getElementById('input_loraweights_toggle');
            if (t && !t.checked) { t.checked = true; if (typeof triggerChangeFor === 'function') triggerChangeFor(t); }
        }
    }

    function makeToggle(name) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'eux-lora-pause';
        b.dataset.lora = name;
        const stop = e => { e.stopPropagation(); };
        b.addEventListener('mousedown', stop);
        b.addEventListener('mouseup', stop);
        b.addEventListener('mouseenter', stop);
        b.addEventListener('dblclick', e => { e.preventDefault(); e.stopPropagation(); });
        b.addEventListener('click', e => {
            e.preventDefault();
            e.stopPropagation();
            b.classList.remove('eux-lora-pause-press');
            void b.offsetWidth;
            b.classList.add('eux-lora-pause-press');
            setTimeout(() => b.classList.remove('eux-lora-pause-press'), 260);
            togglePause(name);
        });
        return b;
    }

    function paintChip(name) {
        const r = loraHelper.rendered[name];
        if (!r || !r.div) return;
        const div = r.div;
        let btn = div.querySelector(':scope > .eux-lora-pause');
        if (!btn) {
            btn = makeToggle(name);
            div.insertBefore(btn, div.firstChild);
        }
        const isPaused = paused[name] !== undefined;
        div.classList.toggle('eux-lora-paused', isPaused);
        btn.classList.toggle('eux-lora-pause-off', isPaused);
        const html = (isPaused ? ICON_PAUSE : ICON_PLAY) +
            '<span class="eux-lora-pause-label" translate="no" aria-hidden="true">' + (isPaused ? 'Off' : 'On') + '</span>';
        if (btn.dataset.state !== (isPaused ? 'off' : 'on')) {
            btn.innerHTML = html;
            btn.dataset.state = isPaused ? 'off' : 'on';
        }
        const enOnly = !!(UX.config && UX.config.lang === 'en');
        const tip = isPaused ? TIP_OFF : TIP_ON;
        btn.title = enOnly ? tip.split('\n')[0] : tip;
        const aria = isPaused ? 'LoRA paused / LoRA на паузе' : 'LoRA on / LoRA включена';
        btn.setAttribute('aria-label', enOnly ? aria.split(' / ')[0] : aria);
        btn.setAttribute('aria-pressed', isPaused ? 'true' : 'false');
        if (isPaused && r.weightInput && document.activeElement !== r.weightInput) {
            const w = paused[name];
            if (String(r.weightInput.value) !== String(w)) r.weightInput.value = w;
        }
    }

    function syncChips() {
        for (const name of Object.keys(loraHelper.rendered || {})) paintChip(name);
        // forget paused entries for LoRAs no longer selected
        let changed = false;
        // Only prune once the LoRA selection has actually been loaded (avoid wiping saved pauses during startup).
        // Never prune: during page load SwarmUI rebuilds the list several times with partial selections,
        // which used to wipe saved pauses. Stale entries are harmless (only applied to selected LoRAs) and are
        // dropped when that LoRA is paused/unpaused again or gets a real weight from presets/reuse.
        return;
        const selNames = new Set((loraHelper.selected || []).map(l => l.name));
        for (const name of Object.keys(paused)) {
            if (!selNames.has(name)) { delete paused[name]; changed = true; }
        }
        if (changed) save();
    }

    function togglePause(name) {
        const lora = (loraHelper.selected || []).find(l => l.name === name);
        if (!lora) return;
        if (paused[name] !== undefined) {
            const w = paused[name];
            delete paused[name];
            save();
            lora.setWeight(w);
            internal = true;
            try { loraHelper.rebuildParams(); loraHelper.rebuildUI(); } finally { internal = false; }
        } else {
            const r = loraHelper.rendered[name];
            const shown = r && r.weightInput ? r.weightInput.value : lora.weight;
            paused[name] = (shown === '' || shown == null) ? lora.weight : shown;
            save();
            internal = true;
            try { enforceParam(); } finally { internal = false; }
        }
        syncChips();
    }

    /** When the weight field of a paused chip is edited by the user, treat it as the new remembered weight; keep sending 0. */
    function hookWeightInputs() {
        for (const name of Object.keys(loraHelper.rendered || {})) {
            const r = loraHelper.rendered[name];
            if (!r || !r.weightInput || r.weightInput.dataset.euxPauseHook) continue;
            r.weightInput.dataset.euxPauseHook = '1';
            const onEdit = () => {
                if (paused[name] === undefined) return;
                paused[name] = r.weightInput.value;
                save();
                setTimeout(() => { internal = true; try { enforceParam(); } finally { internal = false; } syncChips(); }, 0);
            };
            r.weightInput.addEventListener('change', onEdit);
        }
    }

    // ---- wrap author's logic (non-destructive) ----
    const origRebuildUI = loraHelper.rebuildUI.bind(loraHelper);
    loraHelper.rebuildUI = function () {
        const res = origRebuildUI();
        try { hookWeightInputs(); syncChips(); } catch (e) { console.error('[EnhancedUX lora pause]', e); }
        return res;
    };

    const origRebuildParams = loraHelper.rebuildParams.bind(loraHelper);
    loraHelper.rebuildParams = function () {
        const res = origRebuildParams();
        if (!internal) {
            try { enforceParam(); syncChips(); } catch (e) { console.error('[EnhancedUX lora pause]', e); }
        }
        return res;
    };

    const origLoad = loraHelper.loadFromParams.bind(loraHelper);
    loraHelper.loadFromParams = function () {
        if (this.dedup) return origLoad();
        // Read incoming weights before the author rebuilds; decide paused/unpaused transitions.
        let incoming = null;
        try {
            const wi = weightsInput();
            const names = this.getLoraParamSelections();
            const ws = wi ? wi.value.split(',') : [];
            incoming = names.map((n, i) => [n, ws.length > i ? parseFloat(ws[i]) : NaN]);
        } catch {}
        const res = origLoad();
        loadedOnce = true;
        try {
            if (incoming) {
                let changed = false;
                for (const [n, w] of incoming) {
                    if (paused[n] === undefined) continue;
                    if (!isNaN(w) && w !== 0) {
                        // someone (preset, reuse, manual param edit) set a real weight -> treat as enabled
                        delete paused[n]; changed = true;
                        continue;
                    }
                    const l = this.selected.find(x => x.name === n);
                    if (l) l.weight = paused[n];
                }
                if (changed) save();
                origRebuildUI();
                hookWeightInputs();
                syncChips();
            }
        } catch (e) { console.error('[EnhancedUX lora pause]', e); }
        return res;
    };

    // Safety net: wrap the global getGenInput so paused LoRAs always go out with weight 0.
    function hookGenerate() {
        if (typeof window.getGenInput !== 'function' || window.getGenInput.__euxLoraPauseHook) return;
        const orig = window.getGenInput;
        const wrapped = function (...args) {
            const input = orig.apply(this, args);
            try {
                if (input && Object.keys(paused).length && input.loras) {
                    const names = Array.isArray(input.loras) ? input.loras : String(input.loras).split(',');
                    const ws = typeof input.loraweights === 'string' && input.loraweights !== '' ? input.loraweights.split(',') : [];
                    if (names.some(n => paused[n] !== undefined)) {
                        input.loraweights = names.map((n, i) => paused[n] !== undefined ? '0' : (ws.length > i && ws[i] !== '' ? ws[i] : '1')).join(',');
                    }
                }
            } catch (e) { console.error('[EnhancedUX lora pause]', e); }
            return input;
        };
        wrapped.__euxLoraPauseHook = true;
        window.getGenInput = wrapped;
    }

    UX.onReady(() => {
        hookGenerate();
        try { loraHelper.loadFromParams(); } catch {}
        setTimeout(() => { hookGenerate(); hookWeightInputs(); syncChips(); enforceParam(); }, 1500);
    });

    window.SwarmEnhancedUXLoraPause = { paused: () => ({ ...paused }), toggle: togglePause };
})();

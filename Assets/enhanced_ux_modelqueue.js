/**
 * Module 9 (v2.5.0-preview): Model Queue / Scenario Runner
 * - One compact button in the prompt / Generate row (.alt-prompt-buttons-wrapper, before #alt_generate_button).
 * - OFF by default and empty list by default: while the scenario is inactive, Generate behaves 100% like classic SwarmUI.
 * - When the scenario is active, pressing Generate (or "Start" in the popover) runs the queued models strictly
 *   one by one: switch ONLY the model via SwarmUI's native currentModelHelper, restore every other parameter
 *   (prompt, LoRAs, weights, resolution, styles...) from a snapshot, optionally apply a bound sampler preset,
 *   call native mainGenHandler.doGenerate(), wait until that batch's websocket closes, mark it done, continue.
 * - v2.5.3: classic player controls ▶ / ⏸ / ■.
 *     ▶ Play: activates the chain and queues every model that is not done yet (or starts again from #1 if all are done).
 *     ⏸ Pause: interrupts the SwarmUI queue, keeps ✓ on models whose image really arrived, turns the rest back to ○,
 *              and leaves Generate in normal manual mode until ▶ is pressed inside the menu.
 *     ■ Stop: interrupts the SwarmUI queue, switches the scenario off and clears all marks.
 * - Real completion tracking: each queued model gets ⏳ and its SwarmUI batch id; ✓ is set only when that batch's
 *   final image arrives (internalHandleData with data.image). Clicking the glyph toggles ✓ manually.
 * - Optional templates in localStorage (esux_modelqueue_templates_v1), none by default.
 */
(function () {
    'use strict';
    if (window.__esuxModelQueueLoaded) return;
    window.__esuxModelQueueLoaded = true;
    const UX = window.SwarmEnhancedUX || null;

    const KEY_TEMPLATES = 'esux_modelqueue_templates_v1';
    const KEY_LIST = 'esux_modelqueue_list_v1';
    const GEN_TIMEOUT_MS = 60 * 60 * 1000;

    const TXT = {
        button: { en: 'Model Chain', ru: 'Цепочка моделей' },
        queueShort: { en: 'Model Chain', ru: 'Цепочка' },
        stop: { en: 'Stop', ru: 'Стоп' },
        active: { en: 'Scenario active', ru: 'Активен сценарий' },
        activeHint: { en: 'When active, Generate runs the prompt through the queued models one by one.', ru: 'Когда включено, Generate прогоняет промпт по очереди через модели из списка.' },
        search: { en: 'Search model…', ru: 'Поиск модели…' },
        add: { en: 'Add model', ru: 'Добавить модель' },
        addN: { en: 'Add ({n})', ru: 'Добавить ({n})' },
        clearSel: { en: 'Clear', ru: 'Сбросить' },
        cancel: { en: 'Cancel', ru: 'Отмена' },
        inQueue: { en: 'Already in queue: {n}', ru: 'Уже в очереди: {n}' },
        noMatch: { en: 'No models found', ru: 'Модели не найдены' },
        empty: { en: 'Queue is empty. Press “+ Add model”.', ru: 'Список пуст. Нажмите «+ Добавить модель».' },
        keep: { en: 'Keep settings', ru: 'Не менять настройки' },
        autoPairs: { en: 'Auto-match pairs', ru: 'Автоподбор связок' },
        autoPairsTip: { en: 'Auto-match Sampler + Scheduler pairs for the models in the list', ru: 'Автоматически подобрать связки Sampler + Scheduler для моделей в списке' },
        autoTplNone: { en: 'Auto (no template)', ru: 'Авто (без шаблона)' },
        autoTplTip: { en: 'Pick an option: Auto-match, Current pair (all) — the Sampler + Scheduler from the left panel for every model, Keep settings (all) — reset every model, or a Sampler Chain template. The choice applies immediately', ru: 'Выберите вариант: Автоподбор, Текущая связка (для всех) — Sampler + Scheduler из левой панели для каждой модели, Не менять настройки (для всех) — сброс всех моделей, или шаблон Sampler Chain. Выбор применяется сразу' },
        autoTplCurrent: { en: 'Current pair (all)', ru: 'Текущая связка (для всех)' },
        autoTplCurrentTip: { en: 'Set the Sampler + Scheduler currently selected in the left panel for every model', ru: 'Поставить всем моделям Sampler + Scheduler, выбранные сейчас в левой панели' },
        autoTplKeep: { en: 'Keep settings (all)', ru: 'Не менять настройки (для всех)' },
        autoTplKeepTip: { en: 'Reset every model to “Keep settings” (use the left panel settings as they are)', ru: 'Вернуть все модели в «Не менять настройки» (использовать настройки левой панели как есть)' },
        appliedCurrent: { en: '✓ Current pair ({pair}): {filled} of {total}', ru: '✓ Текущая связка ({pair}): {filled} из {total}' },
        appliedKeep: { en: '✓ Keep settings: {total} of {total}', ru: '✓ Не менять настройки: {total} из {total}' },
        currentPairMissing: { en: 'Could not read Sampler and Scheduler from the left panel — model settings were not changed', ru: 'Не удалось прочитать Sampler и Scheduler в левой панели — настройки моделей не изменены' },
        appliedTpl: { en: '✓ Applied “{name}”: {filled} of {total}', ru: '✓ Применено «{name}»: {filled} из {total}' },
        appliedTplShort: { en: '✓ Applied “{name}”: {filled} of {total} (set the highlighted {missing} manually)', ru: '✓ Применено «{name}»: {filled} из {total} (подсвеченные {missing} задайте вручную)' },
        appliedAuto: { en: '✓ Auto-match: {filled} of {total}', ru: '✓ Автоподбор: {filled} из {total}' },
        appliedAutoShort: { en: '✓ Auto-match: {filled} of {total} (set the highlighted {missing} manually)', ru: '✓ Автоподбор: {filled} из {total} (подсвеченные {missing} задайте вручную)' },
        autoDone: { en: 'Assigned pairs to {n} models', ru: 'Подобраны связки для {n} моделей' },
        autoShortfall: { en: 'Template “{name}” has {have} pairs for {total} models — set the remaining {missing} manually', ru: 'В шаблоне «{name}» {have} связок на {total} моделей — задайте оставшиеся {missing} вручную' },
        autoEmpty: { en: 'Add models to the list first', ru: 'Сначала добавьте модели в список' },
        customOption: { en: '✎ Set custom…', ru: '✎ Задать свою…' },
        customSave: { en: 'Save', ru: 'Сохранить' },
        customEditTip: { en: 'Edit Sampler & Scheduler', ru: 'Изменить Sampler и Scheduler' },
        start: { en: 'Start', ru: 'Запустить' },
        cont: { en: 'Continue (from {n}/{m})', ru: 'Продолжить (с {n}/{m})' },
        restart: { en: 'Run again', ru: 'Запустить снова' },
        reset: { en: 'Reset', ru: 'Сбросить' },
        templates: { en: 'Templates', ru: 'Шаблоны' },
        noTemplate: { en: '— no template —', ru: '— без шаблона —' },
        saveTpl: { en: 'Save', ru: 'Сохранить' },
        delTpl: { en: 'Delete', ru: 'Удалить' },
        tplName: { en: 'Template name:', ru: 'Название шаблона:' },
        up: { en: 'Move up', ru: 'Выше' },
        down: { en: 'Move down', ru: 'Ниже' },
        remove: { en: 'Remove', ru: 'Убрать' },
        presetFor: { en: 'Sampler preset for this model', ru: 'Пресет сэмплера для этой модели' },
        done: { en: 'Done', ru: 'Готово' },
        running: { en: 'Running', ru: 'Генерируется' },
        pending: { en: 'Pending', ru: 'В очереди' },
        finished: { en: 'Finished {n}/{m}', ru: 'Завершено {n}/{m}' },
        stopped: { en: 'Stopped', ru: 'Остановлено' },
        noModels: { en: 'Add at least one model to the queue.', ru: 'Добавьте хотя бы одну модель в очередь.' },
        genFailed: { en: 'Generation failed or was interrupted — queue stopped.', ru: 'Генерация не удалась или была прервана — очередь остановлена.' },
        missingModel: { en: 'not found', ru: 'не найдена' },
        skippedMissing: { en: 'Skipped missing model: {name}', ru: 'Пропущена отсутствующая модель: {name}' },
        allMissing: { en: 'All models in the chain are missing — nothing to generate.', ru: 'Все модели в цепочке отсутствуют — генерировать нечего.' },
        skippedFailed: { en: 'Skipped model after an error: {name}', ru: 'Пропущена модель из-за ошибки: {name}' },
        modelMissing: { en: 'Model not found: {m}', ru: 'Модель не найдена: {m}' },
        close: { en: 'Close', ru: 'Закрыть' },
        title: { en: 'Model Queue — run one prompt through several models', ru: 'Очередь моделей — прогон одного промпта через несколько моделей' },
        offHint: { en: 'Scenario is off: Generate works as usual.', ru: 'Сценарий выключен: Generate работает как обычно.' },
        playStart: { en: '▶ Play', ru: '▶ Старт' },
        playResume: { en: '▶ Resume', ru: '▶ Продолжить' },
        pause: { en: '⏸ Pause', ru: '⏸ Пауза' },
        stopBtn: { en: '■ Stop', ru: '■ Стоп' },
        playHint: { en: 'Start the chain, or continue from the first model without ✓', ru: 'Запустить цепочку или продолжить с первой модели без ✓' },
        pauseHint: { en: 'Pause: stop the SwarmUI queue, keep finished ✓, Generate works manually until ▶', ru: 'Пауза: остановить очередь SwarmUI, сохранить готовые ✓; Generate работает вручную до нажатия ▶' },
        stopHint: { en: 'Stop: cancel the SwarmUI queue, switch the scenario off and clear all marks', ru: 'Стоп: отменить очередь SwarmUI, выключить сценарий и сбросить все отметки' },
        pausedToast: { en: 'Chain paused — Generate is back to manual mode.', ru: 'Цепочка на паузе — Generate работает в обычном режиме.' },
        stoppedToast: { en: 'Run stopped, scenario disabled.', ru: 'Прогон остановлен, сценарий выключен.' },
        pausedHint: { en: 'Paused: Generate works as usual. Press ▶ to continue the chain.', ru: 'Пауза: Generate работает как обычно. Нажмите ▶, чтобы продолжить цепочку.' },
        queued: { en: 'Queued in SwarmUI', ru: 'В очереди SwarmUI' },
        toggleMark: { en: 'Mark as done / reset', ru: 'Отметить выполненной / сбросить' },
        pausedStatus: { en: 'Paused', ru: 'Пауза' },
        queuedStatus: { en: 'In SwarmUI queue: {n}', ru: 'В очереди SwarmUI: {n}' }
    };

    function lang() { return UX && UX.config && UX.config.lang === 'en' ? 'en' : 'ru'; }
    function esc(s) {
        if (UX && UX.escapeHtml) return UX.escapeHtml(s);
        return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
    function sub(s, vars) { if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll('{' + k + '}', String(v)); return s; }
    function plain(key, vars) { const p = TXT[key]; return sub(lang() === 'ru' ? p.ru : p.en, vars); }
    /** v2.5.2: single-language label (RU by default, EN when UX.config.lang === 'en'). */
    function label(key, vars) { return esc(plain(key, vars)); }

    function lsGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } }
    function toast(msg, err) { if (UX && UX.toast) UX.toast(msg, err); else console.log('[EnhancedUX queue]', msg); }
    const sleep = ms => new Promise(r => setTimeout(r, ms));

    // ------------------------------------------------------------------ state
    // items: [{ model: cleanName, preset: presetId|'', done: bool, queued: bool, batchId: number|null }]
    const state = {
        active: false,          // scenario on/off (never persisted: always off on page load)
        paused: false,          // v2.5.3: paused -> Generate is manual until Play
        items: [],
        running: false,
        stopRequested: false,
        currentIdx: -1,
        lastStatus: '',         // '', 'finished', 'stopped', 'error'
        open: false,
        btn: null,
        pop: null,
        runToken: 0
    };

    function loadList() {
        try {
            const raw = JSON.parse(lsGet(KEY_LIST) || '[]');
            if (Array.isArray(raw)) state.items = raw.filter(x => x && typeof x.model === 'string').map(x => ({ model: x.model, preset: typeof x.preset === 'string' ? x.preset : '', custom: !!x.custom, done: false, queued: false, batchId: null }));
        } catch { state.items = []; }
    }
    function saveList() { lsSet(KEY_LIST, JSON.stringify(state.items.map(x => ({ model: x.model, preset: x.preset || '', ...(x.custom ? { custom: true } : {}) })))); }

    function loadTemplates() {
        try { const t = JSON.parse(lsGet(KEY_TEMPLATES) || '[]'); return Array.isArray(t) ? t.filter(x => x && x.name && Array.isArray(x.items)) : []; }
        catch { return []; }
    }
    function saveTemplates(t) { lsSet(KEY_TEMPLATES, JSON.stringify(t)); }

    function doneCount() { return state.items.filter(x => x.done).length; }
    function firstPending() { return state.items.findIndex(x => !x.done); }
    function rowNeedsQueue(x) {
        if (x.done) return false;
        if (isPairGroup(x)) {
            const subs = ensureSubs(x);
            if (subs && subs.length) return subs.some(y => !y.done && !y.queued);
        }
        return !x.queued;
    }
    function firstToQueue() { return state.items.findIndex(rowNeedsQueue); }
    function queuedCount() { return state.items.filter(x => x.queued && !x.done).length; }
    function chainEngaged() { return state.active && !state.paused && state.items.length > 0; }

    // ------------------------------------------------------------------ model helpers
    function cleanName(n) {
        n = String(n || '');
        return n.endsWith('.safetensors') ? n.slice(0, -'.safetensors'.length) : n;
    }

    function modelKey(n) {
        let s = String(n || '').replace(/\\/g, '/').replace(/\/+/g, '/').trim().replace(/^\/+/, '');
        if (s.toLowerCase().endsWith('.safetensors')) s = s.slice(0, -'.safetensors'.length);
        return s.toLowerCase();
    }
    function modelBase(n) {
        const k = modelKey(n);
        const i = k.lastIndexOf('/');
        return i >= 0 ? k.slice(i + 1) : k;
    }
    /** True only when the live model list is loaded and this model is definitely absent. */
    function isModelMissing(name, available) {
        const list = available || listModels();
        if (!list.length) return false;
        const key = modelKey(name);
        const base = modelBase(name);
        const queuedHasFolder = key.includes('/');
        for (const m of list) {
            const mk = modelKey(m);
            if (mk === key) return false;
            const mb = modelBase(m);
            if (mb !== base) continue;
            // One side has no folder: treat basename match as the same model.
            if (!queuedHasFolder || !mk.includes('/')) return false;
        }
        return true;
    }
    function markSkipped(item, sub) {
        if (sub) {
            sub.queued = false;
            sub.done = true;
            sub.batchId = null;
            syncRowFromSubs(item);
        } else {
            item.queued = false;
            item.skipped = true;
            item.done = true;
            item.batchId = null;
            if (Array.isArray(item.subs)) for (const x of item.subs) { x.queued = false; x.done = true; x.batchId = null; }
        }
    }

    function listModels() {
        const out = [];
        const seen = new Set();
        try {
            const mh = window.modelsHelpers;
            if (mh && typeof mh.listModelNames === 'function') {
                for (const n of mh.listModelNames('Stable-Diffusion') || []) {
                    const c = cleanName(n);
                    if (!seen.has(c)) { seen.add(c); out.push(c); }
                }
            }
        } catch { /* ignore */ }
        if (!out.length) {
            for (const id of ['current_model', 'input_model']) {
                const sel = document.getElementById(id);
                if (!sel) continue;
                for (const o of sel.options) {
                    const c = cleanName(o.value);
                    if (c && !seen.has(c)) { seen.add(c); out.push(c); }
                }
                if (out.length) break;
            }
        }
        out.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
        return out;
    }

    function currentModelName() {
        const h = window.currentModelHelper;
        const sel = document.getElementById('current_model');
        return cleanName((sel && sel.value) || (h && h.curModel) || '');
    }

    /** Switch ONLY the model, through SwarmUI's native helper. Resolves when the switch settled. */
    async function switchModel(name) {
        const h = window.currentModelHelper;
        const clean = cleanName(name);
        if (currentModelName() === clean) return true;
        if (h && typeof h.updateDesiredModel === 'function') {
            h.desiredModel = clean;
            await new Promise(res => { try { h.updateDesiredModel(() => res()); } catch { res(); } });
        } else {
            const sel = document.getElementById('current_model');
            if (sel) { sel.value = clean; sel.dispatchEvent(new Event('change')); await sleep(800); }
        }
        // Give SwarmUI a moment to apply model-linked UI updates.
        await sleep(150);
        return currentModelName() === clean || cleanName(h && h.curModel) === clean;
    }

    // ------------------------------------------------------------------ parameter snapshot (keep everything but the model)
    const SKIP_IDS = new Set(['input_model', 'input_model_toggle', 'current_model']);

    function paramElements() {
        const roots = ['main_inputs_area', 'main_inputs_area_hidden'].map(id => document.getElementById(id)).filter(Boolean);
        const els = [];
        for (const r of roots) for (const e of r.querySelectorAll('input[id], select[id], textarea[id]')) els.push(e);
        for (const id of ['alt_prompt_textbox', 'alt_negativeprompt_textbox']) { const e = document.getElementById(id); if (e) els.push(e); }
        return els;
    }

    function snapshotParams() {
        const snap = [];
        for (const e of paramElements()) {
            if (SKIP_IDS.has(e.id)) continue;
            const rec = { id: e.id, tag: e.tagName, type: e.type };
            if (e.type === 'checkbox' || e.type === 'radio') rec.checked = e.checked;
            else if (e.tagName === 'SELECT' && e.multiple) rec.multi = Array.from(e.selectedOptions).map(o => o.value);
            else rec.value = e.value;
            snap.push(rec);
        }
        let loras = null;
        try {
            const lh = window.loraHelper;
            if (lh && Array.isArray(lh.selectedLoras)) loras = JSON.parse(JSON.stringify(lh.selectedLoras));
        } catch { loras = null; }
        return { snap, loras };
    }

    function fire(e) {
        if (typeof window.triggerChangeFor === 'function') { try { window.triggerChangeFor(e); return; } catch { /* ignore */ } }
        e.dispatchEvent(new Event('input', { bubbles: true }));
        e.dispatchEvent(new Event('change', { bubbles: true }));
    }

    function restoreParams(saved) {
        if (!saved) return;
        for (const rec of saved.snap) {
            const e = document.getElementById(rec.id);
            if (!e) continue;
            let changed = false;
            if (rec.type === 'checkbox' || rec.type === 'radio') {
                if (e.checked !== rec.checked) { e.checked = rec.checked; changed = true; }
            } else if (rec.multi) {
                const cur = Array.from(e.selectedOptions).map(o => o.value);
                if (cur.join('\u0001') !== rec.multi.join('\u0001')) {
                    for (const o of e.options) o.selected = rec.multi.includes(o.value);
                    changed = true;
                }
            } else if (e.value !== rec.value) {
                if (e.tagName === 'SELECT' && rec.value && !Array.from(e.options).some(o => o.value === rec.value)) continue;
                e.value = rec.value;
                changed = true;
            }
            if (changed) {
                fire(e);
                if (rec.type === 'checkbox' && e.id.endsWith('_toggle') && typeof window.doToggleEnable === 'function') {
                    try { window.doToggleEnable(e.id.slice(0, -'_toggle'.length)); } catch { /* ignore */ }
                }
                if (e.type === 'range' && typeof window.updateRangeStyle === 'function') { try { window.updateRangeStyle(e); } catch { /* ignore */ } }
            }
        }
    }


    // ------------------------------------------------------------------ generation hooks
    function getGenHandler() {
        try { if (typeof mainGenHandler !== 'undefined' && mainGenHandler) return mainGenHandler; } catch { /* ignore */ }
        return window.mainGenHandler || null;
    }

    const gen = { handler: null, origDoGenerate: null, origButton: null, waiters: [], errorFlag: false, startedBatches: new Set() };

    function hookHandler(tries = 0) {
        const h = getGenHandler();
        if (!h || typeof h.doGenerate !== 'function') { if (tries < 120) setTimeout(() => hookHandler(tries + 1), 250); return; }
        if (h.__esuxQueueHooked) return;
        h.__esuxQueueHooked = true;
        gen.handler = h;

        const origInternal = h.internalHandleData;
        if (typeof origInternal === 'function') {
            h.internalHandleData = function (data, images, discardable, timeLastGenHit, actualInput, socketId, socket, isPreview, batch_id) {
                const res = origInternal.apply(this, arguments);
                try {
                    if (!isPreview && data) {
                        if (data.image) onBatchImage(batch_id);
                        if (data.socket_intention === 'close') {
                            const interrupted = this.interrupted >= batch_id;
                            notifyClosed(batch_id, interrupted);
                            onBatchClosed(batch_id);
                        }
                    }
                } catch (e) { console.warn('[EnhancedUX queue]', e); }
                return res;
            };
        }
        const origErr = h.hadError;
        if (typeof origErr === 'function') {
            h.hadError = function () {
                if (state.running) gen.errorFlag = true;
                return origErr.apply(this, arguments);
            };
        }
        // v2.5.3: batch ids are handed out by getBatchId() inside doGenerate (synchronously when a model is selected,
        // asynchronously only when SwarmUI has to look up a loaded model first). Claim them in submission order.
        if (typeof h.getBatchId === 'function') {
            const origGetBatchId = h.getBatchId;
            h.getBatchId = function () {
                const id = origGetBatchId.apply(this, arguments);
                try { claimBatchId(id); } catch (e) { console.warn('[EnhancedUX queue]', e); }
                return id;
            };
        }
        // Intercept the main Generate button path only (doGenerateButton). Other callers of doGenerate are untouched.
        if (typeof h.doGenerateButton === 'function') {
            gen.origButton = h.doGenerateButton;
            h.doGenerateButton = function (e) {
                // v2.5.3: only while the scenario is active AND not paused. Paused / inactive -> 100% native Generate.
                if (chainEngaged() && !(e && e.altKey)) {
                    if (state.running) return; // ignore repeated Generate presses while the chain is being queued
                    startRun();
                    return;
                }
                return gen.origButton.apply(this, arguments);
            };
        }
    }

    function notifyClosed(batch_id, interrupted) {
        for (const w of gen.waiters.slice()) {
            if (w.batch === null || w.batch === batch_id) w.resolve({ interrupted, error: gen.errorFlag });
        }
    }

    /** Runs one native generation and waits until its websocket closes. */
    async function generateOnceAndWait() {
        const h = gen.handler || getGenHandler();
        gen.errorFlag = false;
        const before = h.batchesEver;
        let waiter = null;
        const done = new Promise(resolve => { waiter = { batch: null, resolve }; gen.waiters.push(waiter); });
        try {
            h.doGenerate();
        } catch (e) {
            gen.waiters = gen.waiters.filter(w => w !== waiter);
            return { ok: false, reason: 'exception' };
        }
        // doGenerate assigns the batch id synchronously unless it bails out early (no session / no model).
        const t0 = Date.now();
        while (h.batchesEver === before && !gen.errorFlag && Date.now() - t0 < 15000) await sleep(50);
        if (h.batchesEver === before) {
            gen.waiters = gen.waiters.filter(w => w !== waiter);
            return { ok: false, reason: 'notstarted' };
        }
        waiter.batch = h.batchesEver;
        let timer = null;
        const timeout = new Promise(resolve => { timer = setTimeout(() => resolve({ timeout: true }), GEN_TIMEOUT_MS); });
        const stopPoll = new Promise(resolve => {
            const iv = setInterval(() => {
                if (!state.running || state.stopRequested) { clearInterval(iv); resolve({ stopped: true }); }
            }, 200);
            waiter._iv = iv;
        });
        const r = await Promise.race([done, timeout, stopPoll]);
        clearTimeout(timer);
        if (waiter._iv) clearInterval(waiter._iv);
        gen.waiters = gen.waiters.filter(w => w !== waiter);
        if (r.stopped) return { ok: false, reason: 'stopped' };
        if (r.timeout) return { ok: false, reason: 'timeout' };
        if (r.interrupted || r.error) return { ok: false, reason: 'interrupted' };
        return { ok: true };
    }

    function deactivateSamplerChain() {
        try {
            const sc = window.SwarmEnhancedUXSamplerChain;
            if (sc && typeof sc.deactivateForMutual === 'function' && sc.isActive && sc.isActive()) sc.deactivateForMutual();
        } catch (e) { console.warn('[EnhancedUX queue]', e); }
    }

    // ------------------------------------------------------------------ v2.5.3 real completion tracking
    // v2.5.4: a job is { item, sub } — sub is null for a plain model row, or one pair of a Sampler Chain group.
    const awaitingBatch = [];   // jobs submitted whose batch id is not known yet (FIFO)
    const batchItems = new Map(); // batchId -> job

    const PAIRGROUP_PREFIX = 'pairgroup:';
    const PAIR_PREFIX = 'pair:';
    const AUTO_TPL_CURRENT = '__current__';
    const AUTO_TPL_KEEP = '__keep__';
    function parseSinglePair(item) {
        if (!item || typeof item.preset !== 'string' || !item.preset.startsWith(PAIR_PREFIX)) return null;
        const body = item.preset.slice(PAIR_PREFIX.length);
        const sep = body.indexOf('::');
        if (sep <= 0) return null;
        const sampler = body.slice(0, sep), scheduler = body.slice(sep + 2);
        return (sampler && scheduler) ? { sampler, scheduler } : null;
    }
    function liveSelectValues(id, fallback) {
        const el = document.getElementById(id);
        const vals = [];
        if (el && el.options) {
            for (const o of el.options) {
                const v = (o.value || '').trim();
                if (v && !vals.includes(v)) vals.push(v);
            }
        }
        return vals.length ? vals : fallback;
    }
    function isPairGroup(item) { return typeof item.preset === 'string' && item.preset.startsWith(PAIRGROUP_PREFIX); }
    function pairGroupTemplate(item) {
        if (!isPairGroup(item)) return null;
        const id = item.preset.slice(PAIRGROUP_PREFIX.length);
        try {
            const api = window.SwarmEnhancedUXSamplerChain;
            const t = api && typeof api.getTemplates === 'function' ? api.getTemplates().find(x => x.id === id) : null;
            return t || null;
        } catch { return null; }
    }
    /** Pairs for a row bound to a Sampler Chain group (null when the row is not bound to one). */
    function pairsFor(item) {
        if (!isPairGroup(item)) return null;
        const t = pairGroupTemplate(item);
        if (t) return t.pairs;
        return Array.isArray(item.pairSnap) ? item.pairSnap : [];
    }
    function ensureSubs(item) {
        const pairs = pairsFor(item);
        if (!pairs) { item.subs = null; return null; }
        const same = Array.isArray(item.subs) && item.subs.length === pairs.length &&
            item.subs.every((x, i) => x.sampler === pairs[i].sampler && x.scheduler === pairs[i].scheduler);
        if (!same) item.subs = pairs.map(p => ({ sampler: p.sampler, scheduler: p.scheduler, done: false, queued: false, batchId: null }));
        return item.subs;
    }
    function clearSubs(item) { if (Array.isArray(item.subs)) for (const x of item.subs) { x.done = false; x.queued = false; x.batchId = null; } }
    function syncRowFromSubs(item) {
        if (!Array.isArray(item.subs) || !item.subs.length) return;
        item.done = item.subs.every(x => x.done);
        item.queued = !item.done && item.subs.some(x => x.queued && !x.done);
    }

    function claimBatchId(id) {
        while (awaitingBatch.length) {
            const job = awaitingBatch.shift();
            const it = job.item;
            if (!state.items.includes(it)) continue;
            if (job.sub) {
                if (!Array.isArray(it.subs) || !it.subs.includes(job.sub) || job.sub.done) continue;
                job.sub.batchId = id;
            } else {
                if (it.done) continue;
                it.batchId = id;
            }
            batchItems.set(id, job);
            return;
        }
    }

    function onBatchImage(batch_id) {
        const job = batchItems.get(batch_id);
        if (!job) return;
        batchItems.delete(batch_id);
        const it = job.item;
        if (!state.items.includes(it)) return;
        if (job.sub) {
            if (!Array.isArray(it.subs) || !it.subs.includes(job.sub)) return;
            job.sub.queued = false;
            job.sub.done = true;
            syncRowFromSubs(it);
        } else {
            it.queued = false;
            it.done = true;
        }
        if (state.items.length && firstPending() === -1 && !state.running) state.lastStatus = 'finished';
        renderAll();
    }

    function onBatchClosed(batch_id) {
        // Closed without a final image (interrupted, failed, model missing...): back to pending ○.
        const job = batchItems.get(batch_id);
        if (!job) return;
        batchItems.delete(batch_id);
        const it = job.item;
        if (job.sub) {
            if (job.sub.queued && !job.sub.done) { job.sub.queued = false; syncRowFromSubs(it); renderAll(); }
            return;
        }
        if (it.queued && !it.done) { it.queued = false; renderAll(); }
    }

    function forgetBatches() {
        awaitingBatch.length = 0;
        batchItems.clear();
    }

    // ------------------------------------------------------------------ run engine (native SwarmUI queue)
    /** Same rule as Sampler Chain: Refiner mirrors the pair unless esux_sampler_refiner_sync is explicitly '0'. */
    function wantsRefinerSync() {
        try { return localStorage.getItem('esux_sampler_refiner_sync') !== '0'; } catch { return true; }
    }

    function buildOverrides(item) {
        const overrides = { model: item.model };
        const p = parseSinglePair(item);
        if (p) {
            overrides.sampler = p.sampler;
            overrides.scheduler = p.scheduler;
            if (wantsRefinerSync()) {
                overrides.refinersampler = p.sampler;
                overrides.refinerscheduler = p.scheduler;
            }
        }
        return overrides;
    }

    async function waitSocketOpen(h, maxMs) {
        const t0 = Date.now();
        while (Date.now() - t0 < maxMs) {
            const sock = h && h.sockets ? h.sockets.normal : null;
            if (sock && sock.readyState === 1) return true; // WebSocket.OPEN
            await sleep(30);
        }
        return false;
    }

    /** ▶ Play / main Generate while the chain is engaged: queue every model that is not done (or not already queued). */
    async function startRun() {
        if (state.running) return;
        if (!state.items.length) { toast(plain('noModels'), true); openPopover(); return; }
        const h = gen.handler || getGenHandler();
        if (!h || typeof h.doGenerate !== 'function') {
            toast(plain('genFailed'), true);
            return;
        }
        state.paused = false;
        if (!state.active) state.active = true;
        if (firstPending() === -1) { for (const it of state.items) { it.done = false; it.queued = false; it.batchId = null; it.skipped = false; clearSubs(it); } forgetBatches(); } // fresh run
        deactivateSamplerChain();
        const availableNow = listModels();
        const pendingNow = state.items.filter(rowNeedsQueue);
        if (availableNow.length && pendingNow.length && pendingNow.every(it => isModelMissing(it.model, availableNow))) {
            for (const it of pendingNow) {
                markSkipped(it, null);
                toast(plain('skippedMissing', { name: it.model }), true);
            }
            state.lastStatus = 'allmissing';
            toast(plain('allMissing'), true);
            renderAll();
            return;
        }
        if (firstToQueue() === -1) { renderAll(); return; } // everything left is already waiting in the SwarmUI queue
        state.running = true;
        state.stopRequested = false;
        state.lastStatus = '';
        const token = ++state.runToken;
        renderAll();

        try {
            let queued = 0;
            while (!state.stopRequested && token === state.runToken) {
                const idx = firstToQueue();
                if (idx === -1) break;
                const item = state.items[idx];
                state.currentIdx = idx;
                renderAll();

                const availableStep = listModels();
                if (isModelMissing(item.model, availableStep)) {
                    markSkipped(item, null);
                    toast(plain('skippedMissing', { name: item.model }), true);
                    state.notice = plain('skippedMissing', { name: item.model });
                    state.noticeKind = 'warn';
                    renderAll();
                    continue;
                }

                const subs = isPairGroup(item) ? ensureSubs(item) : null;
                const sub = subs && subs.length ? subs.find(x => !x.done && !x.queued) : null;
                const job = { item, sub: sub || null };
                let overrides;
                if (sub) {
                    sub.queued = true;
                    sub.batchId = null;
                    item.queued = true;
                    overrides = { model: item.model, sampler: sub.sampler, scheduler: sub.scheduler };
                    if (wantsRefinerSync()) {
                        overrides.refinersampler = sub.sampler;
                        overrides.refinerscheduler = sub.scheduler;
                    }
                } else {
                    item.queued = true;
                    item.batchId = null;
                    overrides = buildOverrides(item);
                }
                const before = h.batchesEver || 0;
                awaitingBatch.push(job);
                try {
                    const ret = h.doGenerate(overrides);
                    if (ret && typeof ret.then === 'function') {
                        ret.then(null, e => {
                            console.warn('[EnhancedUX chain] doGenerate rejected', item.model, e);
                            const k = awaitingBatch.indexOf(job);
                            if (k !== -1) awaitingBatch.splice(k, 1);
                            markSkipped(item, sub);
                            toast(plain('skippedFailed', { name: item.model }), true);
                            renderAll();
                        });
                    }
                } catch (e) {
                    console.warn('[EnhancedUX chain] doGenerate failed', item.model, e);
                    { const k = awaitingBatch.indexOf(job); if (k !== -1) awaitingBatch.splice(k, 1); }
                    markSkipped(item, sub);
                    toast(plain('skippedFailed', { name: item.model }), true);
                    state.notice = plain('skippedFailed', { name: item.model });
                    state.noticeKind = 'warn';
                    renderAll();
                    continue;
                }
                if (gen.errorFlag) {
                    const k = awaitingBatch.indexOf(job);
                    if (k !== -1) awaitingBatch.splice(k, 1);
                    markSkipped(item, sub);
                    toast(plain('skippedFailed', { name: item.model }), true);
                    gen.errorFlag = false;
                    renderAll();
                    continue;
                }
                // Fallback if getBatchId could not be wrapped: the id was assigned synchronously.
                if (awaitingBatch.includes(job) && (h.batchesEver || 0) > before) {
                    awaitingBatch.splice(awaitingBatch.indexOf(job), 1);
                    if (sub) sub.batchId = h.batchesEver; else item.batchId = h.batchesEver;
                    batchItems.set(h.batchesEver, job);
                }
                // A pair-group row stays on the same item until all its pairs are queued (loop picks it again).
                queued++;
                renderAll();

                // Wait briefly after the first request so SwarmUI's shared WebSocket opens cleanly,
                // then all remaining models enqueue onto the same native SwarmUI queue in exact order.
                if (queued === 1) await waitSocketOpen(h, 2500);
                await sleep(120);
            }
            if (state.stopRequested && !state.lastStatus) state.lastStatus = 'stopped';
        } finally {
            state.running = false;
            state.currentIdx = -1;
            renderAll();
        }
    }

    function interruptSwarm() {
        try {
            const h = gen.handler || getGenHandler();
            if (h && typeof h.doInterrupt === 'function') h.doInterrupt(false);
        } catch { /* ignore */ }
    }

    /** ⏸ Pause: stop the SwarmUI queue, keep ✓ of finished models, Generate goes back to manual mode. */
    function pauseRun() {
        state.stopRequested = true;
        state.runToken++;
        interruptSwarm();
        state.running = false;
        state.paused = true;
        state.currentIdx = -1;
        state.lastStatus = 'paused';
        for (const it of state.items) {
            if (!it.done) { it.queued = false; it.batchId = null; }
            if (Array.isArray(it.subs)) for (const x of it.subs) if (!x.done) { x.queued = false; x.batchId = null; }
            syncRowFromSubs(it);
        }
        awaitingBatch.length = 0;
        // Keep batchItems: a model that finishes in the same moment still gets its ✓.
        renderAll();
        toast(plain('pausedToast'), false);
    }

    /** After applying a bound sampler preset, keep prompt/LoRAs/etc. as they were (preset may only change sampler params). */
    function restoreNonSamplerFromSnapshot(saved) {
        const samplerIds = new Set(['input_sampler', 'input_sampler_toggle', 'input_scheduler', 'input_scheduler_toggle',
            'input_steps', 'input_steps_rangeslider', 'input_cfgscale', 'input_cfgscale_rangeslider',
            'input_refinersampler', 'input_refinersampler_toggle', 'input_refinerscheduler', 'input_refinerscheduler_toggle']);
        restoreParams({ snap: saved.snap.filter(r => !samplerIds.has(r.id)) });
    }

    /** ■ Stop: cancel the SwarmUI queue, switch the scenario off, clear all marks. */
    function stopRun(interruptCurrent) {
        state.stopRequested = true;
        state.runToken++;
        state.running = false;
        state.active = false;
        state.paused = false;
        state.currentIdx = -1;
        state.lastStatus = 'stopped';
        for (const it of state.items) { it.done = false; it.queued = false; it.batchId = null; clearSubs(it); }
        forgetBatches();
        if (interruptCurrent) interruptSwarm();
        renderAll();
        toast(plain('stoppedToast'), false);
    }

    function resetMarks() {
        for (const it of state.items) { it.done = false; it.queued = false; it.batchId = null; clearSubs(it); }
        forgetBatches();
        state.lastStatus = '';
        renderAll();
    }

    // ------------------------------------------------------------------ UI
    function mountButton() {
        const genBtn = document.getElementById('alt_generate_button');
        const wrapper = document.querySelector('.alt-prompt-buttons-wrapper') || (genBtn ? genBtn.parentElement : null);
        if (!wrapper) return false;
        let btn = document.getElementById('esux-mq-button');
        if (!btn) {
            btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'esux-mq-button';
            btn.className = 'basic-button esux-mq-button';
            btn.setAttribute('aria-haspopup', 'dialog');
            btn.addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                togglePopover();
            });
        }
        const sc = document.getElementById('esux-sc-button');
        if (sc && sc.parentElement === wrapper) {
            // v2.5.4: Sampler Chain sits right after Model Chain.
            if (btn.parentElement !== wrapper || btn.nextElementSibling !== sc) wrapper.insertBefore(btn, sc);
        } else if (btn.parentElement !== wrapper || wrapper.lastElementChild !== btn) {
            wrapper.appendChild(btn);
        }
        state.btn = btn;
        syncButtonHeight();
        return true;
    }

    function syncButtonHeight() {
        const btn = state.btn, genBtn = document.getElementById('alt_generate_button');
        if (!btn || !genBtn) return;
        const h = Math.round(genBtn.getBoundingClientRect().height);
        if (h >= 24 && h <= 120) btn.style.height = h + 'px';
    }

    function buildPopover() {
        if (state.pop) return state.pop;
        const pop = document.createElement('div');
        pop.id = 'esux-mq-popover';
        pop.className = 'esux-mq-popover';
        pop.setAttribute('role', 'dialog');
        pop.hidden = true;
        pop.innerHTML =
            '<div class="esux-mq-head">' +
                '<span class="esux-mq-title"></span>' +
                '<button type="button" class="esux-mq-close" aria-label="close">&times;</button>' +
            '</div>' +
            '<div class="esux-sc-active-line">' +
                '<label class="esux-mq-active-row"><input type="checkbox" class="esux-mq-active"><span class="esux-mq-active-lbl"></span></label>' +
                '<label class="esux-sc-refiner-row"><input type="checkbox" class="esux-mq-refiner"><span class="esux-mq-refiner-lbl"></span></label>' +
            '</div>' +
            '<div class="esux-mq-hint"></div>' +
            '<div class="esux-mq-picker">' +
                '<button type="button" class="basic-button esux-mq-add"><span class="esux-mq-add-plus">+</span> <span class="esux-mq-add-lbl"></span></button>' +
                '<select class="esux-mq-auto-tpl"></select>' +
                '<button type="button" class="basic-button esux-mq-auto"></button>' +
            '</div>' +
            '<div class="esux-mq-notice" hidden></div>' +
            '<div class="esux-mq-list"></div>' +
            '<div class="esux-mq-actions">' +
                '<button type="button" class="basic-button esux-mq-start esux-mq-play"></button>' +
                '<button type="button" class="basic-button esux-mq-pause"></button>' +
                '<button type="button" class="basic-button esux-mq-stop"></button>' +
            '</div>' +
            '<div class="esux-mq-templates">' +
                '<span class="esux-mq-tpl-lbl"></span>' +
                '<select class="esux-mq-tpl-select"></select>' +
                '<button type="button" class="basic-button esux-mq-tpl-save"></button>' +
                '<button type="button" class="basic-button esux-mq-tpl-del"></button>' +
            '</div>' +
            '<div class="esux-mq-status"></div>';
        document.body.appendChild(pop);
        state.pop = pop;

        pop.addEventListener('click', e => e.stopPropagation());
        pop.querySelector('.esux-mq-close').addEventListener('click', closePopover);
        pop.querySelector('.esux-mq-refiner').addEventListener('change', e => {
            try { localStorage.setItem('esux_sampler_refiner_sync', e.target.checked ? '1' : '0'); } catch {}
        });
        const FALLBACK_SAMPLERS = ['euler', 'euler_ancestral', 'dpmpp_2m', 'dpmpp_2m_sde', 'dpmpp_3m_sde', 'dpmpp_sde_gpu', 'heun', 'heunpp2', 'exp_heun_2_x0', 'res_multistep', 'er_sde', 'uni_pc', 'deis', 'lcm'];
        const FALLBACK_SCHEDULERS = ['normal', 'simple', 'beta', 'karras', 'sgm_uniform', 'exponential', 'ddim_uniform', 'kl_optimal', 'linear_quadratic'];
        const BUILTIN_FALLBACK_PAIRS = [
            { sampler: 'euler', scheduler: 'beta' },
            { sampler: 'euler', scheduler: 'simple' },
            { sampler: 'dpmpp_2m_sde', scheduler: 'karras' },
            { sampler: 'dpmpp_2m', scheduler: 'karras' },
            { sampler: 'euler_ancestral', scheduler: 'normal' },
            { sampler: 'res_multistep', scheduler: 'karras' },
            { sampler: 'heunpp2', scheduler: 'simple' },
            { sampler: 'er_sde', scheduler: 'beta' }
        ];

        function readSwarmPresets() {
            const list = [];
            try { if (typeof allPresets !== 'undefined' && Array.isArray(allPresets)) list.push(...allPresets); } catch {}
            try { if (!list.length && typeof allPresetsUnsorted !== 'undefined' && Array.isArray(allPresetsUnsorted)) list.push(...allPresetsUnsorted); } catch {}
            if (!list.length && Array.isArray(window.allPresets)) list.push(...window.allPresets);
            if (!list.length && Array.isArray(window.allPresetsUnsorted)) list.push(...window.allPresetsUnsorted);
            const out = [];
            const seen = new Set();
            for (const raw of list) {
                const p = raw && raw.data ? raw.data : raw;
                if (!p || !p.title || seen.has(p.title)) continue;
                seen.add(p.title);
                out.push(p);
            }
            return out;
        }

        function presetPairFromMap(pm) {
            if (!pm || typeof pm !== 'object') return null;
            const map = {};
            for (const [k, v] of Object.entries(pm)) map[String(k).toLowerCase()] = v;
            const s = String(map.sampler || map.comfysampler || '').trim();
            const c = String(map.scheduler || map.comfyscheduler || '').trim();
            if (!s && !c) return null;
            const defS = ((document.getElementById('input_sampler') || {}).value || 'euler').trim();
            const defC = ((document.getElementById('input_scheduler') || {}).value || 'normal').trim();
            return { sampler: s || defS, scheduler: c || defC };
        }

        function tokenizeName(s) {
            return String(s || '').toLowerCase().replace(/\.safetensors$/i, '').split(/[^a-z0-9а-яё]+/).filter(w => w.length >= 2);
        }

        function matchSwarmPreset(modelName, presets) {
            if (!presets || !presets.length) return null;
            const fullLow = String(modelName || '').toLowerCase().replace(/\\/g, '/').replace(/\.safetensors$/i, '');
            const baseLow = fullLow.split('/').pop() || fullLow;
            const modelTokens = new Set(tokenizeName(baseLow));

            // 1a) Explicit SwarmUI presetModelLinker link
            try {
                const linker = (typeof presetModelLinker !== 'undefined' && presetModelLinker) || window.presetModelLinker;
                if (linker && typeof linker.getLinks === 'function') {
                    const links = linker.getLinks('Stable-Diffusion', modelName) || [];
                    for (const title of links) {
                        const hit = presets.find(p => p.title === title);
                        const pair = hit && presetPairFromMap(hit.param_map);
                        if (pair) return pair;
                    }
                }
            } catch {}

            // 1b) Direct param_map.model match
            for (const p of presets) {
                const pair = presetPairFromMap(p.param_map);
                if (!pair) continue;
                const pmModel = String((p.param_map && p.param_map.model) || '').toLowerCase().replace(/\\/g, '/').replace(/\.safetensors$/i, '');
                if (!pmModel) continue;
                const pmBase = pmModel.split('/').pop() || pmModel;
                if (pmModel === fullLow || pmBase === baseLow) return pair;
            }

            // 1c) Strong title token match (e.g. preset "KREA 2 Turbo" -> model "krea2_turbo")
            let best = null, bestScore = 0;
            for (const p of presets) {
                const pair = presetPairFromMap(p.param_map);
                if (!pair) continue;
                const pTitle = String(p.title || '').toLowerCase().replace(/\\/g, '/').split('/').pop() || '';
                const pTokens = tokenizeName(pTitle).filter(w => !/^(v?\d+)$/.test(w));
                if (!pTokens.length) continue;
                let hits = 0;
                for (const tk of pTokens) {
                    if (modelTokens.has(tk) || baseLow.includes(tk)) hits++;
                }
                const allMatch = hits === pTokens.length;
                if ((allMatch && pTokens.length >= 1) || hits >= 2) {
                    const score = hits * 10 + (allMatch ? 5 : 0);
                    if (score > bestScore) { bestScore = score; best = pair; }
                }
            }
            return best;
        }

        function matchSamplerChainTemplate(modelName, tpls) {
            if (!tpls || !tpls.length) return null;
            const fullLow = String(modelName || '').toLowerCase().replace(/\\/g, '/');
            const baseLow = fullLow.split('/').pop() || fullLow;
            const byId = id => tpls.find(t => t && t.id === id && Array.isArray(t.pairs) && t.pairs.length);

            // Priority 2: User custom templates in Sampler Chain
            let bestUser = null, bestScore = 0;
            for (const t of tpls) {
                if (!t || t.builtin || !t.name || !Array.isArray(t.pairs) || !t.pairs.length) continue;
                const tokens = tokenizeName(t.name).filter(w => w.length >= 3);
                if (!tokens.length) continue;
                let hits = 0;
                for (const w of tokens) { if (baseLow.includes(w) || fullLow.includes(w)) hits++; }
                if (hits > bestScore) { bestScore = hits; bestUser = t; }
            }
            if (bestUser) return bestUser;

            // Priority 3: Built-in architecture rules
            const rules = [
                [/(krea|flow)/, 'krea2_flow_top'],
                [/(flux|qwen|z[-_]?image|sd3|hidream|chroma|lumina)/, 'flux_qwen_zimage'],
                [/(turbo|lightning|lcm|hyper|schnell|4step|8step|dmd2)/, 'turbo_fast'],
                [/(anime|anim|illustrious|pony|noob|waifu|toon|cartoon|hentai|manga)/, 'anime_illustration'],
                [/(fantasy|paint|surreal|stylized|artistic)/, 'unusual_art'],
                [/(real|photo|portrait|juggernaut|epic|cyberreal|sdxl|\bxl\b|_xl|xl_)/, 'realism_classic']
            ];
            for (const [re, id] of rules) {
                if ((re.test(baseLow) || re.test(fullLow)) && byId(id)) return byId(id);
            }
            return null;
        }

        function allAvailablePairs(tpls) {
            const seen = new Set();
            const out = [];
            for (const t of (tpls || [])) {
                if (!t || !Array.isArray(t.pairs)) continue;
                for (const p of t.pairs) {
                    if (!p || !p.sampler || !p.scheduler) continue;
                    const k = p.sampler + '::' + p.scheduler;
                    if (seen.has(k)) continue;
                    seen.add(k);
                    out.push({ sampler: p.sampler, scheduler: p.scheduler });
                }
            }
            return out.length ? out : BUILTIN_FALLBACK_PAIRS.slice();
        }

        function shuffledCopy(arr) {
            const a = arr.slice();
            for (let i = a.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [a[i], a[j]] = [a[j], a[i]];
            }
            return a;
        }

        function assignSinglePair(it, p) {
            it.preset = PAIR_PREFIX + p.sampler + '::' + p.scheduler;
            it.custom = false;
            it._customOpen = false;
            it._missingPair = false;
            it.subs = null;
            it.pairSnap = null;
            it.done = false;
            it.queued = false;
            it.batchId = null;
        }

        function flashAutoBtn() {
            const btn = pop.querySelector('.esux-mq-auto');
            if (!btn) return;
            btn.classList.add('esux-mq-auto-ok');
            clearTimeout(state._autoFlashTimer);
            state._autoFlashTimer = setTimeout(() => { btn.classList.remove('esux-mq-auto-ok'); }, 1200);
        }

        function rowSig(it) {
            return (it.preset || '') + '|' + (it._missingPair ? '1' : '0');
        }
        function snapshotRows() { return state.items.map(rowSig); }
        function markChangedRows(before) {
            state.items.forEach((it, i) => { it._flash = rowSig(it) !== before[i]; });
            clearTimeout(state._rowFlashTimer);
            state._rowFlashTimer = setTimeout(() => {
                for (const it of state.items) it._flash = false;
                if (!state.pop) return;
                for (const row of state.pop.querySelectorAll('.esux-mq-row-updated')) row.classList.remove('esux-mq-row-updated');
            }, 1200);
        }
        function filledCount() { return state.items.filter(it => !!it.preset).length; }
        function missingCount() { return state.items.filter(it => it._missingPair).length; }

        function applyChosenTemplate(chosenId, tpls) {
            const tpl = tpls.find(t => t && t.id === chosenId);
            const pairs = tpl && Array.isArray(tpl.pairs) ? tpl.pairs : [];
            let filled = 0;
            state.items.forEach((it, idx) => {
                if (idx < pairs.length) {
                    assignSinglePair(it, pairs[idx]);
                    filled++;
                } else {
                    it.preset = '';
                    it.custom = false;
                    it._customOpen = false;
                    it._missingPair = true;
                    it.subs = null;
                    it.pairSnap = null;
                    it.done = false;
                    it.queued = false;
                    it.batchId = null;
                }
            });
            const missing = state.items.length - filled;
            const nm = tpl ? ((lang() !== 'ru' && tpl.nameen) ? tpl.nameen : tpl.name) : '';
            state.noticeKind = missing > 0 ? 'warn' : 'ok';
            state.notice = missing > 0
                ? plain('appliedTplShort', { name: nm, filled, total: state.items.length, missing })
                : plain('appliedTpl', { name: nm, filled, total: state.items.length });
            state._lastAutoSig = '';
            return filled;
        }

        /** Reads the live Sampler + Scheduler from SwarmUI's left panel (null when neither can be read). */
        function readLeftPanelPair() {
            const readVal = id => {
                const el = document.getElementById(id);
                return el && typeof el.value === 'string' ? el.value.trim() : '';
            };
            const sEl = document.getElementById('input_sampler');
            const cEl = document.getElementById('input_scheduler');
            if (!sEl && !cEl) return null;
            let sampler = readVal('input_sampler');
            let scheduler = readVal('input_scheduler');
            if (!sampler && !scheduler) return null;
            // One of the two is missing: fall back to the first available option of that control.
            if (!sampler) sampler = (liveSelectValues('input_sampler', [])[0] || 'euler');
            if (!scheduler) scheduler = (liveSelectValues('input_scheduler', [])[0] || 'normal');
            return { sampler, scheduler };
        }

        /** "Current pair (all)": put the left-panel Sampler + Scheduler on every model row. */
        function applyCurrentPairAll() {
            const p = readLeftPanelPair();
            if (!p) {
                toast(plain('currentPairMissing'), true);
                return false;
            }
            for (const it of state.items) assignSinglePair(it, p);
            state.noticeKind = 'ok';
            state.notice = plain('appliedCurrent', { pair: p.sampler + ' + ' + p.scheduler, filled: filledCount(), total: state.items.length });
            state._lastAutoSig = '';
            return true;
        }

        /** "Keep settings (all)": reset every model row to the default "Keep settings" state. */
        function applyKeepAll() {
            for (const it of state.items) {
                it.preset = '';
                it.custom = false;
                it._customOpen = false;
                it._missingPair = false;
                it.subs = null;
                it.pairSnap = null;
            }
            state.noticeKind = 'ok';
            state.notice = plain('appliedKeep', { total: state.items.length });
            state._lastAutoSig = '';
            return true;
        }

        function applyAutoMatch(tpls, allowShuffle) {
            const pool = allAvailablePairs(tpls);
            const sig = state.items.map(x => x.model).join('|');
            const allAlreadyHavePair = state.items.every(x => !!x.preset);
            const isRepeat = allowShuffle && allAlreadyHavePair && state._lastAutoSig === sig;

            if (isRepeat) {
                let bag = shuffledCopy(pool);
                let prevKey = '';
                for (const it of state.items) {
                    if (!bag.length) bag = shuffledCopy(pool);
                    if (bag.length > 1 && (bag[0].sampler + '::' + bag[0].scheduler) === prevKey) {
                        bag.push(bag.shift());
                    }
                    const p = bag.shift();
                    prevKey = p.sampler + '::' + p.scheduler;
                    assignSinglePair(it, p);
                }
                state.noticeKind = 'ok';
                state.notice = plain('appliedAuto', { filled: state.items.length, total: state.items.length });
                return state.items.length;
            }

            const presets = readSwarmPresets();
            const tplGroups = new Map();
            const unmatched = [];
            let filled = 0;

            for (const it of state.items) {
                it._missingPair = false;
                const presetPair = matchSwarmPreset(it.model, presets);
                if (presetPair) {
                    assignSinglePair(it, presetPair);
                    filled++;
                    continue;
                }
                const tpl = matchSamplerChainTemplate(it.model, tpls);
                if (tpl && Array.isArray(tpl.pairs) && tpl.pairs.length) {
                    if (!tplGroups.has(tpl.id)) tplGroups.set(tpl.id, { tpl, items: [] });
                    tplGroups.get(tpl.id).items.push(it);
                } else {
                    unmatched.push(it);
                }
            }

            for (const { tpl, items } of tplGroups.values()) {
                const pairs = tpl.pairs;
                items.forEach((it, idx) => {
                    if (idx < pairs.length) {
                        assignSinglePair(it, pairs[idx]);
                        filled++;
                    } else {
                        it.preset = '';
                        it.custom = false;
                        it._customOpen = false;
                        it._missingPair = true;
                        it.subs = null;
                        it.pairSnap = null;
                        it.done = false;
                        it.queued = false;
                        it.batchId = null;
                    }
                });
            }

            if (unmatched.length) {
                let bag = shuffledCopy(pool);
                let prevKey = '';
                for (const it of unmatched) {
                    if (!bag.length) bag = shuffledCopy(pool);
                    if (bag.length > 1 && (bag[0].sampler + '::' + bag[0].scheduler) === prevKey) {
                        bag.push(bag.shift());
                    }
                    const p = bag.shift();
                    prevKey = p.sampler + '::' + p.scheduler;
                    assignSinglePair(it, p);
                    filled++;
                }
            }

            const missing = missingCount();
            state.noticeKind = missing > 0 ? 'warn' : 'ok';
            state.notice = missing > 0
                ? plain('appliedAutoShort', { filled: filledCount(), total: state.items.length, missing })
                : plain('appliedAuto', { filled: filledCount(), total: state.items.length });
            state._lastAutoSig = sig;
            return filled;
        }

        function runPairApply(fromButton) {
            if (!state.items.length) { toast(plain('autoEmpty'), true); return; }
            const sc = window.SwarmEnhancedUXSamplerChain;
            const tpls = sc && typeof sc.getTemplates === 'function' ? sc.getTemplates() : [];
            const chosenId = (pop.querySelector('.esux-mq-auto-tpl') || {}).value || '';
            state.autoTplId = chosenId;
            const before = snapshotRows();
            if (chosenId === AUTO_TPL_CURRENT) {
                if (!applyCurrentPairAll()) { renderAll(); return; }
            }
            else if (chosenId === AUTO_TPL_KEEP) applyKeepAll();
            else if (chosenId) applyChosenTemplate(chosenId, tpls);
            else applyAutoMatch(tpls, !!fromButton);
            markChangedRows(before);
            saveList();
            renderAll();
            flashAutoBtn();
        }

        pop.querySelector('.esux-mq-auto-tpl').addEventListener('change', e => {
            state.autoTplId = e.target.value || '';
            state._lastAutoSig = '';
            runPairApply(false);
        });

        pop.querySelector('.esux-mq-auto').addEventListener('click', () => {
            runPairApply(true);
        });
        pop.querySelector('.esux-mq-active').addEventListener('change', e => {
            state.active = e.target.checked;
            if (state.active) {
                state.paused = false;
                deactivateSamplerChain();
            } else {
                // Switching the scenario off stops further queueing but keeps the ✓ progress.
                state.paused = false;
                if (state.running) { state.stopRequested = true; state.runToken++; }
            }
            renderAll();
        });
        pop.querySelector('.esux-mq-add').addEventListener('click', e => {
            e.preventDefault();
            if (state.pickerOpen) closePicker();
            else openPicker();
        });
        pop.querySelector('.esux-mq-start').addEventListener('click', () => {
            state.paused = false;
            state.active = true;
            deactivateSamplerChain();
            startRun();
        });
        pop.querySelector('.esux-mq-pause').addEventListener('click', () => pauseRun());
        pop.querySelector('.esux-mq-stop').addEventListener('click', () => stopRun(true));
        pop.querySelector('.esux-mq-tpl-select').addEventListener('change', e => {
            const name = e.target.value;
            if (!name) return;
            const t = loadTemplates().find(x => x.name === name);
            if (!t) return;
            state.items = t.items.filter(x => x && x.model).map(x => ({ model: cleanName(x.model), preset: x.preset || '', custom: !!x.custom, done: false, queued: false, batchId: null }));
            if (state.items.length) { state.active = true; deactivateSamplerChain(); }
            state.lastStatus = '';
            state.notice = '';
            saveList();
            renderAll();
        });
        pop.querySelector('.esux-mq-tpl-save').addEventListener('click', () => {
            if (!state.items.length) { toast(plain('noModels'), true); return; }
            const name = (window.prompt(plain('tplName'), '') || '').trim();
            if (!name) return;
            const tpls = loadTemplates().filter(x => x.name !== name);
            tpls.push({ name, items: state.items.map(x => ({ model: x.model, preset: x.preset || '', ...(x.custom ? { custom: true } : {}) })) });
            saveTemplates(tpls);
            renderTemplates(name);
        });
        pop.querySelector('.esux-mq-tpl-del').addEventListener('click', () => {
            const sel = pop.querySelector('.esux-mq-tpl-select');
            if (!sel.value) return;
            saveTemplates(loadTemplates().filter(x => x.name !== sel.value));
            renderTemplates('');
        });

        // Close ONLY on a genuine click outside the popover, the toggle button and the + picker menu.
        document.addEventListener('click', e => {
            if (!state.open) return;
            const t = e.target;
            if (!(t instanceof Node)) return;
            if (!document.contains(t)) return; // node detached by in-popover re-render
            if (pop.contains(t) || (state.btn && state.btn.contains(t))) return;
            if (state.picker && state.picker.contains(t)) return;
            if (t instanceof Element && t.closest('[class*="eux-ss"], [class*="eux-select"], [class*="esux-select"], .select2-container')) return;
            closePopover(); // also closes the + picker
        });
        document.addEventListener('keydown', e => {
            if (e.key !== 'Escape' || !state.open) return;
            if (state.pickerOpen) { closePicker(); return; }
            closePopover();
        });
        window.addEventListener('resize', () => { if (state.open) positionPopover(); if (state.pickerOpen) positionPicker(); syncButtonHeight(); });
        window.addEventListener('scroll', () => { if (state.pickerOpen) positionPicker(); }, true);
        return pop;
    }

    function positionPopover(reanchor) {
        const pop = state.pop, btn = state.btn;
        if (!pop || !btn) return;
        const M = 12;
        const pw = pop.offsetWidth || 360;
        const ph = pop.offsetHeight || 300;
        const vw = window.innerWidth, vh = window.innerHeight;
        if (!reanchor && state.lockedTop != null && state.lockedLeft != null) {
            let left = Math.max(M, Math.min(state.lockedLeft, vw - pw - M));
            let top = state.lockedTop;
            if (top + ph > vh - M) top = Math.max(M, vh - ph - M);
            pop.style.left = Math.round(left) + 'px';
            pop.style.top = Math.round(top) + 'px';
            if (state.pickerOpen) positionPicker();
            return;
        }
        const r = btn.getBoundingClientRect();
        let left = r.right - pw;
        left = Math.min(left, vw - pw - M);
        left = Math.max(M, left);
        const spaceBelow = vh - r.bottom - M;
        const spaceAbove = r.top - M;
        let top = (spaceBelow >= Math.min(ph + 6, 300) || spaceBelow >= spaceAbove)
            ? (r.bottom + 6)
            : (r.top - ph - 6);
        top = Math.min(top, vh - ph - M);
        top = Math.max(M, top);
        state.lockedLeft = Math.round(left);
        state.lockedTop = Math.round(top);
        pop.style.left = state.lockedLeft + 'px';
        pop.style.top = state.lockedTop + 'px';
        if (state.pickerOpen) positionPicker();
    }

    // ------------------------------------------------------------------ + model picker (multi-select, ordered)
    const pick = { order: [], filter: '' };

    function buildPicker() {
        if (state.picker) return state.picker;
        const pk = document.createElement('div');
        pk.id = 'esux-mq-modelpicker';
        pk.className = 'esux-mq-modelpicker';
        pk.hidden = true;
        pk.innerHTML =
            '<div class="esux-mq-pk-search-wrap"><input type="text" class="esux-mq-pk-search" autocomplete="off" spellcheck="false"></div>' +
            '<div class="esux-mq-pk-list" role="listbox" aria-multiselectable="true"></div>' +
            '<div class="esux-mq-pk-foot">' +
                '<button type="button" class="basic-button esux-mq-pk-add" disabled></button>' +
                '<button type="button" class="basic-button esux-mq-pk-clear"></button>' +
                '<button type="button" class="basic-button esux-mq-pk-cancel"></button>' +
            '</div>';
        document.body.appendChild(pk);
        state.picker = pk;
        pk.addEventListener('click', e => e.stopPropagation());
        const search = pk.querySelector('.esux-mq-pk-search');
        search.addEventListener('input', () => { pick.filter = search.value || ''; renderPickerList(); });
        search.addEventListener('keydown', e => {
            if (e.key === 'Enter') {
                const first = pk.querySelector('.esux-mq-pk-item');
                if (first) { e.preventDefault(); togglePick(first.dataset.model); }
            }
        });
        pk.querySelector('.esux-mq-pk-list').addEventListener('click', e => {
            const row = e.target.closest('.esux-mq-pk-item');
            if (!row) return;
            e.preventDefault();
            togglePick(row.dataset.model);
        });
        pk.querySelector('.esux-mq-pk-add').addEventListener('click', () => {
            const wanted = pick.order.slice();
            const wantedSet = new Set(wanted);
            const initial = pick.initial || [];
            const changed = wanted.join('\0') !== initial.join('\0');
            if (!wanted.length && !changed) return;
            // Keep every row that stays checked, including its sampler/scheduler/template settings.
            state.items = state.items.filter(it => wantedSet.has(it.model));
            const present = new Set(state.items.map(it => it.model));
            for (const m of wanted) {
                if (present.has(m)) continue;
                state.items.push({ model: m, preset: '', done: false, queued: false, batchId: null });
                present.add(m);
            }
            if (state.items.length) { state.active = true; deactivateSamplerChain(); }
            else state.active = false;
            saveList();
            closePicker();
            renderAll(); // main popover stays open
        });
        pk.querySelector('.esux-mq-pk-clear').addEventListener('click', () => { pick.order = []; renderPickerList(); });
        pk.querySelector('.esux-mq-pk-cancel').addEventListener('click', () => closePicker());
        return pk;
    }

    function togglePick(model) {
        if (!model) return;
        const i = pick.order.indexOf(model);
        if (i === -1) pick.order.push(model);
        else pick.order.splice(i, 1);
        renderPickerList();
    }

    function renderPickerLabels() {
        const pk = state.picker;
        if (!pk) return;
        pk.querySelector('.esux-mq-pk-search').placeholder = plain('search');
        pk.querySelector('.esux-mq-pk-clear').textContent = plain('clearSel');
        pk.querySelector('.esux-mq-pk-cancel').textContent = plain('cancel');
    }

    function renderPickerList() {
        const pk = state.picker;
        if (!pk) return;
        renderPickerLabels();
        const f = (pick.filter || '').toLowerCase().trim();
        const available = listModels();
        const models = available.filter(m => !f || m.toLowerCase().includes(f));
        for (const it of state.items) {
            if (!it || !it.model || !isModelMissing(it.model, available)) continue;
            if (models.some(m => modelKey(m) === modelKey(it.model))) continue;
            if (f && !String(it.model).toLowerCase().includes(f)) continue;
            models.push(it.model);
        }
        const counts = {};
        for (const it of state.items) counts[it.model] = (counts[it.model] || 0) + 1;
        const list = pk.querySelector('.esux-mq-pk-list');
        const scroll = list.scrollTop;
        list.innerHTML = '';
        if (!models.length) {
            list.innerHTML = '<div class="esux-mq-pk-empty">' + esc(plain('noMatch')) + '</div>';
        }
        const cur = currentModelName();
        for (const m of models) {
            const idx = pick.order.indexOf(m);
            const row = document.createElement('div');
            const gonePick = isModelMissing(m, available);
            row.className = 'esux-mq-pk-item' + (idx !== -1 ? ' esux-mq-pk-checked' : '') + (m === cur ? ' esux-mq-pk-current' : '') + (gonePick ? ' esux-mq-pk-gone' : '');
            row.dataset.model = m;
            row.setAttribute('role', 'option');
            row.setAttribute('aria-selected', idx !== -1 ? 'true' : 'false');
            row.innerHTML =
                '<input type="checkbox" class="esux-mq-pk-cb" tabindex="-1"' + (idx !== -1 ? ' checked' : '') + '>' +
                '<span class="esux-mq-pk-name" title="' + esc(m) + '">' + esc(m) + '</span>' +
                (gonePick ? '<span class="esux-mq-gone-badge">' + esc(plain('missingModel')) + '</span>' : '') +
                (counts[m] ? '<span class="esux-mq-pk-inq" title="' + esc(plain('inQueue', { n: counts[m] })) + '">×' + counts[m] + '</span>' : '') +
                '<span class="esux-mq-pk-badge">' + (idx !== -1 ? (idx + 1) : '') + '</span>';
            list.appendChild(row);
        }
        list.scrollTop = scroll;
        const addBtn = pk.querySelector('.esux-mq-pk-add');
        addBtn.textContent = plain('addN', { n: pick.order.length });
        const changed = pick.order.join('\0') !== (pick.initial || []).join('\0');
        addBtn.disabled = pick.order.length === 0 && !changed;
        pk.querySelector('.esux-mq-pk-clear').disabled = pick.order.length === 0;
    }

    function positionPicker() {
        const pk = state.picker, pop = state.pop;
        if (!pk || !pop) return;
        const anchor = pop.querySelector('.esux-mq-add');
        if (!anchor) return;
        const M = 12;
        const a = anchor.getBoundingClientRect();
        const w = pk.offsetWidth || 320;
        const h = pk.offsetHeight || 320;
        const vw = window.innerWidth, vh = window.innerHeight;
        const pr = pop.getBoundingClientRect();
        // Prefer opening beside the popover so the queue list stays visible.
        if (pr.right + 6 + w <= vw - M) {
            pk.style.left = Math.round(pr.right + 6) + 'px';
            pk.style.top = Math.round(Math.max(M, Math.min(a.top, vh - h - M))) + 'px';
            return;
        }
        if (pr.left - 6 - w >= M) {
            pk.style.left = Math.round(pr.left - 6 - w) + 'px';
            pk.style.top = Math.round(Math.max(M, Math.min(a.top, vh - h - M))) + 'px';
            return;
        }
        let left = Math.max(M, Math.min(a.left, vw - w - M));
        let top = a.bottom + 4;
        if (top + h > vh - M) {
            const above = a.top - h - 4;
            top = above >= M ? above : Math.max(M, vh - h - M);
        }
        pk.style.left = Math.round(left) + 'px';
        pk.style.top = Math.round(top) + 'px';
    }

    function openPicker() {
        buildPicker();
        pick.order = [];
        const seenOpen = new Set();
        for (const it of state.items) {
            if (!it || !it.model || seenOpen.has(it.model)) continue;
            seenOpen.add(it.model);
            pick.order.push(it.model);
        }
        pick.initial = pick.order.slice();
        pick.filter = '';
        state.picker.querySelector('.esux-mq-pk-search').value = '';
        state.pickerOpen = true;
        state.picker.hidden = false;
        renderPickerList();
        positionPicker();
        setTimeout(() => { try { state.picker.querySelector('.esux-mq-pk-search').focus(); } catch { /* ignore */ } }, 0);
    }

    function closePicker() {
        state.pickerOpen = false;
        pick.order = [];
        if (state.picker) state.picker.hidden = true;
    }

    function openPopover() {
        buildPopover();
        try { window.SwarmEnhancedUXSamplerChain?.closePopover?.(); } catch { /* ignore */ }
        state.open = true;
        state.pop.hidden = false;
        renderAll();
        renderTemplates();
        positionPopover();
    }
    function closePopover() {
        state.lockedTop = null;
        state.lockedLeft = null;
        closePicker();
        state.open = false;
        if (state.pop) state.pop.hidden = true;
    }
    function togglePopover() { if (state.open) closePopover(); else openPopover(); }

    function presetOptions(selected, isCustom) {
        const isRu = lang() === 'ru';
        let html = '<option value="">' + esc(plain('keep')) + '</option>';
        html += '<option value="__custom__">' + esc(plain('customOption')) + '</option>';
        try {
            const sc = window.SwarmEnhancedUXSamplerChain;
            const tpls = sc && typeof sc.getTemplates === 'function' ? sc.getTemplates() : [];

            const seenPairs = new Set();
            const pairList = [];
            for (const t of tpls) {
                if (!t || !Array.isArray(t.pairs)) continue;
                for (const p of t.pairs) {
                    if (!p || !p.sampler || !p.scheduler) continue;
                    const k = p.sampler + '::' + p.scheduler;
                    if (seenPairs.has(k)) continue;
                    seenPairs.add(k);
                    pairList.push({ val: PAIR_PREFIX + k, label: p.sampler + ' + ' + p.scheduler, custom: false });
                }
            }
            let selectedRendered = false;
            if (selected && selected.startsWith(PAIR_PREFIX)) {
                const k = selected.slice(PAIR_PREFIX.length);
                const sep = k.indexOf('::');
                const customLbl = sep > 0 ? (k.slice(0, sep) + ' / ' + k.slice(sep + 2)) : k;
                if (isCustom || !seenPairs.has(k)) {
                    html += '<option value="' + esc(selected) + '" selected>✎ ' + esc(customLbl) + '</option>';
                    selectedRendered = true;
                }
            }
            if (pairList.length) {
                html += '<optgroup label="' + esc(isRu ? 'Готовые связки (1 кадр)' : 'Ready pairs (1 image)') + '">';
                for (const p of pairList) {
                    const selAttr = (!selectedRendered && p.val === selected) ? ' selected' : '';
                    html += '<option value="' + esc(p.val) + '"' + selAttr + '>⚡ ' + esc(p.label) + '</option>';
                }
                html += '</optgroup>';
            }

            if (tpls.length) {
                html += '<optgroup label="' + esc(isRu ? 'Шаблон связок (серия)' : 'Sampler Chain templates (series)') + '">';
                for (const t of tpls) {
                    const v = PAIRGROUP_PREFIX + t.id;
                    const nm = (!isRu && t.nameen) ? t.nameen : t.name;
                    html += '<option value="' + esc(v) + '"' + (v === selected ? ' selected' : '') + '>🔗 ' + esc(nm) + ' (' + t.pairs.length + ')</option>';
                }
                html += '</optgroup>';
            }
            if (selected && selected.startsWith(PAIRGROUP_PREFIX) && !tpls.some(t => PAIRGROUP_PREFIX + t.id === selected)) {
                html += '<option value="' + esc(selected) + '" selected>🔗 ?</option>';
            }
        } catch { /* ignore */ }
        return html;
    }

    function renderTemplates(selectName) {
        const pop = state.pop;
        if (!pop) return;
        const sel = pop.querySelector('.esux-mq-tpl-select');
        const prev = selectName !== undefined ? selectName : sel.value;
        sel.innerHTML = '<option value="">' + esc(plain('noTemplate')) + '</option>';
        for (const t of loadTemplates()) {
            const o = document.createElement('option');
            o.value = t.name; o.textContent = t.name + ' (' + t.items.length + ')';
            sel.appendChild(o);
        }
        sel.value = prev || '';
    }

    function renderList() {
        const pop = state.pop;
        if (!pop) return;
        const list = pop.querySelector('.esux-mq-list');
        if (!state.items.length) {
            list.innerHTML = '<div class="esux-mq-empty">' + label('empty') + '</div>';
            return;
        }
        list.innerHTML = '';
        state.items.forEach((it, i) => {
            const row = document.createElement('div');
            if (isPairGroup(it) && !it.done) syncRowFromSubs(it);
            const isQueued = !it.done && !!it.queued;
            const gone = isModelMissing(it.model);
            row.className = 'esux-mq-row' + (it.done ? ' esux-mq-done' : '') + (isQueued ? ' esux-mq-queued' : '') + (it._missingPair ? ' esux-mq-row-missing' : '') + (it._flash ? ' esux-mq-row-updated' : '') + (gone ? ' esux-mq-row-gone' : '');
            const mark = it.done ? '✓' : (isQueued ? '⏳' : '○');
            const markTitle = plain(it.done ? 'done' : (isQueued ? 'queued' : 'pending')) + ' · ' + plain('toggleMark');
            const hasSinglePair = !!parseSinglePair(it);
            row.innerHTML =
                '<span class="esux-mq-num">' + (i + 1) + '.</span>' +
                '<button type="button" class="esux-mq-mark" title="' + esc(markTitle) + '" aria-label="' + esc(plain('toggleMark')) + '">' + mark + '</button>' +
                '<span class="esux-mq-name" title="' + esc(it.model) + '">' + esc(it.model) + '</span>' +
                (gone ? '<span class="esux-mq-gone-badge">' + esc(plain('missingModel')) + '</span>' : '') +
                '<select class="esux-mq-preset" title="' + esc(plain('presetFor')) + '">' + presetOptions(it.preset, it.custom) + '</select>' +
                (hasSinglePair ? '<button type="button" class="esux-mq-mini esux-mq-edit-pair" title="' + esc(plain('customEditTip')) + '">✎</button>' : '') +
                '<button type="button" class="esux-mq-mini esux-mq-up" title="' + esc(plain('up')) + '"' + (i === 0 ? ' disabled' : '') + '>↑</button>' +
                '<button type="button" class="esux-mq-mini esux-mq-down" title="' + esc(plain('down')) + '"' + (i === state.items.length - 1 ? ' disabled' : '') + '>↓</button>' +
                '<button type="button" class="esux-mq-mini esux-mq-remove" title="' + esc(plain('remove')) + '">×</button>';
            row.querySelector('.esux-mq-mark').addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                it.done = !it.done;
                it.queued = false;
                if (it.batchId !== null && it.batchId !== undefined) batchItems.delete(it.batchId);
                it.batchId = null;
                if (Array.isArray(it.subs)) for (const x of it.subs) { x.done = it.done; x.queued = false; x.batchId = null; }
                if (state.lastStatus === 'finished' && !it.done) state.lastStatus = '';
                renderAll();
            });
            const openCustomEditor = () => {
                it._prevPreset = it.preset || '';
                it._prevCustom = !!it.custom;
                it._customOpen = true;
                renderAll();
            };
            const editBtn = row.querySelector('.esux-mq-edit-pair');
            if (editBtn) editBtn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); openCustomEditor(); });
            row.querySelector('.esux-mq-preset').addEventListener('change', e => {
                const v = e.target.value;
                if (v === '__custom__') {
                    openCustomEditor();
                    return;
                }
                it._customOpen = false;
                it._missingPair = false;
                it.custom = false;
                it.preset = v; it.subs = null; it.pairSnap = null;
                const t = pairGroupTemplate(it);
                if (t) it.pairSnap = t.pairs.map(p => ({ sampler: p.sampler, scheduler: p.scheduler }));
                if (!state.items.some(x => x._missingPair)) state.notice = '';
                saveList();
                renderAll();
            });
            row.querySelector('.esux-mq-up').addEventListener('click', () => { if (i > 0) { [state.items[i - 1], state.items[i]] = [state.items[i], state.items[i - 1]]; saveList(); renderAll(); } });
            row.querySelector('.esux-mq-down').addEventListener('click', () => { if (i < state.items.length - 1) { [state.items[i + 1], state.items[i]] = [state.items[i], state.items[i + 1]]; saveList(); renderAll(); } });
            row.querySelector('.esux-mq-remove').addEventListener('click', () => { if (state.running) return; state.items.splice(i, 1); if (!state.items.length) { state.active = false; state.notice = ''; } saveList(); renderAll(); positionPopover(); });
            list.appendChild(row);
            if (it._customOpen) {
                const curP = parseSinglePair(it);
                const sVals = liveSelectValues('input_sampler', ['euler', 'euler_ancestral', 'dpmpp_2m', 'dpmpp_2m_sde', 'dpmpp_3m_sde', 'dpmpp_sde_gpu', 'heun', 'heunpp2', 'res_multistep', 'er_sde', 'uni_pc', 'deis', 'lcm']);
                const cVals = liveSelectValues('input_scheduler', ['normal', 'simple', 'beta', 'karras', 'sgm_uniform', 'exponential', 'ddim_uniform', 'kl_optimal', 'linear_quadratic']);
                const defS = curP ? curP.sampler : ((document.getElementById('input_sampler') || {}).value || sVals[0]);
                const defC = curP ? curP.scheduler : ((document.getElementById('input_scheduler') || {}).value || cVals[0]);
                if (defS && !sVals.includes(defS)) sVals.unshift(defS);
                if (defC && !cVals.includes(defC)) cVals.unshift(defC);
                const ed = document.createElement('div');
                ed.className = 'esux-mq-custom-pair';
                ed.innerHTML =
                    '<select class="esux-sc-row-sel esux-mq-cp-s" aria-label="Sampler">' + sVals.map(v => '<option value="' + esc(v) + '"' + (v === defS ? ' selected' : '') + '>' + esc(v) + '</option>').join('') + '</select>' +
                    '<span class="esux-sc-sep">/</span>' +
                    '<select class="esux-sc-row-sel esux-mq-cp-c" aria-label="Scheduler">' + cVals.map(v => '<option value="' + esc(v) + '"' + (v === defC ? ' selected' : '') + '>' + esc(v) + '</option>').join('') + '</select>' +
                    '<button type="button" class="basic-button esux-mq-cp-save">' + esc(plain('customSave')) + '</button>' +
                    '<button type="button" class="esux-mq-mini esux-mq-cp-cancel" title="' + esc(plain('cancel')) + '">✕</button>';
                ed.addEventListener('click', e => e.stopPropagation());
                const sEl = ed.querySelector('.esux-mq-cp-s');
                const cEl = ed.querySelector('.esux-mq-cp-c');
                ed.querySelector('.esux-mq-cp-save').addEventListener('click', e => {
                    e.preventDefault();
                    e.stopPropagation();
                    it.preset = PAIR_PREFIX + sEl.value + '::' + cEl.value;
                    it.custom = true;
                    it._customOpen = false;
                    it._missingPair = false;
                    it.subs = null;
                    it.pairSnap = null;
                    if (!state.items.some(x => x._missingPair)) state.notice = '';
                    saveList();
                    renderAll();
                });
                ed.querySelector('.esux-mq-cp-cancel').addEventListener('click', e => {
                    e.preventDefault();
                    e.stopPropagation();
                    it.preset = it._prevPreset !== undefined ? it._prevPreset : it.preset;
                    it.custom = !!it._prevCustom;
                    it._customOpen = false;
                    renderAll();
                });
                list.appendChild(ed);
            }
        });
    }

    function renderButton() {
        const btn = state.btn;
        if (!btn) return;
        const n = state.items.length, d = doneCount();
        const isRu = lang() === 'ru';
        const paused = state.active && state.paused;
        const on = state.active && !state.paused;
        let mainTxt, subTxt = '';
        if (paused) {
            mainTxt = 'Model Chain · PAUSED' + (n ? ' (' + d + '/' + n + ')' : '');
            subTxt = isRu ? 'на паузе · ручной режим' : '';
        } else if (on) {
            mainTxt = 'Model Chain · ON' + (n ? ' (' + d + '/' + n + ')' : '');
            subTxt = isRu ? 'цепочка активна' : '';
        } else if (n) {
            mainTxt = 'Model Chain · OFF';
            subTxt = isRu ? 'цепочка выкл' : '';
        } else {
            mainTxt = 'Model Chain';
            subTxt = isRu ? 'цепочка моделей' : '';
        }
        const ico = '<svg class="esux-mq-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 12 12 17 22 12"></polyline><polyline points="2 17 12 22 22 17"></polyline></svg>';
        const html = ico + '<span class="esux-mq-btn-stack"><span class="esux-mq-btn-main">' + esc(mainTxt) + '</span>' +
            (subTxt ? '<span class="esux-mq-btn-sub">' + esc(subTxt) + '</span>' : '') + '</span>';
        if (btn.innerHTML !== html) btn.innerHTML = html;
        btn.classList.toggle('esux-mq-on', on);
        btn.classList.toggle('esux-mq-paused', paused);
        btn.classList.toggle('esux-mq-running', on && (state.running || queuedCount() > 0));
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.title = isRu ? 'Шаг 1 · Подбор лучшей модели: прогоняет один промпт по списку моделей, чтобы выбрать лучшую.' : 'Step 1 · Pick the best model: runs the same prompt across a list of models to compare which renders best.';
    }

    function renderPopover() {
        const pop = state.pop;
        if (!pop || pop.hidden) return;
        pop.querySelector('.esux-mq-title').innerHTML = label('button');
        pop.querySelector('.esux-mq-close').title = plain('close');
        const act = pop.querySelector('.esux-mq-active');
        if (act.checked !== state.active) act.checked = state.active;
        pop.querySelector('.esux-mq-active-lbl').innerHTML = label('active');
        const mrf = pop.querySelector('.esux-mq-refiner');
        if (mrf) mrf.checked = wantsRefinerSync();
        const mrfl = pop.querySelector('.esux-mq-refiner-lbl');
        if (mrfl) mrfl.textContent = lang() === 'ru' ? 'Тот же в Refiner' : 'Same in Refiner';
        const autoTpl = pop.querySelector('.esux-mq-auto-tpl');
        if (autoTpl) {
            const sc = window.SwarmEnhancedUXSamplerChain;
            const tpls = sc && typeof sc.getTemplates === 'function' ? sc.getTemplates() : [];
            const isRu = lang() === 'ru';
            const curTpl = state.autoTplId || '';
            let th = '<option value="">' + esc(plain('autoTplNone')) + '</option>';
            th += '<option value="' + AUTO_TPL_CURRENT + '" title="' + esc(plain('autoTplCurrentTip')) + '">' + esc(plain('autoTplCurrent')) + '</option>';
            th += '<option value="' + AUTO_TPL_KEEP + '" title="' + esc(plain('autoTplKeepTip')) + '">' + esc(plain('autoTplKeep')) + '</option>';
            for (const t of tpls) {
                const nm = (!isRu && t.nameen) ? t.nameen : t.name;
                th += '<option value="' + esc(t.id) + '"' + (t.id === curTpl ? ' selected' : '') + '>' + esc(nm) + ' (' + (t.pairs ? t.pairs.length : 0) + ')</option>';
            }
            autoTpl.innerHTML = th;
            const builtinSel = curTpl === AUTO_TPL_CURRENT || curTpl === AUTO_TPL_KEEP;
            autoTpl.value = (builtinSel || tpls.some(t => t.id === curTpl)) ? curTpl : '';
            autoTpl.title = plain('autoTplTip');
        }
        const autoBtn = pop.querySelector('.esux-mq-auto');
        if (autoBtn) { autoBtn.textContent = plain('autoPairs'); autoBtn.title = plain('autoPairsTip'); }
        const noticeEl = pop.querySelector('.esux-mq-notice');
        if (noticeEl) {
            const msg = state.notice || '';
            noticeEl.textContent = msg;
            noticeEl.hidden = !msg;
            noticeEl.classList.toggle('esux-mq-notice-ok', !!msg && state.noticeKind !== 'warn');
            noticeEl.classList.toggle('esux-mq-notice-warn', !!msg && state.noticeKind === 'warn');
        }
        pop.querySelector('.esux-mq-active-row').title = plain('activeHint');
        pop.querySelector('.esux-mq-hint').textContent = (state.active && state.paused) ? plain('pausedHint') : (state.active ? plain('activeHint') : plain('offHint'));
        pop.querySelector('.esux-mq-add-lbl').textContent = plain('add');
        pop.querySelector('.esux-mq-add').title = plain('add');
        if (state.pickerOpen) renderPickerList();

        const n = state.items.length, d = doneCount();
        const startBtn = pop.querySelector('.esux-mq-start');
        const resume = n > 0 && ((d > 0 && d < n) || (state.paused && d < n));
        startBtn.textContent = plain(resume ? 'playResume' : 'playStart');
        startBtn.title = plain('playHint');
        startBtn.disabled = state.running || !n;
        const pauseBtn = pop.querySelector('.esux-mq-pause');
        pauseBtn.textContent = plain('pause');
        pauseBtn.title = plain('pauseHint');
        pauseBtn.disabled = !!state.paused || !(state.running || queuedCount() > 0 || (state.active && d > 0 && d < n));
        const stopBtn = pop.querySelector('.esux-mq-stop');
        stopBtn.textContent = plain('stopBtn');
        stopBtn.title = plain('stopHint');
        stopBtn.disabled = false;
        pop.querySelector('.esux-mq-tpl-lbl').innerHTML = label('templates');
        pop.querySelector('.esux-mq-tpl-save').innerHTML = label('saveTpl');
        pop.querySelector('.esux-mq-tpl-del').innerHTML = label('delTpl');

        renderList();

        const st = pop.querySelector('.esux-mq-status');
        let s = '';
        const q = queuedCount();
        if (state.paused) s = plain('pausedStatus') + ' · ' + d + '/' + n;
        else if (state.running) s = plain('running') + ' ' + (state.currentIdx + 1) + '/' + n;
        else if (state.lastStatus === 'error') s = plain('genFailed');
        else if (state.lastStatus === 'allmissing') s = plain('allMissing');
        else if (n && d === n) s = plain('finished', { n: d, m: n });
        else if (q) s = plain('queuedStatus', { n: q }) + ' · ' + d + '/' + n;
        else if (state.lastStatus === 'stopped') s = plain('stopped') + ' · ' + d + '/' + n;
        st.textContent = s;
        positionPopover();
    }

    function renderAll() { renderButton(); renderPopover(); }

    // Prompt change after a finished/stopped run clears marks so the next run starts from #1.
    function hookPromptChange() {
        const p = document.getElementById('alt_prompt_textbox');
        if (!p || p.dataset.esuxMqHook) return;
        p.dataset.esuxMqHook = '1';
        let last = p.value;
        p.addEventListener('input', () => {
            if (state.running || queuedCount() > 0) { last = p.value; return; }
            if (p.value !== last && doneCount() > 0) resetMarks();
            last = p.value;
        });
    }

    function boot() {
        loadList();
        let tries = 0;
        const iv = setInterval(() => {
            tries++;
            if (mountButton()) {
                clearInterval(iv);
                renderButton();
                hookPromptChange();
            } else if (tries === 240) {
                // Keep watching cheaply in case the prompt row appears very late.
                clearInterval(iv);
                const mo = new MutationObserver(() => {
                    if (mountButton()) { mo.disconnect(); renderButton(); hookPromptChange(); }
                });
                mo.observe(document.body, { childList: true, subtree: true });
            }
        }, 250);
        hookHandler();
        // Prompt Studio may mount its own button later; keep ours cleanly right after Prompt Studio.
        setInterval(() => { if (state.btn) mountButton(); }, 3000);
        if (UX && UX.onConfigChange) UX.onConfigChange(() => { renderAll(); if (state.open) renderTemplates(); });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();

    window.addEventListener('esux-samplerchain-templates', () => { if (state.open) renderAll(); });

    window.SwarmEnhancedUXModelQueue = {
        state, startRun, pauseRun, stopRun, resetMarks, openPopover, closePopover, listModels,
        setActive(v) { state.active = !!v; if (state.active) deactivateSamplerChain(); renderAll(); },
        isActive() { return !!state.active; },
        /** v2.5.4: Sampler Chain became active — switch this scenario off, keep the list and its ✓ marks. */
        deactivateForMutual() {
            if (state.running) { state.stopRequested = true; state.runToken++; state.running = false; }
            state.active = false;
            state.paused = false;
            state.currentIdx = -1;
            renderAll();
        }
    };
})();

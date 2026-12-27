/**
 * Module 11 (v2.5.5-preview): Sampler Chain — run one prompt on the current model through a list of
 * Sampler + Scheduler pairs (one native generation per pair).
 * - Compact button right after "Model Chain" in the Generate bar, same dark graphite look and player controls.
 * - OFF by default. While inactive (or paused) Generate behaves 100% like classic SwarmUI.
 * - Active: Generate (or ▶) queues every pending pair via native mainGenHandler.doGenerate({ sampler, scheduler }).
 *   Model, steps, CFG, prompt and LoRAs are never touched.
 * - Real completion tracking: ○ -> ⏳ when queued, ⏳ -> ✓ only when that batch's final image arrives.
 * - ⏸ Pause: interrupt SwarmUI queue, keep ✓, Generate returns to manual mode until ▶.
 * - ■ Stop: interrupt SwarmUI queue, switch scenario off, clear all marks.
 * - Editable templates (6 community starter groups, v2.5.5) in localStorage; upgrades merge newly added starters by id.
 * - Clicking a pair label applies that sampler + scheduler to the live controls for one manual generation.
 * - Mutually exclusive with Model Chain (activating one switches the other off, lists are kept).
 */
(function () {
    'use strict';
    if (window.__esuxSamplerChainLoaded) return;
    window.__esuxSamplerChainLoaded = true;
    const UX = window.SwarmEnhancedUX || null;

    const KEY_TEMPLATES = 'esux_samplerchain_templates_v1';
    const KEY_LIST = 'esux_samplerchain_list_v1';
    const KEY_SELECTED = 'esux_samplerchain_selected_v1';

    const STARTERS = [
        { id: 'krea2_flow_top', name: 'KREA 2 / Flow (топ)', nameen: 'KREA 2 / Flow (top)', pairs: [
            ['euler', 'beta'], ['heunpp2', 'simple'], ['exp_heun_2_x0', 'sgm_uniform'],
            ['exp_heun_2_x0', 'beta'], ['dpmpp_sde_gpu', 'simple'], ['heun', 'simple'],
            ['dpm_2_ancestral', 'sgm_uniform'], ['dpmpp_2s_ancestral', 'sgm_uniform']] },
        { id: 'flux_qwen_zimage', name: 'Flux / Qwen / Z-Image', nameen: 'Flux / Qwen / Z-Image', pairs: [
            ['euler', 'simple'], ['euler', 'beta'], ['er_sde', 'beta'], ['er_sde', 'simple'],
            ['deis', 'simple'], ['dpmpp_2m', 'sgm_uniform'], ['uni_pc', 'simple']] },
        { id: 'realism_classic', name: 'Фотореализм / Портреты', nameen: 'Photorealism / Portraits', pairs: [
            ['dpmpp_2m_sde', 'karras'], ['dpmpp_2m', 'karras'], ['dpmpp_2m_cfg_pp', 'beta'], ['dpmpp_3m_sde', 'exponential'],
            ['heunpp2', 'karras'], ['er_sde', 'exponential'], ['uni_pc', 'kl_optimal']] },
        { id: 'unusual_art', name: 'Необычные / Арт', nameen: 'Unusual / Artistic', pairs: [
            ['res_multistep', 'karras'], ['res_multistep', 'beta'], ['res_multistep_ancestral', 'normal'], ['euler_ancestral', 'exponential'],
            ['gradient_estimation_cfg_pp', 'beta'], ['dpmpp_3m_sde', 'linear_quadratic'], ['ipndm', 'ddim_uniform']] },
        { id: 'turbo_fast', name: 'Turbo / Быстрые', nameen: 'Turbo / Fast', pairs: [
            ['euler', 'simple'], ['euler', 'sgm_uniform'], ['lcm', 'sgm_uniform'], ['dpmpp_sde_gpu', 'sgm_uniform'],
            ['er_sde', 'simple'], ['heun', 'simple']] },
        { id: 'anime_illustration', name: 'Аниме / Иллюстрация', nameen: 'Anime / Illustration', pairs: [
            ['euler_ancestral', 'normal'], ['euler_ancestral', 'karras'], ['dpmpp_2m_sde', 'karras'], ['dpmpp_2s_ancestral', 'karras'],
            ['dpmpp_2m', 'karras'], ['heunpp2', 'karras']] }
    ];
    // Built-in starter ids that shipped in v2.5.4 (used to tell "new in this version" from "deleted by the user" on upgrade).
    const LEGACY_STARTER_IDS = ['krea2_flow_top', 'unusual_art', 'realism_classic'];
    const KEY_STARTERS_SEEN = 'esux_samplerchain_starters_seen_v1';
    const starterTemplates = () => STARTERS.map(s => ({ id: s.id, name: s.name, nameen: s.nameen, builtin: true, pairs: s.pairs.map(p => ({ sampler: p[0], scheduler: p[1] })) }));

    const FALLBACK_SAMPLERS = ['euler', 'euler_cfg_pp', 'euler_ancestral', 'euler_ancestral_cfg_pp', 'heun', 'heunpp2', 'exp_heun_2_x0', 'exp_heun_2_x0_sde',
        'dpm_2', 'dpm_2_ancestral', 'lms', 'dpm_fast', 'dpm_adaptive', 'dpmpp_2s_ancestral', 'dpmpp_2s_ancestral_cfg_pp', 'dpmpp_sde', 'dpmpp_sde_gpu',
        'dpmpp_2m', 'dpmpp_2m_cfg_pp', 'dpmpp_2m_sde', 'dpmpp_2m_sde_gpu', 'dpmpp_2m_sde_heun', 'dpmpp_2m_sde_heun_gpu', 'dpmpp_3m_sde', 'dpmpp_3m_sde_gpu',
        'ddpm', 'lcm', 'ipndm', 'ipndm_v', 'deis', 'res_multistep', 'res_multistep_cfg_pp', 'res_multistep_ancestral', 'res_multistep_ancestral_cfg_pp',
        'gradient_estimation', 'gradient_estimation_cfg_pp', 'er_sde', 'seeds_2', 'seeds_3', 'sa_solver', 'sa_solver_pece', 'ddim', 'uni_pc', 'uni_pc_bh2'];
    const FALLBACK_SCHEDULERS = ['normal', 'karras', 'exponential', 'sgm_uniform', 'simple', 'ddim_uniform', 'beta', 'linear_quadratic', 'kl_optimal', 'bong_tangent'];

    const TXT = {
        button: { en: 'Sampler Chain', ru: 'Цепочка сэмплеров' },
        title: { en: 'Sampler Chain — run one prompt through several Sampler + Scheduler pairs', ru: 'Цепочка сэмплеров — прогон одного промпта через несколько связок Sampler + Scheduler' },
        active: { en: 'Scenario active', ru: 'Активен сценарий' },
        activeHint: { en: 'When active, Generate automatically runs 1 generation per pair (N pairs = N generations), changing only Sampler and Scheduler.', ru: 'Когда включено, Generate автоматически запускает по 1 генерации на каждую связку (N связок = N генераций), меняя только Sampler и Scheduler.' },
        offHint: { en: 'Scenario is off: Generate works as usual.', ru: 'Сценарий выключен: Generate работает как обычно.' },
        pausedHint: { en: 'Paused: Generate works as usual. Press ▶ to continue the chain.', ru: 'Пауза: Generate работает как обычно. Нажмите ▶, чтобы продолжить цепочку.' },
        templates: { en: 'Template', ru: 'Шаблон' },
        noTemplate: { en: '— custom list —', ru: '— свой список —' },
        saveTpl: { en: 'Save', ru: 'Сохранить' },
        delTpl: { en: 'Delete', ru: 'Удалить' },
        resetTpl: { en: 'Reset', ru: 'Сброс' },
        tplName: { en: 'Template name:', ru: 'Название шаблона:' },
        savedTpl: { en: 'Template saved: {n}', ru: 'Шаблон сохранён: {n}' },
        resetDone: { en: 'Starter templates restored.', ru: 'Стартовые шаблоны восстановлены.' },
        resetConfirm: { en: 'Restore the 6 starter templates to defaults? Your own templates are kept.', ru: 'Восстановить 6 стартовых шаблонов по умолчанию? Ваши собственные шаблоны сохранятся.' },
        delConfirm: { en: 'Delete template "{n}"? Your current pair list will stay intact.', ru: 'Удалить шаблон «{n}»? Текущий список связок в окне останется.' },
        pickFromTpl: { en: 'From templates', ru: 'Из шаблонов' },
        pickAddSelected: { en: 'Add selected ({n})', ru: 'Добавить выбранные ({n})' },
        pickClose: { en: 'Close', ru: 'Закрыть' },
        pickAdded: { en: 'Added pairs: {n}', ru: 'Добавлено связок: {n}' },
        addPair: { en: 'Add pair', ru: 'Добавить связку' },
        addCurrent: { en: 'Current pair', ru: 'Текущая связка' },
        addFromTpl: { en: 'From templates', ru: 'Из шаблонов' },
        curExists: { en: 'Current pair is already in the list', ru: 'Текущая связка уже есть в списке' },
        sampler: { en: 'Sampler', ru: 'Сэмплер' },
        scheduler: { en: 'Scheduler', ru: 'Шедулер' },
        empty: { en: 'List is empty. Pick a template or press “+ Add pair”.', ru: 'Список пуст. Выберите шаблон или нажмите «+ Добавить связку».' },
        up: { en: 'Move up', ru: 'Выше' },
        down: { en: 'Move down', ru: 'Ниже' },
        remove: { en: 'Remove', ru: 'Убрать' },
        done: { en: 'Done', ru: 'Готово' },
        running: { en: 'Queueing', ru: 'Ставится в очередь' },
        pending: { en: 'Pending', ru: 'Ожидает' },
        queued: { en: 'Queued in SwarmUI', ru: 'В очереди SwarmUI' },
        toggleMark: { en: 'Mark as done / reset', ru: 'Отметить выполненной / сбросить' },
        applyHint: { en: 'Click to apply pair for a single manual generation', ru: 'Клик — применить пару для одной ручной генерации' },
        applied: { en: 'Applied: {p}', ru: 'Применено: {p}' },
        applyMissing: { en: 'Not available in SwarmUI: {v}', ru: 'Нет в SwarmUI: {v}' },
        missingWarn: { en: 'Not in the current SwarmUI list: {v}', ru: 'Нет в текущем списке SwarmUI: {v}' },
        skipped: { en: 'Skipped unavailable pairs: {n}', ru: 'Пропущены недоступные связки: {n}' },
        finished: { en: 'Finished {n}/{m}', ru: 'Завершено {n}/{m}' },
        stopped: { en: 'Stopped', ru: 'Остановлено' },
        noPairs: { en: 'Add at least one Sampler + Scheduler pair.', ru: 'Добавьте хотя бы одну связку Sampler + Scheduler.' },
        genFailed: { en: 'Generation failed — chain stopped.', ru: 'Генерация не удалась — цепочка остановлена.' },
        close: { en: 'Close', ru: 'Закрыть' },
        playStart: { en: '▶ Play', ru: '▶ Старт' },
        playResume: { en: '▶ Resume', ru: '▶ Продолжить' },
        pause: { en: '⏸ Pause', ru: '⏸ Пауза' },
        stopBtn: { en: '■ Stop', ru: '■ Стоп' },
        playHint: { en: 'Start the chain, or continue from the first pair without ✓', ru: 'Запустить цепочку или продолжить с первой связки без ✓' },
        pauseHint: { en: 'Pause: stop the SwarmUI queue, keep finished ✓, Generate works manually until ▶', ru: 'Пауза: остановить очередь SwarmUI, сохранить готовые ✓; Generate работает вручную до нажатия ▶' },
        stopHint: { en: 'Stop: cancel the SwarmUI queue, switch the scenario off and clear all marks', ru: 'Стоп: отменить очередь SwarmUI, выключить сценарий и сбросить все отметки' },
        pausedToast: { en: 'Sampler Chain paused — Generate is back to manual mode.', ru: 'Цепочка сэмплеров на паузе — Generate работает в обычном режиме.' },
        stoppedToast: { en: 'Run stopped, Sampler Chain disabled.', ru: 'Прогон остановлен, цепочка сэмплеров выключена.' },
        pausedStatus: { en: 'Paused', ru: 'Пауза' },
        queuedStatus: { en: 'In SwarmUI queue: {n}', ru: 'В очереди SwarmUI: {n}' },
        refiner: { en: 'Same in Refiner', ru: 'Тот же в Refiner' },
        refinerHint: { en: 'Also apply the pair\'s Sampler + Scheduler to Refiner (on by default)', ru: 'Также применять Sampler + Scheduler связки к Refiner (включено по умолчанию)' },
        mutual: { en: 'Model Chain switched off (Sampler Chain is active).', ru: 'Цепочка моделей выключена (активна цепочка сэмплеров).' }
    };

    function lang() { return UX && UX.config && UX.config.lang === 'en' ? 'en' : 'ru'; }
    function esc(s) {
        if (UX && UX.escapeHtml) return UX.escapeHtml(s);
        return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
    function sub(s, vars) { if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll('{' + k + '}', String(v)); return s; }
    function plain(key, vars) { const p = TXT[key]; return sub(lang() === 'ru' ? p.ru : p.en, vars); }
    function label(key, vars) { return esc(plain(key, vars)); }
    function lsGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } }
    function toast(msg, err) { if (UX && UX.toast) UX.toast(msg, err); else console.log('[EnhancedUX sampler chain]', msg); }
    const sleep = ms => new Promise(r => setTimeout(r, ms));

    // ------------------------------------------------------------------ state
    // items: [{ sampler, scheduler, done, queued, batchId }]
    const state = {
        active: false, paused: false, items: [], selected: '',
        running: false,
        lastAdded: null, stopRequested: false, currentIdx: -1, lastStatus: '',
        open: false, btn: null, pop: null, runToken: 0
    };

    const cleanPair = x => x && typeof x.sampler === 'string' && typeof x.scheduler === 'string' && x.sampler && x.scheduler;
    const freshItem = (s, c) => ({ sampler: s, scheduler: c, done: false, queued: false, batchId: null });

    function loadTemplates() {
        try {
            const raw = lsGet(KEY_TEMPLATES);
            if (raw === null) { const t = starterTemplates(); saveTemplates(t); return t; }
            const t = JSON.parse(raw);
            if (!Array.isArray(t)) return starterTemplates();
            const list = t.filter(x => x && x.id && x.name && Array.isArray(x.pairs)).map(x => ({ id: String(x.id), name: String(x.name), nameen: x.nameen || '', builtin: !!x.builtin, pairs: x.pairs.filter(cleanPair).map(p => ({ sampler: p.sampler, scheduler: p.scheduler })) }));
            return mergeNewStarters(list);
        } catch { return starterTemplates(); }
    }
    function saveTemplates(t) { lsSet(KEY_TEMPLATES, JSON.stringify(t)); markStartersSeen(); }
    function markStartersSeen() { lsSet(KEY_STARTERS_SEEN, JSON.stringify(STARTERS.map(s => s.id))); }
    /**
     * Upgrade merge: append built-in starters that are new in this version (by id) and not present yet.
     * Existing stored templates (built-in edited by the user or user-created) are never modified.
     * Starters the user deleted on purpose are not re-added (tracked via KEY_STARTERS_SEEN).
     */
    function mergeNewStarters(list) {
        let seen;
        try { seen = JSON.parse(lsGet(KEY_STARTERS_SEEN) || 'null'); } catch { seen = null; }
        if (!Array.isArray(seen)) seen = LEGACY_STARTER_IDS.slice();
        const have = new Set(list.map(x => x.id));
        let changed = false;
        for (const st of starterTemplates()) {
            if (seen.includes(st.id) || have.has(st.id)) continue;
            list.push(st);
            have.add(st.id);
            changed = true;
        }
        const seenNow = JSON.stringify(STARTERS.map(s => s.id));
        if (changed || lsGet(KEY_STARTERS_SEEN) !== seenNow) {
            if (changed) lsSet(KEY_TEMPLATES, JSON.stringify(list));
            lsSet(KEY_STARTERS_SEEN, seenNow);
        }
        return list;
    }
    function tplName(t) { return lang() === 'en' && t.nameen ? t.nameen : t.name; }

    function loadList() {
        try {
            const raw = JSON.parse(lsGet(KEY_LIST) || '[]');
            if (Array.isArray(raw)) state.items = raw.filter(cleanPair).map(x => freshItem(x.sampler, x.scheduler));
        } catch { state.items = []; }
        state.selected = lsGet(KEY_SELECTED) || '';
        if (state.selected && !loadTemplates().some(t => t.id === state.selected)) state.selected = '';
    }
    function saveList() {
        lsSet(KEY_LIST, JSON.stringify(state.items.map(x => ({ sampler: x.sampler, scheduler: x.scheduler }))));
        lsSet(KEY_SELECTED, state.selected || '');
    }

    function doneCount() { return state.items.filter(x => x.done).length; }
    function firstPending() { return state.items.findIndex(x => !x.done); }
    function firstToQueue() { return state.items.findIndex(x => !x.done && !x.queued); }
    function queuedCount() { return state.items.filter(x => x.queued && !x.done).length; }
    function chainEngaged() { return state.active && !state.paused && state.items.length > 0; }
    function isActive() { return !!state.active; }

    // ------------------------------------------------------------------ live sampler / scheduler options
    function optionValues(id) {
        const sel = document.getElementById(id);
        if (!sel || !sel.options) return [];
        return Array.from(sel.options).map(o => o.value).filter(v => v !== '' && v !== null && v !== undefined);
    }
    function samplerOptions() { const o = optionValues('input_sampler'); return o.length ? o : FALLBACK_SAMPLERS.slice(); }
    function schedulerOptions() { const o = optionValues('input_scheduler'); return o.length ? o : FALLBACK_SCHEDULERS.slice(); }
    function missingParts(it) {
        const miss = [];
        const s = optionValues('input_sampler'), c = optionValues('input_scheduler');
        if (s.length && !s.includes(it.sampler)) miss.push(it.sampler);
        if (c.length && !c.includes(it.scheduler)) miss.push(it.scheduler);
        return miss;
    }

    function fire(e) {
        if (!e) return;
        if (UX && UX.fireNativeInputChange) { try { UX.fireNativeInputChange(e); return; } catch { /* ignore */ } }
        e.dispatchEvent(new Event('input', { bubbles: true }));
        e.dispatchEvent(new Event('change', { bubbles: true }));
        if (typeof window.triggerChangeFor === 'function') { try { window.triggerChangeFor(e); } catch { /* ignore */ } }
    }
    function enableToggle(id) {
        const t = document.getElementById(id + '_toggle');
        if (t && !t.checked) {
            t.checked = true;
            if (typeof window.doToggleEnable === 'function') { try { window.doToggleEnable(id); } catch { /* ignore */ } }
            t.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    const KEY_REFINER = 'esux_sampler_refiner_sync';
    /** Default ON: only an explicit '0' disables mirroring the pair into Refiner. */
    function wantsRefinerSync() {
        try { return localStorage.getItem(KEY_REFINER) !== '0'; } catch { return true; }
    }

    /** Click on a pair label: apply it to the live SwarmUI controls for one manual generation. */
    function applyPair(it) {
        const miss = missingParts(it);
        if (miss.length) { toast(plain('applyMissing', { v: miss.join(', ') }), true); return false; }
        let ok = true;
        const targets = [['input_sampler', it.sampler], ['input_scheduler', it.scheduler]];
        if (wantsRefinerSync()) targets.push(['input_refinersampler', it.sampler], ['input_refinerscheduler', it.scheduler]);
        for (const [id, val] of targets) {
            const e = document.getElementById(id);
            if (!e) { if (id === 'input_sampler' || id === 'input_scheduler') ok = false; continue; }
            enableToggle(id);
            if (e.value !== val) e.value = val;
            fire(e);
        }
        if (ok) toast(plain('applied', { p: it.sampler + ' + ' + it.scheduler }), false);
        return ok;
    }

    // ------------------------------------------------------------------ mutual coordination
    function deactivateOther() {
        try {
            const mq = window.SwarmEnhancedUXModelQueue;
            if (mq && typeof mq.deactivateForMutual === 'function' && mq.state && mq.state.active) mq.deactivateForMutual();
        } catch (e) { console.warn('[EnhancedUX sampler chain]', e); }
    }
    function closeOther() {
        try {
            const mq = window.SwarmEnhancedUXModelQueue;
            if (mq && typeof mq.closePopover === 'function') mq.closePopover();
        } catch { /* ignore */ }
    }
    function activate() {
        state.active = true;
        state.paused = false;
        deactivateOther();
    }
    function deactivateForMutual() {
        if (state.running) { state.stopRequested = true; state.runToken++; state.running = false; }
        state.active = false;
        state.paused = false;
        state.currentIdx = -1;
        renderAll();
    }

    // ------------------------------------------------------------------ generation hooks (chained, never clobbering Model Chain)
    function getGenHandler() {
        try { if (typeof mainGenHandler !== 'undefined' && mainGenHandler) return mainGenHandler; } catch { /* ignore */ }
        return window.mainGenHandler || null;
    }
    const gen = { handler: null };

    function hookHandler(tries = 0) {
        const h = getGenHandler();
        if (!h || typeof h.doGenerate !== 'function') { if (tries < 160) setTimeout(() => hookHandler(tries + 1), 250); return; }
        if (h.__esuxSamplerChainHooked) return;
        h.__esuxSamplerChainHooked = true;
        gen.handler = h;

        const origInternal = h.internalHandleData;
        if (typeof origInternal === 'function') {
            h.internalHandleData = function (data, images, discardable, timeLastGenHit, actualInput, socketId, socket, isPreview, batch_id) {
                const res = origInternal.apply(this, arguments);
                try {
                    if (!isPreview && data) {
                        if (data.image) onBatchImage(batch_id);
                        if (data.socket_intention === 'close') onBatchClosed(batch_id);
                    }
                } catch (e) { console.warn('[EnhancedUX sampler chain]', e); }
                return res;
            };
        }
        if (typeof h.getBatchId === 'function') {
            const origGetBatchId = h.getBatchId;
            h.getBatchId = function () {
                const id = origGetBatchId.apply(this, arguments);
                try { claimBatchId(id); } catch (e) { console.warn('[EnhancedUX sampler chain]', e); }
                return id;
            };
        }
        if (typeof h.doGenerateButton === 'function') {
            const prevButton = h.doGenerateButton;
            h.doGenerateButton = function (e) {
                if (chainEngaged() && !(e && e.altKey)) {
                    if (state.running) return;
                    startRun();
                    return;
                }
                return prevButton.apply(this, arguments);
            };
        }
    }

    // ------------------------------------------------------------------ real completion tracking
    const awaitingBatch = [];
    const batchItems = new Map();

    function claimBatchId(id) {
        while (awaitingBatch.length) {
            const it = awaitingBatch.shift();
            if (!state.items.includes(it) || it.done) continue;
            it.batchId = id;
            batchItems.set(id, it);
            return;
        }
    }
    function onBatchImage(batch_id) {
        const it = batchItems.get(batch_id);
        if (!it) return;
        batchItems.delete(batch_id);
        if (!state.items.includes(it)) return;
        it.queued = false;
        it.done = true;
        if (state.items.length && firstPending() === -1 && !state.running) state.lastStatus = 'finished';
        renderAll();
    }
    function onBatchClosed(batch_id) {
        const it = batchItems.get(batch_id);
        if (!it) return;
        batchItems.delete(batch_id);
        if (it.queued && !it.done) { it.queued = false; renderAll(); }
    }
    function forgetBatches() { awaitingBatch.length = 0; batchItems.clear(); }

    async function waitSocketOpen(h, maxMs) {
        const t0 = Date.now();
        while (Date.now() - t0 < maxMs) {
            const sock = h && h.sockets ? h.sockets.normal : null;
            if (sock && sock.readyState === 1) return true;
            await sleep(30);
        }
        return false;
    }

    // ------------------------------------------------------------------ run engine
    async function startRun() {
        if (state.running) return;
        if (!state.items.length) { toast(plain('noPairs'), true); openPopover(); return; }
        const h = gen.handler || getGenHandler();
        if (!h || typeof h.doGenerate !== 'function') { toast(plain('genFailed'), true); return; }
        activate();
        if (firstPending() === -1) { for (const it of state.items) { it.done = false; it.queued = false; it.batchId = null; } forgetBatches(); }
        if (firstToQueue() === -1) { renderAll(); return; }
        state.running = true;
        state.stopRequested = false;
        state.lastStatus = '';
        const token = ++state.runToken;
        renderAll();
        let skipped = 0;
        try {
            let queued = 0;
            while (!state.stopRequested && token === state.runToken) {
                const idx = firstToQueue();
                if (idx === -1) break;
                const item = state.items[idx];
                state.currentIdx = idx;
                // Unavailable pairs (⚠ in the list) are still sent: SwarmUI falls back to its defaults if unknown.
                if (missingParts(item).length) skipped++;
                const before = h.batchesEver || 0;
                item.queued = true;
                item.batchId = null;
                awaitingBatch.push(item);
                try {
                    const ov = { sampler: item.sampler, scheduler: item.scheduler };
                    if (wantsRefinerSync()) { ov.refinersampler = item.sampler; ov.refinerscheduler = item.scheduler; }
                    h.doGenerate(ov);
                } catch (e) {
                    console.warn('[EnhancedUX sampler chain] doGenerate failed', item.sampler, item.scheduler, e);
                    const k = awaitingBatch.indexOf(item); if (k !== -1) awaitingBatch.splice(k, 1);
                    item.queued = false;
                    toast(plain('genFailed'), true);
                    state.lastStatus = 'error';
                    break;
                }
                if (awaitingBatch.includes(item) && (h.batchesEver || 0) > before) {
                    awaitingBatch.splice(awaitingBatch.indexOf(item), 1);
                    item.batchId = h.batchesEver;
                    batchItems.set(h.batchesEver, item);
                }
                queued++;
                renderAll();
                if (queued === 1) await waitSocketOpen(h, 2500);
                await sleep(120);
            }
            if (skipped) toast(plain('missingWarn', { v: String(skipped) + ' ⚠' }), true);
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

    function pauseRun() {
        state.stopRequested = true;
        state.runToken++;
        interruptSwarm();
        state.running = false;
        state.paused = true;
        state.currentIdx = -1;
        state.lastStatus = 'paused';
        for (const it of state.items) if (!it.done) { it.queued = false; it.batchId = null; }
        awaitingBatch.length = 0;
        renderAll();
        toast(plain('pausedToast'), false);
    }

    function stopRun(interruptCurrent) {
        state.stopRequested = true;
        state.runToken++;
        state.running = false;
        state.active = false;
        state.paused = false;
        state.currentIdx = -1;
        state.lastStatus = 'stopped';
        for (const it of state.items) { it.done = false; it.queued = false; it.batchId = null; it.skipped = false; }
        forgetBatches();
        if (interruptCurrent) interruptSwarm();
        renderAll();
        toast(plain('stoppedToast'), false);
    }

    function resetMarks() {
        for (const it of state.items) { it.done = false; it.queued = false; it.batchId = null; it.skipped = false; }
        forgetBatches();
        state.lastStatus = '';
        renderAll();
    }

    // ------------------------------------------------------------------ UI
    function mountButton() {
        const genBtn = document.getElementById('alt_generate_button');
        const wrapper = document.querySelector('.alt-prompt-buttons-wrapper') || (genBtn ? genBtn.parentElement : null);
        if (!wrapper) return false;
        let btn = document.getElementById('esux-sc-button');
        if (!btn) {
            btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'esux-sc-button';
            btn.className = 'basic-button esux-mq-button esux-sc-button';
            btn.setAttribute('aria-haspopup', 'dialog');
            btn.addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                togglePopover();
            });
        }
        const mq = document.getElementById('esux-mq-button');
        if (mq && mq.parentElement === wrapper) {
            if (btn.parentElement !== wrapper || mq.nextElementSibling !== btn) mq.after(btn);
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
        pop.id = 'esux-sc-popover';
        pop.className = 'esux-mq-popover esux-sc-popover';
        pop.setAttribute('role', 'dialog');
        pop.hidden = true;
        pop.innerHTML =
            '<div class="esux-mq-head">' +
                '<span class="esux-mq-title esux-sc-title"></span>' +
                '<button type="button" class="esux-mq-close esux-sc-close" aria-label="close">&times;</button>' +
            '</div>' +
            '<div class="esux-sc-active-line">' +
                '<label class="esux-mq-active-row"><input type="checkbox" class="esux-mq-active esux-sc-active"><span class="esux-mq-active-lbl esux-sc-active-lbl"></span></label>' +
                '<label class="esux-mq-active-row esux-sc-refiner-row"><input type="checkbox" class="esux-sc-refiner"><span class="esux-sc-refiner-lbl"></span></label>' +
            '</div>' +
            '<div class="esux-mq-hint esux-sc-hint"></div>' +
            '<div class="esux-mq-templates esux-sc-templates">' +
                '<span class="esux-mq-tpl-lbl esux-sc-tpl-lbl"></span>' +
                '<select class="esux-mq-tpl-select esux-sc-tpl-select"></select>' +
                '<button type="button" class="basic-button esux-sc-tpl-save"></button>' +
                '<button type="button" class="basic-button esux-sc-tpl-del"></button>' +
                '<button type="button" class="basic-button esux-sc-tpl-reset"></button>' +
            '</div>' +
            '<div class="esux-sc-addbar">' +
                '<button type="button" class="basic-button esux-sc-add-cur"></button>' +
                '<button type="button" class="basic-button esux-sc-add-tpl"></button>' +
            '</div>' +
            '<div class="esux-mq-list esux-sc-list"></div>' +
            '<div class="esux-mq-actions esux-sc-actions">' +
                '<button type="button" class="basic-button esux-mq-play esux-sc-play"></button>' +
                '<button type="button" class="basic-button esux-mq-pause esux-sc-pause"></button>' +
                '<button type="button" class="basic-button esux-mq-stop esux-sc-stop"></button>' +
            '</div>' +
            '<div class="esux-mq-status esux-sc-status"></div>';
        document.body.appendChild(pop);
        state.pop = pop;

        pop.addEventListener('click', e => e.stopPropagation());
        pop.querySelector('.esux-sc-close').addEventListener('click', closePopover);
        pop.querySelector('.esux-sc-active').addEventListener('change', e => {
            if (e.target.checked) {
                activate();
            } else {
                state.active = false;
                state.paused = false;
                if (state.running) { state.stopRequested = true; state.runToken++; }
            }
            renderAll();
        });
        pop.querySelector('.esux-sc-refiner').addEventListener('change', e => { lsSet(KEY_REFINER, e.target.checked ? '1' : '0'); });
        pop.querySelector('.esux-sc-play').addEventListener('click', () => { startRun(); });
        pop.querySelector('.esux-sc-pause').addEventListener('click', () => pauseRun());
        pop.querySelector('.esux-sc-stop').addEventListener('click', () => stopRun(true));

        pop.querySelector('.esux-sc-tpl-select').addEventListener('change', e => {
            const id = e.target.value;
            state.selected = id;
            state.lastAdded = null;
            if (id) {
                const t = loadTemplates().find(x => x.id === id);
                if (t) {
                    state.items = t.pairs.map(p => freshItem(p.sampler, p.scheduler));
                    forgetBatches();
                    state.lastStatus = '';
                    if (state.items.length) activate();
                }
            } else {
                state.items = [];
                forgetBatches();
                state.lastStatus = '';
            }
            saveList();
            renderAll();
            renderTemplates();
        });
        pop.querySelector('.esux-sc-tpl-save').addEventListener('click', () => {
            if (!state.items.length) { toast(plain('noPairs'), true); return; }
            const tpls = loadTemplates();
            const cur = tpls.find(x => x.id === state.selected);
            const name = (window.prompt(plain('tplName'), cur ? cur.name : '') || '').trim();
            if (!name) return;
            const pairs = state.items.map(x => ({ sampler: x.sampler, scheduler: x.scheduler }));
            let target = tpls.find(x => x.name === name) || (cur && cur.name === name ? cur : null);
            if (target) { target.name = name; target.pairs = pairs; }
            else { target = { id: 'user_' + Date.now().toString(36), name, builtin: false, pairs }; tpls.push(target); }
            saveTemplates(tpls);
            state.selected = target.id;
            saveList();
            renderTemplates();
            notifyTemplatesChanged();
            toast(plain('savedTpl', { n: name }), false);
        });
        pop.querySelector('.esux-sc-tpl-del').addEventListener('click', () => {
            if (!state.selected) return;
            const tpls = loadTemplates();
            const cur = tpls.find(x => x.id === state.selected);
            const curName = cur ? tplName(cur) : state.selected;
            if (!window.confirm(plain('delConfirm', { n: curName }))) return;
            saveTemplates(tpls.filter(x => x.id !== state.selected));
            state.selected = '';
            saveList();
            renderTemplates();
            notifyTemplatesChanged();
        });
        pop.querySelector('.esux-sc-tpl-reset').addEventListener('click', () => {
            if (!window.confirm(plain('resetConfirm'))) return;
            const users = loadTemplates().filter(x => !x.builtin && !STARTERS.some(s => s.id === x.id));
            const t = starterTemplates().concat(users);
            saveTemplates(t);
            if (state.selected && STARTERS.some(s => s.id === state.selected)) {
                const st = t.find(x => x.id === state.selected);
                if (st) { state.items = st.pairs.map(p => freshItem(p.sampler, p.scheduler)); forgetBatches(); saveList(); }
            } else if (state.selected && !t.some(x => x.id === state.selected)) { state.selected = ''; saveList(); }
            renderAll();
            renderTemplates();
            notifyTemplatesChanged();
            toast(plain('resetDone'), false);
        });
        function insertTopAndHighlight(s, c) {
            const added = freshItem(s, c);
            state.items.unshift(added);
            state.lastAdded = added;
            saveList();
            renderAll();
            positionPopover();
            const list = pop.querySelector('.esux-sc-list');
            if (list) list.scrollTop = 0;
        }
        pop.querySelector('.esux-sc-add-cur').addEventListener('click', () => {
            const sOpts = samplerOptions();
            const cOpts = schedulerOptions();
            const curS = ((document.getElementById('input_sampler') || {}).value) || sOpts[0] || 'euler';
            const curC = ((document.getElementById('input_scheduler') || {}).value) || cOpts[0] || 'normal';
            const existing = state.items.find(x => x.sampler === curS && x.scheduler === curC);
            if (existing) {
                state.lastAdded = existing;
                renderAll();
                toast(plain('curExists'), false);
                return;
            }
            insertTopAndHighlight(curS, curC);
        });
        pop.querySelector('.esux-sc-add-tpl').addEventListener('click', () => {
            const sOpts = samplerOptions();
            const cOpts = schedulerOptions();
            const used = new Set(state.items.map(x => x.sampler + '::' + x.scheduler));
            const candidates = [];
            for (const t of loadTemplates()) {
                for (const p of (t.pairs || [])) {
                    if ((!sOpts.length || sOpts.includes(p.sampler)) && (!cOpts.length || cOpts.includes(p.scheduler))) {
                        candidates.push([p.sampler, p.scheduler]);
                    }
                }
            }
            for (const s of sOpts) {
                for (const c of cOpts) candidates.push([s, c]);
            }
            const next = candidates.find(([s, c]) => !used.has(s + '::' + c));
            const pickS = next ? next[0] : (sOpts[0] || 'euler');
            const pickC = next ? next[1] : (cOpts[0] || 'normal');
            insertTopAndHighlight(pickS, pickC);
        });
        document.addEventListener('click', e => {
            if (!state.open) return;
            const t = e.target;
            if (!(t instanceof Node)) return;
            if (!document.contains(t)) return; // node detached by in-popover re-render
            if (pop.contains(t) || (state.btn && state.btn.contains(t))) return;
            if (t instanceof Element && t.closest('[class*="eux-ss"], [class*="eux-select"], [class*="esux-select"], .select2-container')) return;
            closePopover();
        });
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && state.open) closePopover(); });
        window.addEventListener('resize', () => { if (state.open) positionPopover(true); syncButtonHeight(); });
        return pop;
    }

    function notifyTemplatesChanged() {
        try { window.dispatchEvent(new CustomEvent('esux-samplerchain-templates')); } catch { /* ignore */ }
    }

    function positionPopover(reanchor) {
        const pop = state.pop, btn = state.btn;
        if (!pop || !btn) return;
        const M = 12;
        const pw = pop.offsetWidth || 420;
        const ph = pop.offsetHeight || 320;
        const vw = window.innerWidth, vh = window.innerHeight;
        if (!reanchor && state.lockedTop != null && state.lockedLeft != null) {
            let left = Math.max(M, Math.min(state.lockedLeft, vw - pw - M));
            let top = state.lockedTop;
            if (top + ph > vh - M) top = Math.max(M, vh - ph - M);
            pop.style.left = Math.round(left) + 'px';
            pop.style.top = Math.round(top) + 'px';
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
    }

    function openPopover() {
        buildPopover();
        closeOther();
        state.open = true;
        state.pop.hidden = false;
        renderAll();
        renderTemplates();
        renderAddBar(true);
        positionPopover();
    }
    function closePopover() {
        state.lastAdded = null;
        state.lockedTop = null;
        state.lockedLeft = null;
        state.open = false;
        if (state.pop) state.pop.hidden = true;
    }
    function togglePopover() { if (state.open) closePopover(); else openPopover(); }

    function fillSelect(sel, values, keep) {
        const prev = keep !== undefined ? keep : sel.value;
        const sig = values.join('\u0001');
        if (sel.dataset.sig === sig && sel.options.length) { if (prev) sel.value = prev; return; }
        sel.dataset.sig = sig;
        sel.innerHTML = '';
        for (const v of values) { const o = document.createElement('option'); o.value = v; o.textContent = v; sel.appendChild(o); }
        if (prev && values.includes(prev)) sel.value = prev;
    }

    function renderAddBar() {
        const pop = state.pop;
        if (!pop) return;
        const curBtn = pop.querySelector('.esux-sc-add-cur');
        if (curBtn) {
            curBtn.textContent = '+ ' + plain('addCurrent');
            curBtn.title = plain('addCurrent');
        }
        const tplBtn = pop.querySelector('.esux-sc-add-tpl');
        if (tplBtn) {
            tplBtn.textContent = '+ ' + plain('addFromTpl');
            tplBtn.title = plain('addFromTpl');
        }
    }

    function renderTemplates() {
        const pop = state.pop;
        if (!pop) return;
        const sel = pop.querySelector('.esux-sc-tpl-select');
        sel.innerHTML = '<option value="">' + esc(plain('noTemplate')) + '</option>';
        for (const t of loadTemplates()) {
            const o = document.createElement('option');
            o.value = t.id; o.textContent = tplName(t) + ' (' + t.pairs.length + ')';
            sel.appendChild(o);
        }
        sel.value = state.selected || '';
        if (sel.value !== (state.selected || '')) sel.value = '';
        // Keep the Delete button in sync right away (save / select / delete templates
        // only re-render the template row, not the whole popover).
        const del = pop.querySelector('.esux-sc-tpl-del');
        if (del) del.disabled = !sel.value;
    }

    function renderList() {
        const pop = state.pop;
        if (!pop) return;
        const list = pop.querySelector('.esux-sc-list');
        if (!state.items.length) {
            list.innerHTML = '<div class="esux-mq-empty">' + label('empty') + '</div>';
            return;
        }
        const sOpts = samplerOptions();
        const cOpts = schedulerOptions();
        list.innerHTML = '';
        state.items.forEach((it, i) => {
            const row = document.createElement('div');
            const isQueued = !it.done && !!it.queued;
            row.className = 'esux-mq-row esux-sc-row' + (it.done ? ' esux-mq-done' : '') + (isQueued ? ' esux-mq-queued' : '') + (state.lastAdded === it ? ' esux-sc-row-new' : '');
            const mark = it.done ? '✓' : (isQueued ? '⏳' : '○');
            const markTitle = plain(it.done ? 'done' : (isQueued ? 'queued' : 'pending')) + ' · ' + plain('toggleMark');
            const miss = missingParts(it);
            row.innerHTML =
                '<span class="esux-mq-num">' + (i + 1) + '.</span>' +
                '<button type="button" class="esux-mq-mark esux-sc-mark" title="' + esc(markTitle) + '" aria-label="' + esc(plain('toggleMark')) + '">' + mark + '</button>' +
                '<select class="esux-sc-row-sel esux-sc-row-sampler" title="' + esc(plain('sampler')) + '"></select>' +
                '<span class="esux-sc-sep">+</span>' +
                '<select class="esux-sc-row-sel esux-sc-row-scheduler" title="' + esc(plain('scheduler')) + '"></select>' +
                (miss.length ? '<span class="esux-sc-warn" title="' + esc(plain('missingWarn', { v: miss.join(', ') })) + '">⚠</span>' : '') +
                '<button type="button" class="esux-mq-mini esux-sc-apply" title="' + esc(plain('applyHint')) + '">⚡</button>' +
                '<button type="button" class="esux-mq-mini esux-sc-up" title="' + esc(plain('up')) + '"' + (i === 0 ? ' disabled' : '') + '>↑</button>' +
                '<button type="button" class="esux-mq-mini esux-sc-down" title="' + esc(plain('down')) + '"' + (i === state.items.length - 1 ? ' disabled' : '') + '>↓</button>' +
                '<button type="button" class="esux-mq-mini esux-sc-remove" title="' + esc(plain('remove')) + '">×</button>';
            const sSel = row.querySelector('.esux-sc-row-sampler');
            const cSel = row.querySelector('.esux-sc-row-scheduler');
            const rowSOpts = sOpts.includes(it.sampler) ? sOpts : [it.sampler].concat(sOpts);
            const rowCOpts = cOpts.includes(it.scheduler) ? cOpts : [it.scheduler].concat(cOpts);
            fillSelect(sSel, rowSOpts, it.sampler);
            fillSelect(cSel, rowCOpts, it.scheduler);
            sSel.addEventListener('change', () => {
                it.sampler = sSel.value;
                it.done = false; it.queued = false; it.batchId = null;
                saveList();
                renderButton();
            });
            cSel.addEventListener('change', () => {
                it.scheduler = cSel.value;
                it.done = false; it.queued = false; it.batchId = null;
                saveList();
                renderButton();
            });
            row.querySelector('.esux-sc-mark').addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                it.done = !it.done;
                it.queued = false;
                if (it.batchId !== null && it.batchId !== undefined) batchItems.delete(it.batchId);
                it.batchId = null;
                if (state.lastStatus === 'finished' && !it.done) state.lastStatus = '';
                renderAll();
            });
            row.querySelector('.esux-sc-apply').addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                applyPair(it);
            });
            row.querySelector('.esux-sc-up').addEventListener('click', () => { if (i > 0) { [state.items[i - 1], state.items[i]] = [state.items[i], state.items[i - 1]]; saveList(); renderAll(); } });
            row.querySelector('.esux-sc-down').addEventListener('click', () => { if (i < state.items.length - 1) { [state.items[i + 1], state.items[i]] = [state.items[i], state.items[i + 1]]; saveList(); renderAll(); } });
            row.querySelector('.esux-sc-remove').addEventListener('click', () => { if (state.running) return; state.items.splice(i, 1); if (!state.items.length) state.active = false; saveList(); renderAll(); positionPopover(); });
            list.appendChild(row);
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
            mainTxt = 'Sampler Chain · PAUSED' + (n ? ' (' + d + '/' + n + ')' : '');
            subTxt = isRu ? 'на паузе · ручной режим' : 'paused · manual mode';
        } else if (on) {
            mainTxt = 'Sampler Chain · ON' + (n ? ' (' + d + '/' + n + ')' : '');
            subTxt = isRu ? 'связки активны' : 'pairs active';
        } else if (n) {
            mainTxt = 'Sampler Chain · OFF';
            subTxt = isRu ? 'связки выкл' : 'pairs off';
        } else {
            mainTxt = 'Sampler Chain';
            subTxt = isRu ? 'связки сэмплеров' : 'sampler pairs';
        }
        const ico = '<svg class="esux-mq-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.5"></circle><circle cx="18" cy="18" r="2.5"></circle><path d="M8.5 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5"></path></svg>';
        const html = ico + '<span class="esux-mq-btn-stack"><span class="esux-mq-btn-main">' + esc(mainTxt) + '</span>' +
            (subTxt ? '<span class="esux-mq-btn-sub">' + esc(subTxt) + '</span>' : '') + '</span>';
        if (btn.innerHTML !== html) btn.innerHTML = html;
        btn.classList.toggle('esux-mq-on', on);
        btn.classList.toggle('esux-mq-paused', paused);
        btn.classList.toggle('esux-mq-running', on && (state.running || queuedCount() > 0));
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.title = isRu ? 'Шаг 2 · Вариации отрисовки: проверяет разные связки сэмплеров и планировщиков на уже выбранной модели.' : 'Step 2 · Rendering variations: tests different sampler + scheduler pairs on your currently selected model.';
    }

    function renderPopover() {
        const pop = state.pop;
        if (!pop || pop.hidden) return;
        pop.querySelector('.esux-sc-title').innerHTML = label('button');
        pop.querySelector('.esux-sc-close').title = plain('close');
        const act = pop.querySelector('.esux-sc-active');
        if (act.checked !== state.active) act.checked = state.active;
        pop.querySelector('.esux-sc-active-lbl').innerHTML = label('active');
        pop.querySelector('.esux-mq-active-row').title = plain('activeHint');
        const rf = pop.querySelector('.esux-sc-refiner');
        const rfv = wantsRefinerSync();
        if (rf.checked !== rfv) rf.checked = rfv;
        pop.querySelector('.esux-sc-refiner-lbl').textContent = plain('refiner');
        pop.querySelector('.esux-sc-refiner-row').title = plain('refinerHint');
        pop.querySelector('.esux-sc-hint').textContent = (state.active && state.paused) ? plain('activeHint') + ' ' + plain('pausedHint') : (state.active ? plain('activeHint') : plain('activeHint') + ' ' + plain('offHint'));
        renderAddBar(false);

        const n = state.items.length, d = doneCount();
        const startBtn = pop.querySelector('.esux-sc-play');
        const resume = n > 0 && ((d > 0 && d < n) || (state.paused && d < n));
        startBtn.textContent = plain(resume ? 'playResume' : 'playStart');
        startBtn.title = plain('playHint');
        startBtn.disabled = state.running || !n;
        const pauseBtn = pop.querySelector('.esux-sc-pause');
        pauseBtn.textContent = plain('pause');
        pauseBtn.title = plain('pauseHint');
        pauseBtn.disabled = !!state.paused || !(state.running || queuedCount() > 0 || (state.active && d > 0 && d < n));
        const stopBtn = pop.querySelector('.esux-sc-stop');
        stopBtn.textContent = plain('stopBtn');
        stopBtn.title = plain('stopHint');
        stopBtn.disabled = false;
        pop.querySelector('.esux-sc-tpl-lbl').innerHTML = label('templates');
        pop.querySelector('.esux-sc-tpl-save').innerHTML = label('saveTpl');
        pop.querySelector('.esux-sc-tpl-del').innerHTML = label('delTpl');
        pop.querySelector('.esux-sc-tpl-reset').innerHTML = label('resetTpl');
        pop.querySelector('.esux-sc-tpl-del').disabled = !state.selected;

        renderList();

        const st = pop.querySelector('.esux-sc-status');
        let s = '';
        const q = queuedCount();
        if (state.paused) s = plain('pausedStatus') + ' · ' + d + '/' + n;
        else if (state.running) s = plain('running') + ' ' + (state.currentIdx + 1) + '/' + n;
        else if (state.lastStatus === 'error') s = plain('genFailed');
        else if (n && d === n) s = plain('finished', { n: d, m: n });
        else if (q) s = plain('queuedStatus', { n: q }) + ' · ' + d + '/' + n;
        else if (state.lastStatus === 'stopped') s = plain('stopped') + ' · ' + d + '/' + n;
        st.textContent = s;
        positionPopover();
    }

    function renderAll() { renderButton(); renderPopover(); }

    function hookPromptChange() {
        const p = document.getElementById('alt_prompt_textbox');
        if (!p || p.dataset.esuxScHook) return;
        p.dataset.esuxScHook = '1';
        let last = p.value;
        p.addEventListener('input', () => {
            if (state.running || queuedCount() > 0) { last = p.value; return; }
            if (p.value !== last && doneCount() > 0) resetMarks();
            last = p.value;
        });
    }

    function boot() {
        loadList();
        loadTemplates();
        let tries = 0;
        const iv = setInterval(() => {
            tries++;
            if (mountButton()) {
                clearInterval(iv);
                renderButton();
                hookPromptChange();
            } else if (tries === 240) {
                clearInterval(iv);
                const mo = new MutationObserver(() => {
                    if (mountButton()) { mo.disconnect(); renderButton(); hookPromptChange(); }
                });
                mo.observe(document.body, { childList: true, subtree: true });
            }
        }, 250);
        hookHandler();
        // Model Chain re-appends itself periodically; keep Sampler Chain right after it.
        setInterval(() => { if (state.btn) { mountButton(); if (state.open) renderAddBar(false); } }, 1500);
        if (UX && UX.onConfigChange) UX.onConfigChange(() => { renderAll(); if (state.open) renderTemplates(); });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();

    window.SwarmEnhancedUXSamplerChain = {
        state, startRun, pauseRun, stopRun, resetMarks, openPopover, closePopover, deactivateForMutual, isActive, applyPair,
        wantsRefinerSync,
        getTemplates() { return loadTemplates().map(t => ({ id: t.id, name: t.name, nameen: t.nameen || '', builtin: !!t.builtin, pairs: t.pairs.map(p => ({ sampler: p.sampler, scheduler: p.scheduler })) })); },
        setActive(v) { if (v) activate(); else { state.active = false; state.paused = false; } renderAll(); }
    };
})();

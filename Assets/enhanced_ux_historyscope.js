/**
 * Module 7: Image History "Today only" checkbox (Today / Full library scope).
 * - Today mode scopes the Image History browser to today's output folder (default raw/YYYY-MM-DD),
 *   and redirects SwarmUI's initial root navigate('') BEFORE the first heavy ListImages('') scan.
 * - Full library mode restores normal root browsing.
 * - Pure browsing scope: never moves, renames or deletes any image file.
 * - Mode is persisted in localStorage (esux_history_scope).
 */
(function () {
    'use strict';
    if (window.__esuxHistoryScopeLoaded) return;
    window.__esuxHistoryScopeLoaded = true;

    const UX = window.SwarmEnhancedUX || null;
    const MODE_KEY = 'esux_history_scope';
    const PATTERN_KEY = 'esux_history_today_pattern';
    const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

    const TXT = {
        todayOnly: { en: 'Today only', ru: 'Только сегодня' },
        todayTitle: { en: "Speeds up History by loading only today's generations without scanning the entire archive", ru: 'Ускоряет History: загружает только сегодняшние генерации, не сканируя весь архив' },
        hint: { en: 'faster, loads less', ru: 'работает быстрее, меньше подгружает' },
        empty: { en: 'No images have been generated today yet.', ru: 'Сегодня ещё не было сгенерировано ни одного изображения.' },
        emptySub: { en: 'New generations will appear here. You can open the whole archive instead.', ru: 'Новые генерации появятся здесь. Можно открыть весь архив.' },
        showAll: { en: 'Show full archive', ru: 'Показать весь архив' },
        custom: { en: "Today's images are saved without date folders, so the full library is shown.", ru: 'Сегодняшние изображения сохраняются без папок по датам, поэтому показана вся библиотека.' }
    };

    function lang() {
        return UX && UX.config && UX.config.lang === 'en' ? 'en' : 'ru';
    }

    function label(key, vars) {
        const pair = TXT[key];
        const l = lang();
        const sub = s => {
            if (!vars) return s;
            for (const [k, v] of Object.entries(vars)) s = s.replaceAll('{' + k + '}', String(v));
            return s;
        };
        const esc = s => (UX && UX.escapeHtml) ? UX.escapeHtml(s) : String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
        const en = esc(sub(pair.en));
        const ru = esc(sub(pair.ru));
        if (l !== 'ru' || en === ru) return '<span class="eux-bi-en">' + en + '</span>';
        return '<span class="eux-bi-en">' + en + '</span> <span class="eux-bi-ru">' + ru + '</span>';
    }

    function plainTitle(key) {
        const pair = TXT[key];
        return lang() === 'ru' ? pair.ru + ' / ' + pair.en : pair.en;
    }

    function lsGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } }

    function getMode() {
        return lsGet(MODE_KEY) === 'all' ? 'all' : 'today';
    }
    function setMode(m) { lsSet(MODE_KEY, m === 'all' ? 'all' : 'today'); }

    function pad(n) { return String(n).padStart(2, '0'); }
    function dateParts(d = new Date()) {
        return { y: String(d.getFullYear()), m: pad(d.getMonth() + 1), d: pad(d.getDate()) };
    }
    function todayStr() { const p = dateParts(); return p.y + '-' + p.m + '-' + p.d; }

    function norm(p) {
        return String(p ?? '').replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
    }

    /** Known date-folder layouts. Pattern uses {date} {y} {m} {d}. */
    const PATTERNS = ['raw/{date}', '{date}', 'raw/{y}/{m}/{d}', '{y}/{m}/{d}', 'raw/{y}-{m}/{d}', '{y}-{m}/{d}', 'raw/{y}/{m}-{d}', '{y}/{m}-{d}'];

    function applyPattern(pattern, p = dateParts()) {
        return pattern.replaceAll('{date}', p.y + '-' + p.m + '-' + p.d).replaceAll('{y}', p.y).replaceAll('{m}', p.m).replaceAll('{d}', p.d);
    }

    /** Turns a concrete path for a given date back into a pattern (or null). */
    function toPattern(path, p) {
        const date = p.y + '-' + p.m + '-' + p.d;
        for (const pat of PATTERNS) {
            if (applyPattern(pat, p) === path) return pat;
        }
        if (path.endsWith('/' + date)) return path.slice(0, -date.length) + '{date}';
        return null;
    }

    /** Quiet ListImages call: never triggers SwarmUI error popups. Resolves null on failure. */
    function listImages(path, depth) {
        return new Promise(resolve => {
            if (typeof window.genericRequest !== 'function') { resolve(null); return; }
            try {
                window.genericRequest('ListImages', { path, depth, sortBy: 'Name', sortReverse: false, filter: null },
                    data => resolve(data && !data.error ? data : null), 0, () => resolve(null));
            } catch { resolve(null); }
        });
    }

    function hasContent(data) {
        return !!data && (((data.files || []).length > 0) || ((data.folders || []).length > 0));
    }
    function folderList(data) {
        return data ? (data.folders || []).map(norm) : [];
    }

    const state = {
        browser: null,
        orig: null,
        todayPath: null,       // resolved path for resolvedDate
        resolvedDate: null,
        resolvePromise: null,
        flatLayout: false,     // today's images saved directly in root (no date folders)
        navSeq: 0,
        installed: false
    };

    /**
     * Finds today's folder using only cheap, shallow listings (never a deep root scan).
     * Returns { path, flat }.
     */
    async function resolveToday(force = false) {
        const date = todayStr();
        if (!force && state.todayPath && state.resolvedDate === date) {
            return { path: state.todayPath, flat: state.flatLayout };
        }
        if (state.resolvePromise && state.resolvePromise.date === date && !force) return state.resolvePromise.p;

        const p = (async () => {
            const parts = dateParts();
            const order = [];
            const remembered = lsGet(PATTERN_KEY);
            if (remembered) order.push(remembered);
            for (const pat of PATTERNS) if (!order.includes(pat)) order.push(pat);
            const tried = new Set();
            let found = null;
            for (const pat of order) {
                const cand = applyPattern(pat, parts);
                if (tried.has(cand)) continue;
                tried.add(cand);
                const data = await listImages(cand, 1);
                if (hasContent(data)) { found = cand; break; }
            }

            let flat = false;
            let fallback = null;
            if (!found) {
                // Nothing found by name: inspect shallow folder structure (depth 1 = folder names only).
                const raw = await listImages('raw', 1);
                const rawFolders = folderList(raw);
                const root = await listImages('', 1);
                const rootFolders = folderList(root);
                const date = parts.y + '-' + parts.m + '-' + parts.d;
                if (rawFolders.includes(date)) found = 'raw/' + date;
                else if (rootFolders.includes(date)) found = date;
                else {
                    // Look for any folder whose name is today's date (custom prefix), shallow only.
                    const rawHit = rawFolders.find(f => !f.includes('/') && f === date);
                    if (rawHit) found = 'raw/' + rawHit;
                }
                if (!found) {
                    const rawExists = !!raw && (rawFolders.length > 0 || (raw.files || []).length > 0 || rootFolders.includes('raw'));
                    const rootHasDates = rootFolders.some(f => DATE_RE.test(f));
                    const rawHasDates = rawFolders.some(f => DATE_RE.test(f));
                    if (rawHasDates || (rawExists && !rootHasDates)) fallback = 'raw/' + date;
                    else if (rootHasDates) fallback = date;
                    else if ((root && (root.files || []).length > 0) && !rawExists) { flat = true; fallback = ''; }
                    else fallback = 'raw/' + date;
                }
            }
            const path = found ?? fallback ?? ('raw/' + date);
            if (found) {
                const pat = toPattern(found, parts);
                if (pat) lsSet(PATTERN_KEY, pat);
            }
            state.todayPath = path;
            state.resolvedDate = date;
            state.flatLayout = flat;
            return { path, flat };
        })();
        state.resolvePromise = { date, p };
        try { return await p; } finally { if (state.resolvePromise && state.resolvePromise.p === p) state.resolvePromise = null; }
    }

    function isTodayFolder(folder) {
        const f = norm(folder);
        if (!state.todayPath) return false;
        return f === state.todayPath || (state.todayPath !== '' && f.startsWith(state.todayPath + '/'));
    }

    function isAncestorOfToday(folder) {
        const f = norm(folder);
        if (!state.todayPath) return f === '';
        if (state.todayPath === '') return false;
        return f === '' || state.todayPath.startsWith(f + '/');
    }

    async function goToday(callback = null, force = false) {
        const b = state.browser;
        const seq = ++state.navSeq;
        let res;
        try { res = await resolveToday(force); } catch { res = { path: 'raw/' + todayStr(), flat: false }; }
        if (seq !== state.navSeq || getMode() !== 'today') return;
        if (res.flat) {
            // Images are saved straight into the root: scoping is impossible without a deep scan anyway being the root.
            state.orig.navigate('', callback);
            renderToggle();
            return;
        }
        state.orig.navigate(res.path, callback);
    }

    function install() {
        const b = (typeof imageHistoryBrowser !== 'undefined' && imageHistoryBrowser) ? imageHistoryBrowser : window.imageHistoryBrowser;
        if (!b || b.__esuxHistoryScope) return !!b;
        b.__esuxHistoryScope = true;
        state.browser = b;
        const orig = {
            navigate: b.navigate.bind(b),
            refresh: b.refresh.bind(b),
            list: b.listFoldersAndFiles.bind(b),
            update: b.update.bind(b)
        };
        state.orig = orig;

        b.navigate = function (folder, callback = null) {
            const f = norm(folder);
            if (getMode() === 'today' && f === '') {
                goToday(callback);
                return;
            }
            state.navSeq++;
            return orig.navigate(f, callback);
        };

        // Native refresh lists the ROOT first (folder = ''), then re-opens the current path.
        // In Today mode avoid that heavy root scan.
        b.refresh = function () {
            if (getMode() !== 'today') return orig.refresh();
            b.refreshHandler(() => {
                b.lastListCache = null;
                b.chunksRendered = 0;
                const cur = norm(b.folder);
                if (cur === '' || isTodayFolder(cur) || state.resolvedDate !== todayStr()) {
                    goToday(null, true);
                } else {
                    b.lastListCache = null;
                    orig.update(false);
                }
            });
        };

        // In Today mode, listing an ancestor of today's folder (e.g. "raw") only needs depth 1
        // (folder names), so clicking "up" never triggers a scan of every date folder.
        b.listFoldersAndFiles = function (path, isRefresh, callback, depth, filter = null) {
            let d = depth;
            if (getMode() === 'today' && !state.flatLayout && isAncestorOfToday(path) && !(filter && String(filter).length)) {
                d = 1;
            }
            return orig.list(path, isRefresh, callback, d, filter);
        };

        const prevBuilt = b.builtEvent;
        b.builtEvent = function (...args) {
            if (typeof prevBuilt === 'function') { try { prevBuilt.apply(this, args); } catch { /* ignore */ } }
            renderToggle();
            renderEmptyNote();
        };

        state.installed = true;
        return true;
    }

    function escAttr(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

    function renderToggle() {
        const header = document.getElementById('imagehistorybrowser-header');
        if (!header) return;
        let box = header.querySelector('.esux-history-scope');
        const mode = getMode();
        if (!box) {
            box = document.createElement('label');
            box.className = 'esux-history-scope';
            box.innerHTML = '<input type="checkbox" class="esux-history-today-checkbox" id="esux_history_today_only">' +
                '<span class="esux-history-today-label"></span>' +
                '<span class="esux-history-today-hint"></span>';
            const anchor = header.querySelector('.eux-trash-toolbar');
            if (anchor) header.insertBefore(box, anchor); else header.appendChild(box);
            box.querySelector('input').addEventListener('change', (e) => {
                switchMode(e.target.checked ? 'today' : 'all');
            });
        }
        const sig = mode + '|' + lang();
        const cb = box.querySelector('input');
        if (cb.checked !== (mode === 'today')) cb.checked = mode === 'today';
        if (box.dataset.sig === sig) return;
        box.dataset.sig = sig;
        const tip = plainTitle('todayTitle');
        box.title = tip;
        cb.title = tip;
        box.querySelector('.esux-history-today-label').innerHTML = label('todayOnly');
        box.querySelector('.esux-history-today-hint').innerHTML = '(' + label('hint') + ')';
    }

    function renderEmptyNote() {
        const b = state.browser;
        const content = document.getElementById('imagehistorybrowser-content');
        if (!b || !content) return;
        let note = content.querySelector('.esux-history-today-empty');
        const mode = getMode();
        const cur = norm(b.folder);
        let kind = null;
        if (mode === 'today' && state.flatLayout) {
            kind = 'custom';
        } else if (mode === 'today' && state.todayPath && cur === state.todayPath) {
            const files = (b.lastFiles || []).length;
            const subfolders = ((b.lastListCache && b.lastListCache.folders) || []).length;
            if (files === 0 && subfolders === 0) kind = 'empty';
        }
        if (!kind) { if (note) note.remove(); return; }
        if (!note) {
            note = document.createElement('div');
            note.className = 'esux-history-today-empty';
            content.prepend(note);
        }
        const sig = kind + '|' + lang() + '|' + (state.todayPath || '');
        if (note.dataset.sig === sig && note.dataset.kind === kind) return;
        note.dataset.sig = sig;
        note.dataset.kind = kind;
        if (kind === 'custom') {
            note.innerHTML = '<div class="esux-history-today-empty-title">' + label('custom') + '</div>';
            return;
        }
        note.innerHTML =
            '<div class="esux-history-today-empty-title">' + label('empty') + '</div>' +
            '<div class="esux-history-today-empty-sub">' + label('emptySub') + (state.todayPath ? ' <span class="esux-history-today-empty-path">(' + escAttr(state.todayPath) + ')</span>' : '') + '</div>' +
            '<button type="button" class="basic-button eux-btn esux-history-show-all">' + label('showAll') + '</button>';
        note.querySelector('.esux-history-show-all').addEventListener('click', () => switchMode('all'));
    }

    function switchMode(mode) {
        const b = state.browser;
        mode = mode === 'all' ? 'all' : 'today';
        if (mode === getMode() && b && !(mode === 'today' && !isTodayFolder(b.folder))) { renderToggle(); return; }
        setMode(mode);
        renderToggle();
        if (!b) return;
        if (mode === 'all') {
            state.navSeq++;
            state.orig.navigate('');
        } else {
            goToday(null, true);
        }
    }

    // ---- Auto-show newly generated images in Today mode -------------------------------
    // SwarmUI never updates imageHistoryBrowser when a generation finishes (results only go to
    // #current_image_batch), so History only changes on manual Refresh. In Today mode we refresh
    // today's folder (never the root) with a debounce so batches cause a single ListImages call.
    const AUTO_REFRESH_DELAY = 500;
    let autoRefreshTimer = null;
    let autoRefreshRunning = false;
    let autoRefreshAgain = false;

    function scheduleAutoRefresh() {
        if (getMode() !== 'today') return;
        if (autoRefreshTimer) clearTimeout(autoRefreshTimer);
        autoRefreshTimer = setTimeout(() => {
            autoRefreshTimer = null;
            runAutoRefresh();
        }, AUTO_REFRESH_DELAY);
    }

    async function runAutoRefresh() {
        const b = state.browser;
        if (!b || !state.orig || getMode() !== 'today') return;
        if (autoRefreshRunning) { autoRefreshAgain = true; return; }
        autoRefreshRunning = true;
        try {
            checkRollover();
            if (state.flatLayout) return; // images live directly in root; never trigger a root scan automatically
            const cur = norm(b.folder);
            const wasEmpty = !(b.lastFiles || []).length;
            if (state.todayPath === null || wasEmpty) {
                // First image of the day (today's folder may not have existed) or unresolved: re-detect cheaply.
                const before = state.todayPath;
                let res;
                try { res = await resolveToday(true); } catch { res = null; }
                if (getMode() !== 'today') return;
                if (res && !res.flat && res.path !== before && (cur === before || cur === '' || isTodayFolder(cur))) {
                    state.orig.navigate(res.path);
                    return;
                }
            }
            const now = norm(b.folder);
            if (state.todayPath && (now === state.todayPath || isTodayFolder(now))) {
                b.lastListCache = null;
                b.lightRefresh(); // lists the current (today) folder only
            }
        } finally {
            autoRefreshRunning = false;
            if (autoRefreshAgain) {
                autoRefreshAgain = false;
                scheduleAutoRefresh();
            }
        }
    }

    function wrapResultFn(name) {
        const fn = window[name];
        if (typeof fn !== 'function' || fn.__esuxHistoryAuto) return typeof fn === 'function';
        const wrapped = function (...args) {
            const ret = fn.apply(this, args);
            try {
                const img = args[0];
                if (typeof img === 'string' && !img.startsWith('DOPLACEHOLDER')) scheduleAutoRefresh();
            } catch { /* ignore */ }
            return ret;
        };
        wrapped.__esuxHistoryAuto = true;
        window[name] = wrapped;
        return true;
    }

    function hookGenerationResults(tries = 0) {
        const a = wrapResultFn('gotImageResult');
        const c = wrapResultFn('gotTrackedImageResult');
        if (!(a && c) && tries < 40) setTimeout(() => hookGenerationResults(tries + 1), 250);
    }

    // Midnight rollover: if the page stays open past midnight, move Today view to the new date.
    function checkRollover() {
        const b = state.browser;
        if (!b || !state.resolvedDate) return;
        const now = todayStr();
        if (now === state.resolvedDate) return;
        const wasToday = isTodayFolder(b.folder);
        const oldPath = state.todayPath;
        state.resolvedDate = null;
        state.todayPath = null;
        if (getMode() === 'today' && (wasToday || norm(b.folder) === '' || norm(b.folder) === oldPath)) {
            goToday(null, true);
        }
    }

    function boot() {
        if (!install()) {
            let tries = 0;
            const iv = setInterval(() => { tries++; if (install() || tries > 40) clearInterval(iv); }, 250);
        }
        hookGenerationResults();
        setInterval(checkRollover, 30000);
        document.addEventListener('visibilitychange', () => { if (!document.hidden) checkRollover(); });
        window.addEventListener('focus', checkRollover);
        if (UX && UX.onConfigChange) UX.onConfigChange(() => { renderToggle(); renderEmptyNote(); });
        // Header exists only after first build; builtEvent covers it, this is a safety net.
        setTimeout(() => { renderToggle(); renderEmptyNote(); }, 3000);
    }

    // Run synchronously at script load: extension scripts are parsed before finalscript.js starts genpageLoad,
    // so the wrappers are in place before SwarmUI's initial imageHistoryBrowser.navigate('').
    boot();

    window.SwarmEnhancedUXHistoryScope = { getMode, switchMode, resolveToday, state, scheduleAutoRefresh };
})();

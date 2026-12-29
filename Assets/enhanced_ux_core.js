/**
 * Enhanced SwarmUI UX — Core Namespace, i18n (RU/EN), Settings, API & Modal Helpers
 * Built strictly as an additive layer on top of SwarmUI Classic by mcmonkeyprojects.
 */
(function () {
    'use strict';

    const STORAGE_KEY = 'swarm_enhanced_ux_config_v2';

    const DEFAULT_CONFIG = {
        lang: 'ru',
        showPromptStudio: true,
        comfyTheme: true,
        perfMode: true,
        fastDelete: true
    };

    const DICT = {
        ru: {
            fromPreset: 'из пресета',
            // Module 1: Paths
            pathsTitle: 'Умные пути ComfyUI:',
            comfyTemplate: 'ComfyUI Standard',
            swarmTemplate: 'SwarmUI Classic',
            autoScan: 'Автопоиск папок',
            pathsNote: 'Первая папка в списке используется SwarmUI для автозагрузки моделей. После заполнения нажмите «Save» ниже.',
            scanSuccess: 'Папки определены ({count} найдено). Проверьте поля и нажмите Save.',
            scanCreatedSuccess: 'Папка создана и просканирована ({count} подпапок найдено). Нажмите Save.',
            scanFail: 'Не удалось просканировать папку: {err}',
            scanMissingTitle: 'Папка не найдена: {path}',
            createAndScan: 'Создать папку и просканировать',
            // Module 2: Groups
            groupActive: 'Сгруппировать активные',
            ungroupActive: 'Разгруппировать',
            // Module 3: Native Multi-Select Delete
            selectAllFolder: 'Выбрать все',
            deleteSelected: 'Удалить ({n})',
            deleteConfirmTitle: 'Удалить выбранные элементы?',
            deleteConfirmBody: 'Удалить {n} выбранных элемент(ов) стандартным механизмом SwarmUI?',
            deletedToast: 'Удалено: {n}',
            deletePartialToast: 'Удалено: {ok}, ошибок: {fail}',
            deleteRestoredToast: 'Не удалось удалить изображение — карточка восстановлена ({err})',
            // Module 5: Prompt Studio
            promptStudio: 'Студия промптов',
            pasteToPrompt: 'Вставить в Prompt',
            popoutWindow: 'Отдельное окно',
            openInNewTab: 'Открыть в новой вкладке',
            refreshFrame: 'Обновить',
            settings: 'Настройки',
            addSource: 'Добавить источник',
            editSource: 'Изменить источник',
            sourceName: 'Название',
            sourceUrl: 'Ссылка (URL)',
            uploadLocalHtml: 'Или загрузить локальный .html',
            setDefault: 'По умолчанию',
            defaultBadge: 'По умолчанию',
            checkUpdates: 'Проверить обновления',
            authorReleases: 'Страница релизов автора',
            checkingUpdates: 'Проверка обновлений на GitHub...',
            latestVersion: 'Последний релиз: {tag} ({date})',
            updateCheckFail: 'Не удалось проверить обновления: {err}',
            customSources: 'Источники Prompt Studio',
            offlineSaved: 'Локальный HTML сохранён.',
            sourceSaved: 'Источник сохранён.',
            clipboardPasted: 'Текст из буфера вставлен в Prompt.',
            clipboardFail: 'Нет доступа к буферу обмена. Вставьте вручную (Ctrl+V).',
            pasteReplace: 'Вставить с заменой',
            pasteReplaceTip: 'Paste from clipboard with replace — pastes the clipboard text and removes all current text in this field (Ctrl+Z undoes)\n\n— Вставить из буфера с заменой: однократно вставляет текст из буфера и удаляет весь текущий текст (Ctrl+Z отменяет)',
            pasteReplaceEmpty: 'Буфер обмена пуст — текст не изменён.',
            pasteCursor: 'Вставить в позицию курсора',
            pasteCursorTip: 'Paste at cursor — inserts the clipboard text where the caret is (or replaces the selected fragment) and keeps the rest of the text (Ctrl+Z undoes)\n\n— Вставить в позицию курсора: вставляет текст из буфера туда, где стоит курсор (или вместо выделенного фрагмента), остальной текст сохраняется (Ctrl+Z отменяет)',
            clearPrompt: 'Очистить промпт',
            clearPromptTip: 'Clear field (Ctrl+Z to undo)\n\n— Очистить всё поле (Ctrl+Z отменяет)',
            copyPrompt: 'Скопировать промпт',
            copyPromptTip: 'Copy prompt — copies the whole text of this field to the clipboard\n\n— Скопировать промпт: копирует весь текст этого поля в буфер обмена',
            copyPromptEmpty: 'Поле пустое — копировать нечего.',
            copyPromptFail: 'Не удалось скопировать текст. Скопируйте вручную (Ctrl+C).',
            pasteReplaceBlocked: 'Браузер заблокировал доступ к буферу обмена. Разрешите доступ или вставьте вручную: Ctrl+A, затем Ctrl+V.',
            // Module 6: ComfyUI Theme & Performance
            uxSettingsTitle: 'Оформление и ускорение (Enhanced UX)',
            comfyThemeLabel: 'Единая тёмная тема ComfyUI',
            comfyThemeHint: 'Тёмный графит, аккуратные рамки и окна в стиле ComfyUI',
            perfModeLabel: 'Плавный скролл и изоляция рендера',
            perfModeHint: 'Снижает лаги левой панели настроек и галереи (content-visibility)',
            fastDeleteLabel: 'Мгновенное визуальное удаление фото',
            fastDeleteHint: 'Скрывает миниатюру сразу, восстанавливая при ошибке сервера',
            // Common
            cancel: 'Отмена',
            confirm: 'Подтвердить',
            save: 'Сохранить',
            close: 'Close',
            delete: 'Удалить',
            edit: 'Изменить'
        },
        en: {
            fromPreset: 'from preset',
            // Module 1: Paths
            pathsTitle: 'Smart ComfyUI Paths:',
            comfyTemplate: 'ComfyUI Standard',
            swarmTemplate: 'SwarmUI Classic',
            autoScan: 'Auto-Scan Folders',
            pathsNote: 'SwarmUI uses the first folder in each list for model auto-downloads. Click "Save" below after applying.',
            scanSuccess: 'Folders detected ({count} found). Review fields and click Save.',
            scanCreatedSuccess: 'Folder created and scanned ({count} subfolders found). Click Save.',
            scanFail: 'Could not scan folder: {err}',
            scanMissingTitle: 'Folder not found: {path}',
            createAndScan: 'Create folder & scan',
            // Module 2: Groups
            groupActive: 'Group Active',
            ungroupActive: 'Ungroup',
            // Module 3: Native Multi-Select Delete
            selectAllFolder: 'Select All',
            deleteSelected: 'Delete ({n})',
            deleteConfirmTitle: 'Delete selected items?',
            deleteConfirmBody: 'Delete {n} selected item(s) using native SwarmUI deletion?',
            deletedToast: 'Deleted: {n}',
            deletePartialToast: 'Deleted: {ok}, failed: {fail}',
            deleteRestoredToast: 'Could not delete image — thumbnail restored ({err})',
            // Module 5: Prompt Studio
            promptStudio: 'Prompt Studio',
            pasteToPrompt: 'Paste to Prompt',
            popoutWindow: 'Pop-out Window',
            openInNewTab: 'Open in new tab',
            refreshFrame: 'Refresh',
            settings: 'Settings',
            addSource: 'Add Source',
            editSource: 'Edit Source',
            sourceName: 'Name',
            sourceUrl: 'URL',
            uploadLocalHtml: 'Or upload local .html',
            setDefault: 'Set default',
            defaultBadge: 'Default',
            checkUpdates: 'Check for updates',
            authorReleases: 'Author Releases Page',
            checkingUpdates: 'Checking GitHub releases...',
            latestVersion: 'Latest release: {tag} ({date})',
            updateCheckFail: 'Update check failed: {err}',
            customSources: 'Prompt Studio Sources',
            offlineSaved: 'Offline HTML saved.',
            sourceSaved: 'Source saved.',
            clipboardPasted: 'Clipboard pasted to Prompt.',
            clipboardFail: 'Clipboard access blocked. Paste manually (Ctrl+V).',
            pasteReplace: 'Paste replace',
            pasteReplaceTip: 'Paste from clipboard with replace — pastes the clipboard text and removes all current text in this field (Ctrl+Z undoes)',
            pasteReplaceEmpty: 'Clipboard is empty — text left unchanged.',
            pasteCursor: 'Paste at cursor',
            pasteCursorTip: 'Paste at cursor — inserts the clipboard text where the caret is (or replaces the selected fragment) and keeps the rest of the text (Ctrl+Z undoes)',
            clearPrompt: 'Clear prompt',
            clearPromptTip: 'Clear field (Ctrl+Z to undo)',
            copyPrompt: 'Copy prompt',
            copyPromptTip: 'Copy prompt — copies the whole text of this field to the clipboard',
            copyPromptEmpty: 'The field is empty — nothing to copy.',
            copyPromptFail: 'Could not copy the text. Copy it manually (Ctrl+C).',
            pasteReplaceBlocked: 'The browser blocked clipboard access. Allow it, or paste manually: Ctrl+A, then Ctrl+V.',
            // Module 6: ComfyUI Theme & Performance
            uxSettingsTitle: 'Theme & Performance (Enhanced UX)',
            comfyThemeLabel: 'ComfyUI Unified Dark Theme',
            comfyThemeHint: 'Dark graphite surfaces, crisp hairline borders & ComfyUI-style windows',
            perfModeLabel: 'Smooth Scroll & Render Containment',
            perfModeHint: 'Eliminates left sidebar & gallery scroll jank via content-visibility',
            fastDeleteLabel: 'Instant Visual Image Delete',
            fastDeleteHint: 'Fades out thumbnails immediately; restores if backend delete fails',
            // Common
            cancel: 'Cancel',
            confirm: 'Confirm',
            save: 'Save',
            close: 'Close',
            delete: 'Delete',
            edit: 'Edit'
        }
    };

    function loadConfig() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return { ...DEFAULT_CONFIG };
            return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
        } catch {
            return { ...DEFAULT_CONFIG };
        }
    }

    const config = loadConfig();

    // v2.6.0: language is chosen at install time (Assets/eux_lang.js -> window.EUX_LANG).
    // 'en' = English only, 'en-ru' = English + Russian. If the file is not loaded (older build
    // before a restart), keep the previous behaviour.
    (function applyInstallLanguage() {
        const v = String(window.EUX_LANG || '').trim().toLowerCase();
        if (v === 'en') config.lang = 'en';
        else if (v === 'en-ru' || v === 'ru' || v === 'en+ru') config.lang = 'ru';
    })();
    const listeners = new Set();

    function applyRootFlags() {
        const root = document.documentElement;
        if (!root) return;
        root.classList.toggle('esux-comfy-theme', config.comfyTheme !== false);
        root.classList.toggle('esux-perf-mode', config.perfMode !== false);
        root.classList.toggle('esux-fast-delete', config.fastDelete !== false);
    }

    applyRootFlags();

    function saveConfig() {
        applyRootFlags();
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
        } catch { /* ignore */ }
        listeners.forEach(fn => {
            try { fn(config); } catch (err) { console.error('[EnhancedUX] listener error:', err); }
        });
    }

    function t(key, vars) {
        const table = DICT[config.lang] || DICT.ru;
        let str = table[key] ?? DICT.en[key] ?? key;
        if (vars) {
            for (const [k, v] of Object.entries(vars)) {
                str = str.replaceAll('{' + k + '}', String(v));
            }
        }
        return str;
    }

    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    const ICONS = {
        sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
        comfyNode: '<circle cx="5.5" cy="6.5" r="2.2"/><circle cx="18.5" cy="6.5" r="2.2"/><circle cx="12" cy="17.5" r="2.2"/><path d="M7.7 6.5h8.6"/><path d="M6.8 8.3L10.8 15.6"/><path d="M17.2 8.3L13.2 15.6"/>',
        close: '<path d="M6 6l12 12M18 6L6 18"/>',
        layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
        folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
        search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
        reset: '<path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4"/>',
        refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',
        file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
        clipboard: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9z"/>',
        external: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
        checkEmpty: '<rect x="4" y="4" width="16" height="16" rx="3"/>',
        check: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>',
        trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>',
        settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
        plus: '<path d="M12 5v14M5 12h14"/>'
    };

    function icon(name, size = 14) {
        const p = ICONS[name];
        if (!p) return '';
        return '<svg class="eux-ico" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
    }

    function bi(key, vars) {
        const sub = s => {
            if (!vars) return s;
            let out = String(s);
            for (const [k, v] of Object.entries(vars)) {
                out = out.replaceAll('{' + k + '}', String(v));
            }
            return out;
        };
        const enText = escapeHtml(sub(DICT.en[key] ?? key));
        const ruText = escapeHtml(sub(DICT.ru[key] ?? DICT.en[key] ?? key));
        if (config.lang !== 'ru' || enText === ruText) {
            return '<span class="eux-bi-en">' + enText + '</span>';
        }
        return '<span class="eux-bi-en">' + enText + '</span> <span class="eux-bi-ru">' + ruText + '</span>';
    }

    function toast(message, isError = false) {
        let host = document.getElementById('eux-toast-host');
        if (!host) {
            host = document.createElement('div');
            host.id = 'eux-toast-host';
            host.className = 'eux-toast-host';
            document.body.appendChild(host);
        }
        const el = document.createElement('div');
        el.className = 'eux-toast' + (isError ? ' eux-toast-error' : '');
        el.textContent = message;
        host.appendChild(el);
        setTimeout(() => {
            el.style.opacity = '0';
            el.style.transition = 'opacity 0.2s ease';
            setTimeout(() => el.remove(), 220);
        }, isError ? 4600 : 3000);
    }

    function apiCall(endpoint, payload = {}) {
        return new Promise((resolve, reject) => {
            if (typeof window.genericRequest === 'function') {
                window.genericRequest(
                    endpoint,
                    payload,
                    data => resolve(data),
                    0,
                    err => reject(new Error(typeof err === 'string' ? err : (err?.message || 'API error')))
                );
            } else {
                reject(new Error('SwarmUI genericRequest is not available yet.'));
            }
        });
    }

    function showModal({ title, bodyHtml, footerButtons = [], width = null }) {
        const backdrop = document.createElement('div');
        backdrop.className = 'eux-modal-backdrop';
        const modal = document.createElement('div');
        modal.className = 'eux-modal';
        if (width) modal.style.width = width;

        modal.innerHTML =
            '<div class="eux-modal-header">' +
                '<span>' + escapeHtml(title) + '</span>' +
                '<button type="button" class="basic-button eux-btn eux-btn-sm eux-modal-close">' + icon('close', 13) + '</button>' +
            '</div>' +
            '<div class="eux-modal-body">' + bodyHtml + '</div>' +
            '<div class="eux-modal-footer"></div>';
        backdrop.appendChild(modal);
        document.body.appendChild(backdrop);

        const close = () => backdrop.remove();
        modal.querySelector('.eux-modal-close').addEventListener('click', close);
        backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });

        const footer = modal.querySelector('.eux-modal-footer');
        for (const btnSpec of footerButtons) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'basic-button eux-btn ' + (btnSpec.className || '');
            btn.textContent = btnSpec.label;
            btn.addEventListener('click', () => {
                if (btnSpec.onClick) btnSpec.onClick({ modal, backdrop, close });
                else close();
            });
            footer.appendChild(btn);
        }

        return { modal, backdrop, close };
    }

    function showConfirm(title, message) {
        return new Promise(resolve => {
            showModal({
                title,
                bodyHtml: '<p style="margin:0;line-height:1.45;">' + escapeHtml(message) + '</p>',
                width: 'min(440px, 94vw)',
                footerButtons: [
                    { label: t('cancel'), onClick: ({ close }) => { close(); resolve(false); } },
                    { label: t('confirm'), className: 'eux-btn-primary', onClick: ({ close }) => { close(); resolve(true); } }
                ]
            });
        });
    }

    function fireNativeInputChange(el) {
        if (!el) return;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
        if (typeof window.triggerChangeFor === 'function') {
            try { window.triggerChangeFor(el); } catch { /* ignore */ }
        }
    }

    function onReady(fn) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => setTimeout(fn, 250));
        } else {
            setTimeout(fn, 250);
        }
    }

    window.SwarmEnhancedUX = {
        version: '2.2.0-preview',
        config,
        DEFAULT_CONFIG,
        applyRootFlags,
        saveConfig,
        onConfigChange(fn) { listeners.add(fn); },
        t,
        escapeHtml,
        icon,
        bi,
        toast,
        apiCall,
        showModal,
        showConfirm,
        fireNativeInputChange,
        onReady
    };

    // ------------------------------------------------------------------
    // v2.5.1-preview: bulletproof fallback script loader.
    // If SwarmUI serves updated Assets/*.js but has not recompiled the extension .cs,
    // newly registered scripts (sampler presets, model queue, history scope) are missing
    // from the page. Load any missing module from the same base URL that served this core file.
    // Each module sets its own top-level guard, so nothing ever initializes twice.
    // ------------------------------------------------------------------
    const CORE_SCRIPT_SRC = (() => {
        try {
            if (document.currentScript && document.currentScript.src) return document.currentScript.src;
            const all = Array.from(document.querySelectorAll('script[src]'));
            const hit = all.reverse().find(s => /enhanced_ux_core\.js/i.test(s.src));
            return hit ? hit.src : '';
        } catch { return ''; }
    })();

    function esuxAssetBaseUrl() {
        if (!CORE_SCRIPT_SRC) return '';
        return CORE_SCRIPT_SRC.replace(/enhanced_ux_core\.js.*$/i, '');
    }

    function esuxScriptTagPresent(file) {
        try {
            return Array.from(document.querySelectorAll('script[src]')).some(s => s.src.toLowerCase().includes(file.toLowerCase()));
        } catch { return false; }
    }

    function esuxLoadMissingModules() {
        const base = esuxAssetBaseUrl();
        if (!base) return;
        const modules = [
            { file: 'enhanced_ux_historyscope.js', loaded: () => !!window.__esuxHistoryScopeLoaded || !!window.SwarmEnhancedUXHistoryScope },
            { file: 'enhanced_ux_modelqueue.js', loaded: () => !!window.__esuxModelQueueLoaded }
        ];
        for (const m of modules) {
            if (m.loaded()) continue;
            if (esuxScriptTagPresent(m.file)) continue; // registered normally; it will set its guard itself
            if (document.querySelector('script[data-esux-fallback="' + m.file + '"]')) continue;
            const sc = document.createElement('script');
            sc.src = base + m.file;
            sc.async = false;
            sc.dataset.esuxFallback = m.file;
            sc.onerror = () => console.warn('[EnhancedSwarmUIUX] fallback load failed:', sc.src);
            (document.head || document.documentElement).appendChild(sc);
            console.info('[EnhancedSwarmUIUX] fallback-loaded', m.file);
        }
    }

    function esuxScheduleFallbackLoader() {
        const run = () => {
            setTimeout(esuxLoadMissingModules, 150);
            setTimeout(esuxLoadMissingModules, 1500); // second pass in case of slow startup
        };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
        else run();
    }
    esuxScheduleFallbackLoader();
})();

/* Metadata: replace the main prompt or negative prompt from the current image. */
(function () {
    'use strict';
    if (window.__euxMetadataPaste) return;
    window.__euxMetadataPaste = true;
    const COPY = 'button.prompt-copy-button:not(.eux-meta-paste-button)';

    // Read exactly the literal that the native copy button passes to copyText.
    function readCopyText(copy) {
        const s = copy.getAttribute('onclick') || '';
        const prefix = "copyText('";
        if (!s.startsWith(prefix)) return null;
        let result = '';
        for (let i = prefix.length; i < s.length; i++) {
            const ch = s[i];
            if (ch === '\\') {
                if (++i >= s.length) return null;
                const n = s[i];
                if (n === 'n') result += '\n';
                else if (n === 'r') result += '\r';
                else if (n === 't') result += '\t';
                else if (n === '\\' || n === "'" || n === '"') result += n;
                else return null;
            } else if (ch === "'") {
                return s[i + 1] === ')' ? result : null;
            } else result += ch;
        }
        return null;
    }

    function enhance(copy) {
        if (!copy.isConnected) return;
        const block = copy.closest('.current-image-data .param_view_block');
        if (!block || block.closest('.image_compare_metadata, .image_compare_metadata_table')) return;
        const label = Array.from(block.children).find(c => c.classList.contains('param_view_name'));
        if (!label) return;
        const clone = label.cloneNode(true);
        clone.querySelectorAll('.eux-bi-ru').forEach(e => e.remove());
        const name = clone.textContent.trim().replace(/:$/, '').trim().toLowerCase();
        const negative = name === 'negative prompt' || name === 'negativeprompt';
        if (!negative && !['prompt', 'original prompt', 'interpreted prompt'].includes(name)) return;

        let group = copy.parentElement;
        if (group.classList.contains('eux-meta-prompt-actions')) {
            const existing = group.querySelectorAll('.eux-meta-paste-button');
            for (let i = 1; i < existing.length; i++) existing[i].remove();
            if (existing.length) return;
        }
        const enOnly = !!(window.SwarmEnhancedUX && window.SwarmEnhancedUX.config && window.SwarmEnhancedUX.config.lang === 'en');
        const tip = negative
            ? (enOnly ? 'Replace negative prompt with this' : 'Replace negative prompt with this / Заменить негативный промпт этим')
            : (enOnly ? 'Replace main prompt with this' : 'Replace main prompt with this / Заменить основной промпт этим');
        const paste = document.createElement('button');
        paste.type = 'button';
        paste.className = 'basic-button prompt-copy-button eux-meta-paste-button';
        paste.title = tip;
        paste.setAttribute('aria-label', tip);
        paste.dataset.pretranslated = tip;
        paste.textContent = '\u2934';

        // Native copy buttons float right. A shared wrapper keeps both together
        // and preserves the visual order: Copy on the left, Replace on the right.
        if (!group.classList.contains('eux-meta-prompt-actions')) {
            const wrapper = document.createElement('span');
            wrapper.className = 'eux-meta-prompt-actions';
            group.insertBefore(wrapper, copy);
            wrapper.appendChild(copy);
            group = wrapper;
        }
        group.appendChild(paste);
        paste.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            const text = readCopyText(copy);
            const target = document.getElementById(negative ? 'alt_negativeprompt_textbox' : 'alt_prompt_textbox');
            if (text === null || !target || target.disabled || target.readOnly) return;
            target.value = text;
            target.dispatchEvent(new Event('input', { bubbles: true }));
            target.dispatchEvent(new Event('change', { bubbles: true }));
        });
    }

    function scan(node) {
        if (!node || node.nodeType !== 1) return;
        if (node.matches(COPY)) enhance(node);
        if (node.firstElementChild) node.querySelectorAll(COPY).forEach(enhance);
    }
    function start() {
        scan(document.documentElement);
        new MutationObserver(function (mutations) {
            for (const m of mutations) {
                for (const n of m.addedNodes) {
                    if (n.nodeType === 1 && n.isConnected && !n.classList.contains('eux-bi-ru')) scan(n);
                }
                for (const n of m.removedNodes) {
                    if (n.nodeType === 1 && n.classList.contains('eux-meta-paste-button') &&
                        m.target.isConnected && m.target.matches('.param_view_block, .eux-meta-prompt-actions')) scan(m.target);
                }
            }
        }).observe(document.documentElement, { childList: true, subtree: true });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
    else start();
})();

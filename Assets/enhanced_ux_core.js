/**
 * Enhanced SwarmUI UX — Core Namespace, i18n (RU/EN), Settings, API & Modal Helpers
 * Built strictly as an additive layer on top of SwarmUI Classic by mcmonkeyprojects.
 */
(function () {
    'use strict';

    const STORAGE_KEY = 'swarm_enhanced_ux_config_v2';

    const DEFAULT_CONFIG = {
        lang: 'ru',
        showPromptStudio: true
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
            // Module 5: Prompt Studio
            promptStudio: 'Prompt Studio',
            pasteToPrompt: 'Вставить в Prompt',
            popoutWindow: 'Отдельное окно',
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
            // Common
            cancel: 'Отмена',
            confirm: 'Подтвердить',
            save: 'Сохранить',
            close: 'Закрыть',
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
            pathsNote: 'The first folder in each field is used by SwarmUI for auto-downloads. Click native "Save" below after applying.',
            scanSuccess: 'Folders detected ({count} found). Review fields and click Save.',
            scanCreatedSuccess: 'Folder created and scanned ({count} subfolders found). Click Save.',
            scanFail: 'Folder scan failed: {err}',
            scanMissingTitle: 'Directory does not exist: {path}',
            createAndScan: 'Create Folder & Scan',
            // Module 2: Groups
            groupActive: 'Group Active',
            ungroupActive: 'Ungroup',
            // Module 3: Native Multi-Select Delete
            selectAllFolder: 'Select All',
            deleteSelected: 'Delete ({n})',
            deleteConfirmTitle: 'Delete selected items?',
            deleteConfirmBody: 'Delete {n} selected item(s) using SwarmUI native delete?',
            deletedToast: 'Deleted: {n}',
            deletePartialToast: 'Deleted: {ok}, failed: {fail}',
            // Module 5: Prompt Studio
            promptStudio: 'Prompt Studio',
            pasteToPrompt: 'Paste → Prompt',
            popoutWindow: 'Pop-out',
            refreshFrame: 'Refresh',
            settings: 'Settings',
            addSource: 'Add Source',
            editSource: 'Edit Source',
            sourceName: 'Name',
            sourceUrl: 'Website URL',
            uploadLocalHtml: 'Or upload local .html',
            setDefault: 'Set Default',
            defaultBadge: 'Default',
            checkUpdates: 'Check for updates',
            authorReleases: 'Author Releases Page',
            checkingUpdates: 'Checking GitHub releases...',
            latestVersion: 'Latest release: {tag} ({date})',
            updateCheckFail: 'Update check failed: {err}',
            customSources: 'Prompt Studio Sources',
            offlineSaved: 'Local HTML saved.',
            sourceSaved: 'Source saved.',
            clipboardPasted: 'Clipboard pasted into Prompt.',
            clipboardFail: 'Clipboard access blocked. Paste manually with Ctrl+V.',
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
    const listeners = new Set();

    function saveConfig() {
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

        modal.innerHTML = `
            <div class="eux-modal-header">
                <span>${escapeHtml(title)}</span>
                <button type="button" class="basic-button eux-btn eux-btn-sm eux-modal-close">${icon('close', 13)}</button>
            </div>
            <div class="eux-modal-body">${bodyHtml}</div>
            <div class="eux-modal-footer"></div>
        `;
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
                bodyHtml: `<p style="margin:0;line-height:1.45;">${escapeHtml(message)}</p>`,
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
        version: '2.1.0',
        config,
        DEFAULT_CONFIG,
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
})();

/**
 * Enhanced SwarmUI UX — Bilingual EN + RU for the whole SwarmUI interface.
 * Concept: the English original stays visible, a hand-written Russian translation is added right beside it
 * (inline after short labels; a separate paragraph under long help texts / popovers / title tooltips).
 * Non-destructive: native text nodes are never replaced, only <span class="eux-bi-ru"> children are appended.
 * Dictionary: window.EUX_BI_DICT_TSV (Assets/enhanced_ux_bilingual_dict.js, loaded just before this file).
 * Strings missing from the dictionary are left untouched (graceful degradation).
 * Performance: scoped, debounced MutationObserver (childList only); only added subtrees are processed,
 * never a full-document scan on every mutation. title/placeholder attributes are handled lazily on hover/focus.
 */
(function () {
    'use strict';
    const UX = window.SwarmEnhancedUX;
    let toolbarReady = false;
    if (!UX) return;

    // ------------------------------------------------------------------ dictionary
    const DICT = new Map();
    const DICT_CI = new Map();
    (function loadDict() {
        const tsv = window.EUX_BI_DICT_TSV || '';
        for (const line of tsv.split('\n')) {
            if (!line || line.charCodeAt(0) === 35) continue; // '#'
            const i = line.indexOf('\t');
            if (i <= 0) continue;
            const k = norm(line.slice(0, i));
            const v = line.slice(i + 1).trim();
            if (!k || !v) continue;
            DICT.set(k, v);
            const lk = k.toLowerCase();
            if (!DICT_CI.has(lk)) DICT_CI.set(lk, v);
        }
    })();

    /** Show only the additional part when Russian translation repeats the English name. */
    function displayRu(en, ru) {
        if (!en || !ru) return ru;
        const r = norm(ru);
        const variants = [norm(en)];
        const stripped = norm(String(en).replace(/^[^A-Za-z0-9\[('"<]+/u, ''));
        if (stripped && stripped !== variants[0]) variants.push(stripped);
        for (const e of variants) {
            if (!e || !r.toLowerCase().startsWith(e.toLowerCase())) continue;
            const rest = r.slice(e.length);
            if (rest && /^[\s:(,–—-]/.test(rest)) {
                const suffix = rest.trim();
                if (suffix && suffix !== ':' && suffix !== '-') return suffix;
            }
        }
        return ru;
    }

    function norm(s) {
        return String(s == null ? '' : s).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    }

    function lookup(en) {
        if (!en) return null;
        let v = DICT.get(en);
        if (v) return v;
        v = DICT_CI.get(en.toLowerCase());
        return v || null;
    }

    /** Translate an English UI string; returns {ru, suffix} or null. Handles trailing ':' and a few dynamic labels. */
    function translateText(raw) {
        const s = norm(raw);
        if (!s || s.length > 4000) return null;
        if (!/[A-Za-z]{2}/.test(s)) return null;
        let ru = lookup(s);
        if (ru) return { ru: ru, en: s };
        // trailing colon / question mark kept
        const m = s.match(/^(.*?)(\s*[:?…]+)$/);
        if (m) {
            ru = lookup(m[1].trim());
            if (ru) return { ru: ru + m[2].trim(), en: s };
        }
        // leading dash (syntax autocomplete descriptions: "- Select from ...")
        const dsh = s.match(/^(-\s+)(.+)$/);
        if (dsh) {
            ru = lookup(dsh[2]);
            if (ru) return { ru: dsh[1] + ru, en: s };
        }
        // leading bullet
        const b = s.match(/^([•·]\s*)(.+)$/);
        if (b) {
            ru = lookup(b[2]);
            if (ru) return { ru: b[1] + ru, en: s };
        }
        // Dynamic header "Resolution: 1:1 (1024x1024)" -> handled specially (label-only insertion)
        const r = s.match(/^Resolution:\s*(.+)$/);
        if (r) { const base = lookup('Resolution'); if (base) return { ru: base, en: s, labelOnly: 'Resolution' }; }
        // Leading emoji / symbol prefix (e.g. "🪄 Enhance Prompt"): translate the text, keep the icon
        const ic = s.match(/^([^A-Za-z0-9\s\[\("'<]{1,4}\uFE0F?\s*)(.+)$/u);
        if (ic) {
            const inner = translateText(ic[2]);
            if (inner && !inner.labelOnly) return { ru: inner.ru, en: s, iconPrefix: ic[1] };
        }
        // Dynamic: "Save 3" (settings save counter)
        const sv = s.match(/^Save (\d+)$/);
        if (sv) return { ru: 'Сохранить ' + sv[1], en: s };
        // Dynamic: "Reset to default (value)"
        const rd = s.match(/^Reset to default \((.*)\)$/);
        if (rd) return { ru: 'Сбросить по умолчанию (' + rd[1] + ')', en: s };
        return null;
    }

    const SKIP_CLOSEST = 'script, style, textarea, select, option, code, pre, svg, .eux-bi-ru, .eux-bi-en, ' +
        '[id^="eux-"], [id^="esux-"], [id^="esux_"], .model-block, .model-list, .browser-list-entry, ' +
        '.preset-block, .autocomplete-dropdown, .ui-autocomplete, .select2-container, .log-data, #server_logs_container, ' +
        '.current-image-data .param_view:not(.param_view_name), .toast-body, ' +
        '.image_fullview_modal_close'; // v2.6.0: keep "1/0 [Close]" in the image viewer original English
    // Classes the extension puts on native SwarmUI containers (not extension-owned UI).
    const NATIVE_MODIFIER = new Set(['eux-groups-flex', 'esux-comfy-theme', 'esux-perf-mode', 'esux-fast-delete',
        'eux-lang-ru', 'eux-lang-en', 'esux-paste-rail-target', 'esux-current-model-framed', 'esux-current-model-cell',
        'esux-sidebar-bottom-framed', 'esux-prompt-toolbar', 'esux-toolbar-freed']);

    function inExtensionUI(el) {
        for (let p = el; p && p.nodeType === 1; p = p.parentElement) {
            for (const c of p.classList) {
                if (/^(eux|esux)[-_]/.test(c) && !NATIVE_MODIFIER.has(c)) return true;
            }
        }
        return false;
    }

    function isSkipped(el) {
        if (!el || el.nodeType !== 1) return true;
        if (el.closest(SKIP_CLOSEST)) return true;
        return inExtensionUI(el);
    }

    function isBlockLevel(el) {
        if (el.classList.contains('sui-popover') || el.closest('.sui-popover')) return true;
        if (el.matches('p, li, td, dd, div, h1, h2, h3, h4, h5, h6, blockquote')) return true;
        return false;
    }

    /** English source text of an element (prefers SwarmUI's data-pretranslated when the built-in translator replaced it). */
    function englishOf(el) {
        if (el.dataset && el.dataset.pretranslated) return el.dataset.pretranslated;
        let s = '';
        for (const n of el.childNodes) {
            if (n.nodeType === 3) s += n.nodeValue;
            else if (n.nodeType === 1) {
                if (n.classList.contains('eux-bi-ru')) continue;
                if (n.tagName === 'BR') { s += ' '; continue; }
                if (n.matches('input, button, select, svg, img, .auto-input-qbutton, .auto-input-toggle, .header-label-spacer, .header-label-counter')) continue;
                s += englishOf(n) + ' ';
            }
        }
        return s;
    }

    function ownRu(el) {
        for (const c of el.children) if (c.classList && c.classList.contains('eux-bi-ru') && c.dataset.euxSwarm === '1') return c;
        return null;
    }

    /** Header like "Resolution: 1:1 (1024x1024)": put RU right after the label word, before ": value". */
    function insertLabelRu(el, label, ru) {
        for (const n of el.childNodes) {
            if (n.nodeType !== 3) continue;
            const v = n.nodeValue;
            const idx = v.indexOf(label);
            if (idx < 0) continue;
            const after = v.slice(idx + label.length);
            if (!/^\s*:/.test(after)) continue;
            const nx = n.nextSibling;
            if (nx && nx.nodeType === 1 && nx.classList.contains('eux-bi-ru')) return true;
            const tail = n.splitText(idx + label.length);
            const sp = document.createElement('span');
            sp.className = 'eux-bi-ru eux-bi-swarm';
            sp.dataset.euxSwarm = '1';
            sp.dataset.euxRu = ru;
            sp.textContent = ru;
            el.insertBefore(sp, tail);
            return true;
        }
        return false;
    }

    function applyToElement(el) {
        if (isSkipped(el)) return;
        // If this element contains translatable descendants, handle those instead (avoid double labels).
        if (el.querySelector('.translate, .auto-input-name, .header-label, .param_view_name')) {
            // but still allow containers whose only text is direct
        }
        const src = englishOf(el);
        const t = translateText(src);
        const cur = ownRu(el);
        if (el.querySelector('.translate')) { if (cur) cur.remove(); return; }
        if (!t || norm(t.ru).toLowerCase() === norm(t.en).toLowerCase()) { if (cur) cur.remove(); return; }
        const block = norm(src).length > 45 || (isBlockLevel(el) && norm(src).length > 45);
        if (t.labelOnly) {
            if (insertLabelRu(el, t.labelOnly, t.ru)) return;
        }
        if (cur) {
            if (cur.dataset.euxRu !== t.ru) { cur.dataset.euxRu = t.ru; cur.textContent = displayRu(src, t.ru); }
            cur.classList.toggle('eux-bi-ru-block', block);
            return;
        }
        // don't duplicate if an older bilingual span (v2 label map) is already present
        if (el.querySelector(':scope > .eux-bi-ru')) return;
        const sp = document.createElement('span');
        sp.className = 'eux-bi-ru eux-bi-swarm' + (block ? ' eux-bi-ru-block' : '');
        sp.dataset.euxSwarm = '1';
        sp.dataset.euxRu = t.ru;
        sp.textContent = displayRu(src, t.ru);
        el.appendChild(sp);
    }

    const CANDIDATE = '.translate, .auto-input-name, .header-label, .param_view_name, .nav-link, button, .basic-button, ' +
        'label, .modal-title, th, legend, summary, h1, h2, h3, h4, h5, h6, .dropdown-item, a.dropdown-item, ' +
        '.auto-video-frames-unit, .input-group-header, .settings-group .header-label, ' +
        '.sui_popover_model_button, .card-header, .card-text, .form-check-label, .section-header, ' +
        '.sharpsplat-accordion-header, .sharpsplat-settings-label, .sharpsplat-camera-group-label, .sharpsplat-hint, ' +
        '.model-browser-info-title, .model-browser-featured-group-header, .upload-text, .upload-or, .text-center, .sui_popover_model_button .parens, .magicprompt.prompt-settings-panel .setting-description';

    function collect(scope, out) {
        if (scope.nodeType !== 1 && scope.nodeType !== 9 && scope.nodeType !== 11) return;
        if (scope.nodeType === 1 && scope.matches(CANDIDATE)) out.push(scope);
        scope.querySelectorAll(CANDIDATE).forEach(e => out.push(e));
    }

    function processList(list) {
        // Prefer innermost candidates: a container that holds another candidate is only translated
        // when it has its own direct text (and no nested .translate that carries the text).
        for (const el of list) {
            if (!el.isConnected) continue;
            if (el.querySelector(CANDIDATE)) {
                let direct = '';
                for (const n of el.childNodes) if (n.nodeType === 3) direct += n.nodeValue;
                if (!norm(direct)) continue;
                if (el.querySelector('.translate')) continue;
            }
            applyToElement(el);
        }
        // Translator may wrap text into inner .translate later; drop stale labels on such containers.
        for (const el of list) {
            if (!el.isConnected) continue;
            const cur = ownRu(el);
            if (cur && cur.dataset.euxBare !== '1' && el.querySelector('.translate')) cur.remove();
        }
    }

    // ------------------------------------------------------------------ free text areas (welcome box, top status bar)
    // These are plain text nodes mixed with <b>/<a>, without .translate wrappers: translate each text node and
    // insert the Russian right after it (inline), so links and bold parts keep working.
    const FREE_TEXT_ROOTS = '#top_status_bar';
    function applyFreeText() {
        const ru = UX.config.lang === 'ru';
        document.querySelectorAll(FREE_TEXT_ROOTS).forEach(rootEl => {
            const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
            const nodes = [];
            let n;
            while ((n = walker.nextNode())) nodes.push(n);
            for (const tn of nodes) {
                const par = tn.parentElement;
                if (!par || par.classList.contains('eux-bi-ru')) continue;
                const next = tn.nextSibling;
                const existing = next && next.nodeType === 1 && next.dataset && next.dataset.euxSwarm === '1' ? next : null;
                if (!ru) { if (existing) existing.remove(); continue; }
                const src = norm(tn.nodeValue);
                if (!src || !/[A-Za-z]{2}/.test(src)) { if (existing) existing.remove(); continue; }
                let t = translateText(src);
                let text = t ? t.ru : null;
                if (!text) {
                    const w = src.match(/^Welcome to (SwarmUI .*)$/);
                    if (w) text = 'Добро пожаловать в ' + w[1];
                }
                if (!text || norm(text).toLowerCase() === src.toLowerCase()) { if (existing) existing.remove(); continue; }
                if (existing) { if (existing.dataset.euxRu !== text) { existing.dataset.euxRu = text; existing.textContent = displayRu(src, text); } continue; }
                const sp = document.createElement('span');
                sp.className = 'eux-bi-ru eux-bi-swarm eux-bi-free';
                sp.dataset.euxSwarm = '1';
                sp.dataset.euxRu = text;
                sp.textContent = displayRu(src, text);
                tn.parentNode.insertBefore(sp, tn.nextSibling);
            }
        });
    }

    function apply(root) {
        const ru = UX.config.lang === 'ru';
        document.documentElement.classList.toggle('eux-lang-ru', ru);
        document.documentElement.classList.toggle('eux-lang-en', !ru);
        if (!ru) {
            document.querySelectorAll('.eux-bi-ru[data-eux-swarm="1"]').forEach(x => x.remove());
            applyFreeText();
            if (toolbarReady) updatePromptToolbar();
            return;
        }
        const list = [];
        collect(root && root.querySelectorAll ? root : document, list);
        processList(list);
        applyFreeText();
        applyBareText(root && root.querySelectorAll ? root : document);
        applyOptions();
        applyWelcomeTips();
        cleanupStale();
        if (toolbarReady) updatePromptToolbar();
    }

    function cleanupStale() {
        document.querySelectorAll('.eux-bi-ru[data-eux-swarm="1"]').forEach(sp => {
            const par = sp.parentElement;
            if (par && !sp.classList.contains('eux-bi-free') && sp.dataset.euxBare !== '1' && par.querySelector(':scope > .translate')) sp.remove();
        });
    }

    // ------------------------------------------------------------------ bare text nodes (labels/help lines not wrapped in .translate)
    // Utilities forms ("Model Sub-type:", "Base model:" ...), help paragraphs separated by <br>, extension tables, etc.
    const BARE_ROOTS = '.card-text, .card-body, .card-center-container, .simple-table, .model-downloader-field, .tab-pane';
    const BARE_SKIP = 'script, style, textarea, select, code, pre, svg, .eux-bi-ru, .eux-bi-en, .translate, ' +
        '[id^="eux-"], [id^="esux-"], [id^="esux_"], .model-block, .model-list, .browser-list-entry, .preset-block, ' +
        '.autocomplete-dropdown, .ui-autocomplete, .select2-container, .log-data, #server_logs_container, .toast-body, ' +
        '.current-image-data, #welcome_message, #top_status_bar, .browser-folder-tree, .folder-browser, option, .sui-popover';

    function bareRuAfter(tn) {
        // skip whitespace-only text nodes (e.g. newline+indent between a label and <br>)
        let nx = tn.nextSibling;
        while (nx && nx.nodeType === 3 && !nx.nodeValue.trim()) nx = nx.nextSibling;
        if (nx && nx.nodeType === 1 && nx.classList.contains('eux-bi-ru') && nx.dataset.euxBare === '1') return nx;
        return null;
    }

    function applyBareText(root) {
        const ru = UX.config.lang === 'ru';
        const scope = root && root.querySelectorAll ? root : document;
        const roots = [];
        if (scope.nodeType === 1 && scope.matches(BARE_ROOTS)) roots.push(scope);
        scope.querySelectorAll(BARE_ROOTS).forEach(e => { if (!roots.includes(e)) roots.push(e); });
        const seen = new Set();
        for (const r of roots) {
            const walker = document.createTreeWalker(r, NodeFilter.SHOW_TEXT);
            let tn;
            while ((tn = walker.nextNode())) {
                if (seen.has(tn)) continue;
                seen.add(tn);
                const par = tn.parentElement;
                if (!par) continue;
                const existing = bareRuAfter(tn);
                if (!ru) { if (existing) existing.remove(); continue; }
                if (par.closest(BARE_SKIP) || inExtensionUI(par)) continue;
                if (par.closest('.translate') && par.closest('.translate').querySelector('.eux-bi-ru')) continue;
                if (par.classList.contains('translate')) continue;
                const src = norm(tn.nodeValue);
                if (!src || src.length < 2 || !/[A-Za-z]{2}/.test(src)) continue;
                if (par.matches(CANDIDATE) && ownRu(par)) continue;
                const t = translateText(src);
                if (!t) continue;
                if (norm(t.ru).toLowerCase() === src.toLowerCase()) continue;
                if (src.length <= 4 && !par.closest('.simple-table, .card-text, .card-center-container')) continue;
                const block = src.length > 45;
                if (existing) {
                    if (existing.dataset.euxRu !== t.ru) { existing.dataset.euxRu = t.ru; existing.textContent = displayRu(src, t.ru); }
                    existing.classList.toggle('eux-bi-ru-block', block);
                    continue;
                }
                const sp = document.createElement('span');
                sp.className = 'eux-bi-ru eux-bi-swarm' + (block ? ' eux-bi-ru-block' : '');
                sp.dataset.euxSwarm = '1';
                sp.dataset.euxBare = '1';
                sp.dataset.euxRu = t.ru;
                sp.textContent = displayRu(src, t.ru);
                tn.parentNode.insertBefore(sp, tn.nextSibling);
            }
        }
    }

    // ------------------------------------------------------------------ prompt toolbar (existing DOM stays in place) + Vision header
    const PROMPT_TIPS = {
        pe: 'PE Enhance (Prompt Enhancer)\nRewrites the prompt using the model\'s text encoder through ComfyUI, without an external LLM or starting image generation. Use Undo to revert.\nUnlike Enhance Prompt (MagicPrompt), which sends the prompt to an external LLM and invents a random prompt if the field is empty.\n\n— Улучшить промпт (Prompt Enhancer, PE): переписывает текст в поле промпта с помощью текстового энкодера модели через ComfyUI, без внешнего LLM и без запуска генерации. Отмена — кнопкой Undo.\n\nОтличается от «Enhance Prompt» (MagicPrompt): та кнопка отправляет промпт во внешнюю LLM (Ollama, OpenRouter и т. п.), а при пустом поле сначала придумывает случайный промпт.',
        undo: 'Undo enhancement (Ctrl+Z).\n\n— Отменить улучшение промпта, сделанное кнопкой PE Enhance (Ctrl+Z).',
        mpEnhance: 'Enhance Prompt (MagicPrompt)\nSends the prompt to an external LLM (Ollama, OpenRouter, OpenAI, etc.) with the instruction selected under the gear, and replaces the prompt with its answer. If the field is empty, it invents a random prompt first.\nUnlike PE Enhance, which works through the model\'s text encoder in ComfyUI without an external LLM.\n\n— Улучшить промпт: отправляет текст промпта во внешнюю LLM (Ollama, OpenRouter, OpenAI и т. п.) с выбранной инструкцией и заменяет промпт её ответом. Если поле пустое, сначала придумывает случайный промпт.\n\nОтличается от «PE Enhance»: PE работает через текстовый энкодер модели в ComfyUI, без внешней LLM.',
        mpVision: 'Magic Vision\nSends the current generated image to a vision-capable LLM and replaces the prompt with its description.\n\n— Описать изображение: отправляет текущее сгенерированное изображение в LLM со зрением (vision) и записывает её описание в поле промпта.',
        mpSettings: 'Feature Settings\nChoose the instructions used by Enhance Prompt and Magic Vision.\n\n— Настройки MagicPrompt: выбор инструкций для кнопок Enhance Prompt и Magic Vision.'
    };
    function setPromptTip(el, text) {
        if (!el) return;
        if (UX.config.lang !== 'ru') text = String(text).split('\n\n—')[0];
        if (el.getAttribute('title') !== text) el.setAttribute('title', text);
        if (el.dataset.euxTitleOrig !== text) el.dataset.euxTitleOrig = text;
        if (el.dataset.euxTitleBi !== text) el.dataset.euxTitleBi = text;
    }
    const promptBound = new WeakSet();
    const promptObserved = new WeakSet();
    let promptResize = null;
    let promptFrame = 0;

    function placePromptButtons() {
        const pe = document.querySelector('#alt_prompt_region .pe-enhance-bar');
        const mp = document.querySelector('#alt_prompt_region .magicprompt.prompt-buttons-container');
        if (mp) {
            const parent = mp.offsetParent || mp.parentElement;
            if (parent && (!pe || pe.offsetParent)) {
                const pr = parent.getBoundingClientRect();
                if (pr.width > 0) {
                    const scaleX = parent.offsetWidth ? pr.width / parent.offsetWidth : 1;
                    const scaleY = parent.offsetHeight ? pr.height / parent.offsetHeight : 1;
                    const originX = pr.left + (parseFloat(getComputedStyle(parent).borderLeftWidth) || 0) * scaleX - parent.scrollLeft * scaleX;
                    const originY = pr.top + (parseFloat(getComputedStyle(parent).borderTopWidth) || 0) * scaleY - parent.scrollTop * scaleY;
                    let left, top;
                    if (pe) {
                        const b = pe.getBoundingClientRect();
                        left = (b.right - originX) / scaleX + 6;
                        top = ((b.top + b.bottom) / 2 - originY) / scaleY;
                    } else {
                        const box = document.getElementById('alt_prompt_textbox');
                        if (box) {
                            const b = box.getBoundingClientRect();
                            left = (b.left - originX) / scaleX + 2;
                            top = (b.top - originY) / scaleY - 17;
                        }
                    }
                    if (left !== undefined) {
                        const l = left.toFixed(1) + 'px';
                        const t = top.toFixed(1) + 'px';
                        if (mp.style.getPropertyValue('--prompt-mp-left') !== l) mp.style.setProperty('--prompt-mp-left', l);
                        if (mp.style.getPropertyValue('--prompt-mp-top') !== t) mp.style.setProperty('--prompt-mp-top', t);
                    }
                }
            }
        }
        const vh = document.querySelector('.magicprompt #vision_section .section-header');
        if (vh && vh.offsetHeight) {
            const section = document.getElementById('vision_section');
            const h = vh.offsetHeight + 'px';
            if (section.style.getPropertyValue('--vision-header-height') !== h) section.style.setProperty('--vision-header-height', h);
        }
    }
    function queuePromptPlacement() {
        if (promptFrame) return;
        promptFrame = requestAnimationFrame(() => {
            promptFrame = 0;
            placePromptButtons();
        });
    }
    function fixPromptSettingsPosition() {
        const panel = document.querySelector('.magicprompt.prompt-settings-panel');
        const gear = document.querySelector('.magicprompt.prompt-settings-button');
        if (!panel || !gear || panel.style.display !== 'block') return;
        const g = gear.getBoundingClientRect();
        const w = panel.offsetWidth;
        const h = panel.offsetHeight;
        const left = Math.max(8, Math.min(g.left, window.innerWidth - w - 8));
        panel.style.left = left + 'px';
        panel.style.right = 'auto';
        if (window.innerHeight - g.bottom - 10 >= h) {
            panel.style.top = (g.bottom + 6) + 'px';
            panel.style.bottom = '';
        } else {
            panel.style.bottom = Math.max(8, window.innerHeight - g.top + 6) + 'px';
            panel.style.top = '';
        }
    }
    function updatePromptSettings() {
        const panel = document.querySelector('.magicprompt.prompt-settings-panel');
        if (!panel) return;
        const close = panel.querySelector('.panel-close-btn');
        setPromptTip(close, 'Close');
        if (close && !close.hasAttribute('aria-label')) close.setAttribute('aria-label', 'Close');
        const tips = [
            ['#enhance-prompt-select', 'Choose which instruction set to use when enhancing prompts', 'Выберите набор инструкций, по которым будет улучшаться промпт'],
            ['#magic-vision-select', 'Choose which instruction set to use for image analysis', 'Выберите набор инструкций для анализа изображения']
        ];
        for (const [sel, en, ru] of tips) setPromptTip(panel.querySelector(sel), (UX.config.lang === 'ru' ? en + '\n\n— ' + ru : en));
        if (UX.config.lang === 'ru') {
            for (const d of panel.querySelectorAll('.setting-description, label, h3')) applyToElement(d);
            applyOptions();
        }
    }
    function updatePromptToolbar() {
        if (!promptResize && window.ResizeObserver) promptResize = new ResizeObserver(queuePromptPlacement);
        const buttons = document.querySelectorAll('#alt_prompt_region .pe-enhance-button, #alt_prompt_region .magicprompt.prompt-buttons-container .prompt-button');
        for (const btn of buttons) {
            const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT);
            let n;
            while ((n = walker.nextNode())) {
                if (n.parentElement && n.parentElement.closest('.eux-bi-ru')) continue;
                if (!n.nodeValue.trim()) continue;
                const cleaned = n.nodeValue.replace(/^\s*(?:[\u2728\u{1FA84}\u{1F441}\u{1F440}]\uFE0F?\s*)+/u, '');
                if (cleaned !== n.nodeValue) n.nodeValue = cleaned;
                break;
            }
        }
        for (const undo of document.querySelectorAll('#alt_prompt_region .pe-undo-button')) {
            for (const n of undo.childNodes) {
                if (n.nodeType === 3 && n.nodeValue.trim() === '↶') {
                    n.nodeValue = 'Undo';
                    if (UX.config.lang === 'ru') applyToElement(undo);
                }
            }
            setPromptTip(undo, PROMPT_TIPS.undo);
        }
        for (const gear of document.querySelectorAll('#alt_prompt_region .magicprompt.prompt-settings-button')) {
            for (const n of gear.childNodes) {
                if (n.nodeType === 3 && n.nodeValue.includes('\u2699\uFE0F')) n.nodeValue = '\u2699';
            }
            setPromptTip(gear, PROMPT_TIPS.mpSettings);
            if (gear.getAttribute('aria-label') !== (UX.config.lang === 'ru' ? 'Feature Settings / Настройки функций' : 'Feature Settings')) gear.setAttribute('aria-label', UX.config.lang === 'ru' ? 'Feature Settings / Настройки функций' : 'Feature Settings');
            if (!promptBound.has(gear)) {
                promptBound.add(gear);
                gear.addEventListener('click', () => {
                    updatePromptSettings();
                    fixPromptSettingsPosition();
                });
            }
        }
        setPromptTip(document.querySelector('#alt_prompt_region .pe-enhance-button'), PROMPT_TIPS.pe);
        for (const btn of document.querySelectorAll('#alt_prompt_region .magicprompt.prompt-buttons-container .prompt-button')) {
            const text = englishOf(btn);
            if (/Magic Vision/i.test(text)) setPromptTip(btn, PROMPT_TIPS.mpVision);
            else if (/Enhance Prompt/i.test(text)) setPromptTip(btn, PROMPT_TIPS.mpEnhance);
            if (UX.config.lang === 'ru' && /Magic Vision|Enhance Prompt/i.test(text)) applyToElement(btn);
        }
        updatePromptSettings();
        for (const el of [
            document.getElementById('alt_prompt_region'),
            document.getElementById('alt_prompt_textbox'),
            document.querySelector('#alt_prompt_region .pe-enhance-bar'),
            document.querySelector('.magicprompt #vision_section .section-header')
        ]) {
            if (el && promptResize && !promptObserved.has(el)) {
                promptObserved.add(el);
                promptResize.observe(el);
            }
        }
        queuePromptPlacement();
        if (stripBrowserTitle) stripBrowserTitle();
    }
    let stripBrowserTitle = null;

    // ------------------------------------------------------------------ select options (dropdown lists)
    const OPTION_SCOPE = '#utilities_tab, #Server-Extensions, #magicprompt, #splatviewer, #wildcardimporter, .magicprompt.prompt-settings-panel';
    function applyOptions() {
        const ru = UX.config.lang === 'ru';
        document.querySelectorAll(OPTION_SCOPE.split(', ').map(x => x + ' option').join(', ')).forEach(op => {
            const cur = op.textContent;
            if (op.dataset.euxOptBi !== undefined && cur === op.dataset.euxOptBi) {
                if (!ru) op.textContent = op.dataset.euxOptOrig;
                return;
            }
            if (!ru) return;
            const src = cur;
            const t = translateText(src);
            if (!t || norm(t.ru).toLowerCase() === norm(src).toLowerCase()) return;
            op.dataset.euxOptOrig = src;
            const shown = displayRu(src, t.ru);
            op.dataset.euxOptBi = src.trim() + (shown !== t.ru ? ' ' : ' / ') + shown;
            op.textContent = op.dataset.euxOptBi;
        });
    }

    // ------------------------------------------------------------------ welcome tips: whole-tip RU paragraph, no inline word injections
    function applyWelcomeTips() {
        const ru = UX.config.lang === 'ru';
        document.querySelectorAll('#welcome_message').forEach(wm => {
            wm.querySelectorAll('.eux-bi-free').forEach(x => x.remove());
            const old = wm.querySelector(':scope > .eux-bi-welcome-ru');
            if (!ru) { if (old) old.remove(); return; }
            const clone = wm.cloneNode(true);
            clone.querySelectorAll('.eux-bi-ru, button').forEach(x => x.remove());
            clone.querySelectorAll('br').forEach(x => x.replaceWith(' '));
            const full = norm(clone.textContent);
            const w = full.match(/^Welcome to (SwarmUI .*?)!\s*(.*)$/);
            const body = w ? w[2] : full;
            const head = w ? 'Добро пожаловать в ' + w[1] + '!' : '';
            let bodyRu = body ? lookup(body) : null;
            if (!bodyRu && body) {
                const parts = body.split(/(?<=[.!?])\s+/);
                const tr = parts.map(x => lookup(x));
                if (parts.length > 1 && tr.every(Boolean)) bodyRu = tr.join(' ');
            }
            let tipRu = null;
            if (bodyRu || !body) tipRu = (head + (bodyRu ? ' ' + bodyRu : '')).trim();
            if (!tipRu) { if (old) old.remove(); return; }
            if (old) { if (old.textContent !== tipRu) old.textContent = tipRu; return; }
            const d = document.createElement('div');
            d.className = 'eux-bi-ru eux-bi-welcome-ru';
            d.dataset.euxSwarm = '1';
            d.textContent = tipRu;
            const btns = wm.querySelector('button');
            if (btns) wm.insertBefore(d, btns); else wm.appendChild(d);
        });
    }

    // ------------------------------------------------------------------ title / placeholder (lazy, on hover/focus)
    const PH_SHORT = {
        'Filter by filename': 'Фильтр по имени'
    };
    function applyPlaceholder(el) {
        if (!el || UX.config.lang !== 'ru') return;
        const cur = el.getAttribute('placeholder');
        if (cur == null) return;
        if (cur === el.dataset.euxPhBi) return;
        // placeholder changed by SwarmUI (or first time): treat current value as the English source
        const src = (el.dataset.pretranslated_placeholder && cur === el.placeholder && !el.dataset.euxPhOrig) ? el.dataset.pretranslated_placeholder : cur;
        const base = norm(src.split(' / ')[0]) === norm(src) ? src : src;
        const t = translateText(base);
        if (!t) return;
        const ruText = PH_SHORT[norm(base)] || t.ru;
        if (norm(ruText).toLowerCase() === norm(base).toLowerCase()) return;
        const bi = base + ' / ' + ruText;
        el.dataset.euxPhOrig = base;
        el.dataset.euxPhBi = bi;
        el.setAttribute('placeholder', bi);
    }
    function refreshPlaceholders() {
        if (UX.config.lang !== 'ru') return;
        document.querySelectorAll('[placeholder]').forEach(el => {
            if (el.closest('[id^="eux-"], [id^="esux-"], [id^="esux_"]') || inExtensionUI(el)) return;
            applyPlaceholder(el);
        });
    }

    function handleAttr(el) {
        if (!el || el.nodeType !== 1 || UX.config.lang !== 'ru') return;
        if (el.closest('[id^="eux-"], [id^="esux-"], [id^="esux_"]') || inExtensionUI(el)) return;
        if (el.hasAttribute('title')) {
            const orig = el.dataset.euxTitleOrig;
            const cur = el.getAttribute('title');
            if (orig === undefined || (cur !== orig && cur !== el.dataset.euxTitleBi)) {
                const src = el.dataset.pretranslated_title || cur;
                const t = translateText(src);
                if (t && norm(t.ru) !== norm(t.en)) {
                    const bi = src + '\n\n— ' + t.ru;
                    el.dataset.euxTitleOrig = cur;
                    el.dataset.euxTitleBi = bi;
                    el.setAttribute('title', bi);
                }
            }
        }
        if (el.hasAttribute('placeholder')) {
            applyPlaceholder(el);
        }
    }
    function onHover(e) {
        const t = e.target;
        if (!t || typeof t.closest !== 'function') return;
        const el = t.closest('[title], [placeholder]');
        if (el) handleAttr(el);
        // titles can sit on ancestors (e.g. wrapper spans)
        let p = el ? el.parentElement : t;
        for (let i = 0; p && i < 3; i++, p = p.parentElement) if (p.hasAttribute && p.hasAttribute('title')) handleAttr(p);
    }


    // ------------------------------------------------------------------ v2.6.0: rich help popovers without .translate wrappers
    // (e.g. the Workspaces "?" help: <b> labels, text and <br>-separated lines). Each <br>-separated line gets its
    // Russian translation as a block right under it; "Label: text" lines are translated label and text separately.
    function translateRichHelp(pop) {
        if (!pop || UX.config.lang !== 'ru') return;
        if (pop.querySelector('.translate')) return;
        if (pop.querySelector('.eux-bi-ru[data-eux-rich="1"]')) return;
        if (!pop.matches('.sui-info-popover')) return;
        const lines = [[]];
        for (const n of Array.from(pop.childNodes)) {
            if (n.nodeType === 1 && n.tagName === 'BR') { lines.push([]); continue; }
            lines[lines.length - 1].push(n);
        }
        for (const line of lines) {
            if (!line.length) continue;
            let text = '';
            for (const n of line) {
                if (n.nodeType === 3) text += n.nodeValue;
                else if (n.nodeType === 1 && !n.matches('input, button, select, svg, img')) text += n.textContent;
            }
            text = norm(text);
            if (!text || !/[A-Za-z]{2}/.test(text)) continue;
            let ru = null;
            const whole = translateText(text);
            if (whole) ru = whole.ru;
            else {
                const m = text.match(/^([•·]\s*)?(.{1,40}?:)\s+(.+)$/);
                if (m) {
                    const a = translateText(m[2].replace(/:$/, ''));
                    const b = translateText(m[3]);
                    if (a && b) ru = a.ru + ': ' + b.ru;
                    else if (b) ru = m[2] + ' ' + b.ru;
                }
            }
            if (!ru || norm(ru).toLowerCase() === text.toLowerCase()) continue;
            const sp = document.createElement('span');
            sp.className = 'eux-bi-ru eux-bi-swarm eux-bi-ru-block';
            sp.dataset.euxSwarm = '1';
            sp.dataset.euxRich = '1';
            sp.textContent = ru;
            const last = line[line.length - 1];
            last.parentNode.insertBefore(sp, last.nextSibling);
        }
    }


    // ------------------------------------------------------------------ v2.6.0: image editor right-side layer buttons show EN only; RU goes into the tooltip
    function fixEditorLayerButtons() {
        if (UX.config.lang !== 'ru') return;
        document.querySelectorAll('.image_editor_rightbar .image_editor_newlayer_button').forEach(btn => {
            const ru = btn.querySelector(':scope > .eux-bi-ru');
            if (!ru) return;
            const ruText = norm(ru.dataset.euxRu || ru.textContent);
            if (!ruText) return;
            const base = btn.dataset.euxEdTitleOrig !== undefined ? btn.dataset.euxEdTitleOrig : (btn.getAttribute('title') || '');
            if (btn.dataset.euxEdTitleOrig === undefined) btn.dataset.euxEdTitleOrig = base;
            const want = base.includes(ruText) ? base : (base ? base + '\n\n— ' + ruText : ruText);
            if (btn.getAttribute('title') !== want) btn.setAttribute('title', want);
        });
    }

    // ------------------------------------------------------------------ help popovers: translate before showing, keep below the "?" like stock
    function translatePopover(pop) {
        if (!pop || UX.config.lang !== 'ru') return;
        try {
            const list = [];
            collect(pop, list);
            processList(list);
            if (pop.matches(BARE_ROOTS) || pop.querySelector(BARE_ROOTS)) applyBareText(pop);
            // description blocks inside popovers: .translate spans / safe-html-only divs
            // native title tooltips of menu items (e.g. the "+" prompt menu) and the search placeholder: translate before display
            pop.querySelectorAll('[title]').forEach(el => handleAttr(el));
            pop.querySelectorAll('[placeholder]').forEach(el => applyPlaceholder(el));
            pop.querySelectorAll('.translate, .safe-html-only').forEach(el => {
                if (el.querySelector('.translate')) return;
                if (el.classList.contains('safe-html-only') && el.parentElement && el.parentElement.classList.contains('translate') && ownRu(el.parentElement)) return;
                applyToElement(el);
            });
            translateRichHelp(pop);
        } catch (err) { console.error('[EnhancedUX bilingual popover]', err); }
    }

    function popoverIsVisible(pop) {
        return pop && (pop.classList.contains('sui-popover-visible') || pop.dataset.visible === 'true');
    }

    /** Keep the popover below the anchor (anchorY). If it doesn't fit, limit its height and scroll inside instead of flipping above. */
    function keepBelow(pop, anchorY) {
        if (!popoverIsVisible(pop) || typeof anchorY !== 'number' || isNaN(anchorY)) return;
        pop.style.maxHeight = '';
        pop.style.overflowY = '';
        const vh = window.innerHeight;
        const h = pop.offsetHeight;
        const room = vh - anchorY - 8;
        if (h <= room) {
            pop.style.top = anchorY + 'px';
            return;
        }
        if (room >= 120) {
            pop.style.maxHeight = room + 'px';
            pop.style.overflowY = 'auto';
            pop.style.boxSizing = 'border-box';
            pop.style.top = anchorY + 'px';
        }
        // else: too little room below (anchor near bottom) -> leave stock placement
    }

    function installPopoverHooks() {
        if (typeof window.doPopover === 'function' && !window.doPopover.__euxBi) {
            const orig = window.doPopover;
            const wrapped = function (id, e) {
                const pop = document.getElementById('popover_' + id);
                const wasVisible = pop && pop.dataset.visible === 'true';
                if (pop && !wasVisible) translatePopover(pop);
                const res = orig.apply(this, arguments);
                if (pop && !wasVisible && e && e.target && e.target.getBoundingClientRect) {
                    keepBelow(pop, e.target.getBoundingClientRect().bottom + 15);
                }
                return res;
            };
            wrapped.__euxBi = true;
            window.doPopover = wrapped;
        }
        if (typeof window.showPopover === 'function' && !window.showPopover.__euxBi) {
            const orig = window.showPopover;
            const wrapped = function (id, x, y) {
                const pop = document.getElementById('popover_' + id);
                if (pop) translatePopover(pop);
                const res = orig.apply(this, arguments);
                if (pop && typeof y === 'number') keepBelow(pop, y);
                return res;
            };
            wrapped.__euxBi = true;
            window.showPopover = wrapped;
        }
        if (typeof window.doPopoverHover === 'function' && !window.doPopoverHover.__euxBi) {
            const orig = window.doPopoverHover;
            const wrapped = function (id) {
                const pop = document.getElementById('popover_' + id);
                if (pop) translatePopover(pop);
                return orig.apply(this, arguments);
            };
            wrapped.__euxBi = true;
            window.doPopoverHover = wrapped;
        }
        // pre-translate all existing popovers so the first display is bilingual even for other show paths
        const pretranslateAll = () => {
            if (UX.config.lang !== 'ru') return;
            document.querySelectorAll('.sui-info-popover').forEach(translatePopover);
        };
        setTimeout(pretranslateAll, 800);
        setTimeout(pretranslateAll, 3000);
        // popovers created later (param rebuilds): translate as soon as they are added
        const po = new MutationObserver(muts => {
            if (UX.config.lang !== 'ru') return;
            for (const m of muts) for (const n of m.addedNodes) {
                if (n.nodeType !== 1) continue;
                if (n.classList && (n.classList.contains('sui-info-popover') || n.classList.contains('sui-popover'))) translatePopover(n);
                else if (n.querySelector) n.querySelectorAll('.sui-info-popover, .sui-popover').forEach(translatePopover);
                if (n.parentElement) { const anc = n.parentElement.closest('.sui-popover'); if (anc && !anc.__euxBiQueued) { anc.__euxBiQueued = true; setTimeout(() => { anc.__euxBiQueued = false; translatePopover(anc); }, 60); } }
            }
        });
        po.observe(document.body, { childList: true, subtree: true });
    }

    // ------------------------------------------------------------------ browser tab title: keep the original English title
    function installTitleFix() {
        const clean = (t) => {
            const tabs = document.querySelectorAll('#toptablist a, #toptablist .nav-link, #toptablist > li');
            const pairs = [];
            for (const tab of tabs) {
                const full = tab.textContent;
                const clone = tab.cloneNode(true);
                clone.querySelectorAll('.eux-bi-ru').forEach(x => x.remove());
                const en = norm(clone.textContent);
                const f = norm(full);
                if (en && f !== en && f.startsWith(en)) {
                    pairs.push([f, en]);
                    if (full !== f) pairs.push([full, en]);
                }
            }
            pairs.sort((a, b) => b[0].length - a[0].length);
            for (const [full, en] of pairs) {
                if (t.includes(full)) return t.replace(full, en);
            }
            const parts = t.split(' - ');
            if (parts.length < 2) return t;
            const head = norm(parts[0]);
            if (!/[\u0400-\u04FF]/.test(head)) return t;
            // Also handle titles assembled without whitespace, or after the translated span changed.
            for (const tab of tabs) {
                const clone = tab.cloneNode(true);
                clone.querySelectorAll('.eux-bi-ru').forEach(x => x.remove());
                const en = norm(clone.textContent);
                if (!en || !head.startsWith(en)) continue;
                const rest = norm(head.slice(en.length));
                const tr = translateText(en);
                if (tr && rest && (rest === norm(tr.ru) || rest === norm(displayRu(en, tr.ru)))) {
                    parts[0] = en;
                    return parts.join(' - ');
                }
            }
            return t;
        };
        const strip = () => {
            const t = document.title;
            const fixed = clean(t);
            if (fixed !== t) document.title = fixed;
        };
        stripBrowserTitle = strip;
        const target = document.head || document.documentElement;
        new MutationObserver(records => {
            if (records.some(r => {
                const el = r.target.nodeType === 1 ? r.target : r.target.parentElement;
                if (el && el.closest('title')) return true;
                return Array.from(r.addedNodes || []).some(n => n.nodeType === 1 && n.tagName === 'TITLE');
            })) strip();
        }).observe(target, { childList: true, characterData: true, subtree: true });

        // SwarmUI builds the browser title from the active tab's textContent.
        if (typeof window.autoTitle === 'function' && !window.autoTitle.__euxBi) {
            const orig = window.autoTitle;
            const wrapped = function () {
                const result = orig.apply(this, arguments);
                strip();
                return result;
            };
            wrapped.__euxBi = true;
            window.autoTitle = wrapped;
        }
        if (typeof window.setPageTitle === 'function' && !window.setPageTitle.__euxBi) {
            const orig = window.setPageTitle;
            const wrapped = function (value) {
                const args = Array.from(arguments);
                if (typeof value === 'string') args[0] = clean(value);
                const result = orig.apply(this, args);
                strip();
                return result;
            };
            wrapped.__euxBi = true;
            window.setPageTitle = wrapped;
        }
        document.addEventListener('click', () => setTimeout(strip, 50), true);
        setTimeout(strip, 1000);
        strip();
    }

    // ------------------------------------------------------------------ scheduling
    let timer = null;
    const pendingRoots = new Set();

    function flush() {
        timer = null;
        obs.disconnect();
        try {
            if (pendingRoots.has(document)) {
                apply(document);
            } else {
                const list = [];
                for (const r of pendingRoots) if (r.isConnected) collect(r, list);
                if (UX.config.lang === 'ru') processList(list);
                applyFreeText();
                if (pendingRoots.has(document)) { applyBareText(document); }
                else { for (const r of pendingRoots) if (r.isConnected) applyBareText(r); }
                applyOptions();
                applyWelcomeTips();
                cleanupStale();
                if (toolbarReady) updatePromptToolbar();
            }
        } catch (err) {
            console.error('[EnhancedUX bilingual]', err);
        } finally {
            pendingRoots.clear();
            observe();
        }
    }

    function schedule(root) {
        pendingRoots.add(root || document);
        if (timer) return;
        timer = setTimeout(flush, 250);
    }

    const obs = new MutationObserver(muts => {
        for (const m of muts) {
            if (m.type === 'characterData') {
                const p = m.target.parentElement;
                if (p && !p.classList.contains('eux-bi-ru')) schedule(p);
                continue;
            }
            for (const n of m.addedNodes) {
                if (n.nodeType === 1) {
                    if (n.classList.contains('eux-bi-ru')) continue;
                    schedule(n);
                    // innerHTML rewrites (e.g. SwarmUI's translator wrapping text) can leave a stale label on the parent
                    if (m.target.nodeType === 1 && m.target !== n) schedule(m.target);
                } else if (n.nodeType === 3 && m.target.nodeType === 1) {
                    schedule(m.target);
                }
            }
            if (m.removedNodes && m.removedNodes.length && m.target.nodeType === 1 && m.target.closest && m.target.closest('.header-label, .auto-input-name')) {
                schedule(m.target);
            }
        }
    });

    const observe = () => obs.observe(document.body, { childList: true, subtree: true, characterData: true });

    function injectStyle() {
        if (document.getElementById('eux-bi-style')) return;
        const st = document.createElement('style');
        st.id = 'eux-bi-style';
        st.textContent =
            '.eux-bi-ru.eux-bi-swarm{margin-left:0.35em;font-size:0.86em;opacity:0.68;font-weight:400;white-space:normal;}' +
            '.eux-bi-ru.eux-bi-ru-block{display:block;margin:0.35em 0 0.1em 0;padding-top:0.3em;border-top:1px dashed color-mix(in srgb, currentColor 35%, transparent);opacity:0.85;line-height:1.35;}' +
            '.nav-link .eux-bi-ru.eux-bi-swarm{font-size:0.8em;}' +
            '.eux-bi-free{margin-left:0.3em;margin-right:0.15em;}' +
            '#welcome_message .eux-bi-free{opacity:0.75;}' +
            '.param_view_name .eux-bi-ru.eux-bi-swarm{margin-left:0.3em;}' +
            'html.eux-lang-en .eux-bi-ru[data-eux-swarm="1"]{display:none;}';
        document.head.appendChild(st);
    }

    UX.onReady(() => {
        injectStyle();
        apply(document);
        observe();
        document.addEventListener('mouseover', onHover, { capture: true, passive: true });
        document.addEventListener('focusin', onHover, { capture: true, passive: true });
        // placeholders visible without hover; SwarmUI sets some placeholders later (negative prompt box), so re-check a few times
        refreshPlaceholders();
        [500, 1500, 3000, 6000].forEach(ms => setTimeout(refreshPlaceholders, ms));
        setInterval(refreshPlaceholders, 2500);
        installPopoverHooks();
        installTitleFix();
        fixEditorLayerButtons();
        setInterval(fixEditorLayerButtons, 1500);
        toolbarReady = true;
        updatePromptToolbar();
        window.addEventListener('resize', queuePromptPlacement);
        setInterval(() => {
            const missing = Array.from(document.querySelectorAll('#alt_prompt_region .magicprompt.prompt-buttons-container .prompt-button, #alt_prompt_region .pe-enhance-button')).some(b => {
                const t = englishOf(b);
                return /^[^A-Za-z0-9]/.test(t.trim()) ||
                    (UX.config.lang === 'ru' && /^(Enhance Prompt|Magic Vision|PE Enhance)$/.test(t.trim()) && !b.querySelector('.eux-bi-ru')) ||
                    (b.hasAttribute('title') && b.title !== PROMPT_TIPS.pe && b.title !== PROMPT_TIPS.mpEnhance && b.title !== PROMPT_TIPS.mpVision);
            });
            if (missing) updatePromptToolbar();
            placePromptButtons();
            if (stripBrowserTitle) stripBrowserTitle();
        }, 1000);
    });
    UX.onConfigChange(() => {
        schedule(document);
        setTimeout(refreshPlaceholders, 300);
    });
    UX.applyBilingual = () => apply(document);
    UX.bilingualDictSize = DICT.size;
})();

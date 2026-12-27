/**
 * Enhanced SwarmUI UX — Bilingual EN + subtle RU labels.
 * Non-destructive: only appends <span class="eux-bi-ru"> children; native text nodes are never changed.
 * Performance-hardened: filters MutationRecords and debounces updates so DOM churn never stalls scrolling.
 */
(function () {
    'use strict';
    const UX = window.SwarmEnhancedUX;
    if (!UX) return;
    const MAP = {
        'Prompt': 'Промпт', 'Negative Prompt': 'Негатив', 'Images': 'Кол-во', 'Steps': 'Шаги',
        'CFG Scale': 'Сила промпта', 'Seed': 'Сид', 'Width': 'Ширина', 'Height': 'Высота',
        'Aspect Ratio': 'Соотношение', 'Sampler': 'Сэмплер', 'Scheduler': 'Планировщик',
        'Model': 'Модель', 'Init Image': 'Исходное фото', 'Init Image Creativity': 'Креативность',
        'Creativity': 'Креативность', 'Refine / Upscale': 'Доработка / апскейл', 'Refiner': 'Доработка',
        'Core Parameters': 'Основные', 'Resolution': 'Разрешение', 'Sampling': 'Сэмплинг',
        'Variation Seed': 'Сид вариации', 'Variation Seed Strength': 'Сила вариации',
        'Advanced Model Addons': 'Доп. модули модели', 'Advanced Sampling': 'Расширенный сэмплинг',
        'Text Encoders': 'Текстовые энкодеры', 'Batch Size': 'Размер пачки',
        'Starred': 'Избранное', 'Image To Video': 'Фото в видео', 'Text To Video': 'Текст в видео',
        'Regional Prompting': 'Региональный промпт', 'Segment Refining': 'Доработка сегментов',
        'Other Fixes': 'Прочие исправления', 'Sigma Shift': 'Сдвиг сигмы',
        'Denoising Strength': 'Сила шумоподавления', 'Clip Stop At Layer': 'Слой остановки CLIP',
        'User Group One': 'Группа 1', 'User Group Two': 'Группа 2', 'User Group Three': 'Группа 3'
    };
    const SELECTOR = '.auto-input-name, .input-group .header-label';

    function primaryText(el) {
        let s = '';
        for (const n of el.childNodes) if (n.nodeType === 3) s += n.nodeValue;
        return s.replace(/\s+/g, ' ').trim();
    }

    function applyToElement(el) {
        if (el.closest('.eux-modal, .eux-popover')) return;
        const tr = MAP[primaryText(el)];
        const existing = el.querySelectorAll(':scope > .eux-bi-ru');
        existing.forEach((x, i) => { if (i > 0) x.remove(); });
        const cur = existing[0];
        if (!tr) { if (cur) cur.remove(); return; }
        if (cur) { if (cur.dataset.euxRu !== tr) { cur.dataset.euxRu = tr; cur.textContent = tr; } return; }
        const sp = document.createElement('span');
        sp.className = 'eux-bi-ru';
        sp.dataset.euxRu = tr;
        sp.textContent = tr;
        el.appendChild(sp);
    }

    function apply(root) {
        const ru = UX.config.lang === 'ru';
        document.documentElement.classList.toggle('eux-lang-ru', ru);
        document.documentElement.classList.toggle('eux-lang-en', !ru);
        if (!ru) return;
        const scope = root && typeof root.querySelectorAll === 'function' ? root : document;
        if (scope !== document && typeof scope.matches === 'function' && scope.matches(SELECTOR)) {
            applyToElement(scope);
        }
        scope.querySelectorAll(SELECTOR).forEach(applyToElement);
    }

    let timer = null;
    const pendingRoots = new Set();

    function flush() {
        timer = null;
        obs.disconnect();
        try {
            if (pendingRoots.has(document)) {
                apply(document);
            } else {
                for (const r of pendingRoots) {
                    if (r.isConnected) apply(r);
                }
            }
        } finally {
            pendingRoots.clear();
            observe();
        }
    }

    function schedule(root) {
        pendingRoots.add(root || document);
        clearTimeout(timer);
        timer = setTimeout(flush, 250);
    }

    const obs = new MutationObserver(muts => {
        if (UX.config.lang !== 'ru') return;
        for (const m of muts) {
            if (!m.addedNodes || m.addedNodes.length === 0) continue;
            for (const n of m.addedNodes) {
                if (n.nodeType !== 1) continue;
                if (n.classList && n.classList.contains('eux-bi-ru')) continue;
                if ((n.matches && n.matches(SELECTOR)) || (n.querySelector && n.querySelector(SELECTOR))) {
                    schedule(n);
                }
            }
        }
    });

    const observe = () => { const target = document.getElementById('main_inputs_area') || document.getElementById('input_sidebar') || document.body; obs.observe(target, { childList: true, subtree: true }); };

    UX.onReady(() => { apply(document); observe(); });
    UX.onConfigChange(() => schedule(document));
    UX.applyBilingual = () => apply(document);
})();

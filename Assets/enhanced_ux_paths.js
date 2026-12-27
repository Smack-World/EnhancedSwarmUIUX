/**
 * Module 1: Smart ComfyUI Paths & Auto-Scan (Server -> Server Configuration -> Paths)
 * - ComfyUI Standard preserves user's ModelRoot and sets ComfyUI subfolders.
 * - SwarmUI Classic resets ModelRoot to "Models" AND sets SwarmUI Classic subfolders.
 * - Auto-Scan reads the actual ModelRoot input value; if missing on disk, offers 1-click "Create Folder & Scan".
 */
(function () {
    'use strict';
    const UX = window.SwarmEnhancedUX;
    if (!UX) return;

    const COMFY_TEMPLATE = {
        'paths.sdmodelfolder': 'checkpoints;diffusion_models;unet',
        'paths.sdlorafolder': 'loras',
        'paths.sdvaefolder': 'vae',
        'paths.sdembeddingfolder': 'embeddings',
        'paths.sdcontrolnetsfolder': 'controlnet;model_patches',
        'paths.sdclipfolder': 'text_encoders;clip',
        'paths.sdclipvisionfolder': 'clip_vision'
    };

    const SWARM_TEMPLATE = {
        'paths.modelroot': 'Models',
        'paths.sdmodelfolder': 'Stable-Diffusion',
        'paths.sdlorafolder': 'Lora',
        'paths.sdvaefolder': 'VAE',
        'paths.sdembeddingfolder': 'Embeddings',
        'paths.sdcontrolnetsfolder': 'controlnet;model_patches',
        'paths.sdclipfolder': 'text_encoders;clip',
        'paths.sdclipvisionfolder': 'clip_vision'
    };

    const HINTS = {
        'paths.sdmodelfolder': 'ComfyUI: checkpoints;diffusion_models;unet',
        'paths.sdlorafolder': 'ComfyUI: loras',
        'paths.sdvaefolder': 'ComfyUI: vae',
        'paths.sdembeddingfolder': 'ComfyUI: embeddings',
        'paths.sdcontrolnetsfolder': 'ComfyUI: controlnet;model_patches',
        'paths.sdclipfolder': 'ComfyUI: text_encoders;clip',
        'paths.sdclipvisionfolder': 'ComfyUI: clip_vision'
    };

    function findSettingInput(key) {
        return document.getElementById('serversettings_' + key)
            || document.querySelector('[id="serversettings_' + key + '" i]');
    }

    function applyMapToInputs(map) {
        let updated = 0;
        for (const [key, val] of Object.entries(map)) {
            const el = findSettingInput(key);
            if (el) {
                el.value = val;
                UX.fireNativeInputChange(el);
                updated++;
            }
        }
        return updated;
    }

    function enhancePathsSection() {
        const container = document.getElementById('server_settings_container');
        if (!container) return;

        const firstInput = findSettingInput('paths.sdmodelfolder');
        if (!firstInput) return;

        if (!container.querySelector('#eux-paths-toolbar')) {
            const groupEl = firstInput.closest('.input-group') || firstInput.closest('.settings-container') || firstInput.parentElement;
            const toolbar = document.createElement('div');
            toolbar.id = 'eux-paths-toolbar';
            toolbar.className = 'eux-paths-bar';

            const renderToolbar = () => {
                toolbar.innerHTML = `
                    <strong class="eux-paths-title">${UX.icon('folder')} ${UX.bi('pathsTitle')}</strong>
                    <button type="button" class="basic-button eux-btn eux-btn-sm" id="eux-paths-comfy">${UX.bi('comfyTemplate')}</button>
                    <button type="button" class="basic-button eux-btn eux-btn-sm" id="eux-paths-swarm">${UX.bi('swarmTemplate')}</button>
                    <button type="button" class="basic-button eux-btn eux-btn-sm" id="eux-paths-scan">${UX.icon('search')} ${UX.bi('autoScan')}</button>
                    <div id="eux-paths-missing-box" class="eux-paths-missing" style="display:none;"></div>
                    <div class="eux-paths-note">${UX.bi('pathsNote')}</div>
                `;

                const missingBox = toolbar.querySelector('#eux-paths-missing-box');
                const hideMissing = () => {
                    if (missingBox) {
                        missingBox.style.display = 'none';
                        missingBox.innerHTML = '';
                    }
                };

                const runScan = async (createIfMissing) => {
                    hideMissing();
                    const rootInput = findSettingInput('paths.modelroot');
                    const rootPath = rootInput ? rootInput.value.trim() : '';
                    try {
                        const data = await UX.apiCall('EnhancedUXScanModelPaths', {
                            rootPath,
                            createIfMissing: !!createIfMissing
                        });

                        if (data && data.missingRoot && !createIfMissing) {
                            const resolved = data.resolvedPath || data.root || rootPath;
                            missingBox.innerHTML = `
                                <span>${UX.escapeHtml(UX.t('scanMissingTitle', { path: resolved }))}</span>
                                <button type="button" class="basic-button eux-btn eux-btn-sm" id="eux-paths-create-scan">${UX.icon('folder')} ${UX.bi('createAndScan')}</button>
                            `;
                            missingBox.style.display = 'flex';
                            missingBox.querySelector('#eux-paths-create-scan')?.addEventListener('click', () => runScan(true));
                            return;
                        }

                        if (data && data.error) {
                            UX.toast(UX.t('scanFail', { err: data.error }), true);
                            return;
                        }

                        if (data && data.recommended) {
                            applyMapToInputs(data.recommended);
                            const count = Array.isArray(data.foundFolders) ? data.foundFolders.length : 0;
                            UX.toast(UX.t(data.createdRoot ? 'scanCreatedSuccess' : 'scanSuccess', { count }));
                        }
                    } catch (err) {
                        UX.toast(UX.t('scanFail', { err: err.message }), true);
                    }
                };

                toolbar.querySelector('#eux-paths-comfy').addEventListener('click', () => {
                    hideMissing();
                    applyMapToInputs(COMFY_TEMPLATE);
                    UX.toast('ComfyUI Standard paths applied. Click Save.');
                });

                toolbar.querySelector('#eux-paths-swarm').addEventListener('click', () => {
                    hideMissing();
                    applyMapToInputs(SWARM_TEMPLATE);
                    UX.toast('SwarmUI Classic paths + ModelRoot ("Models") applied. Click Save.');
                });

                toolbar.querySelector('#eux-paths-scan').addEventListener('click', () => runScan(false));
            };

            renderToolbar();
            UX.onConfigChange(renderToolbar);

            if (groupEl && groupEl.parentElement) {
                const content = groupEl.querySelector('.input-group-content');
                if (content) content.prepend(toolbar);
                else groupEl.prepend(toolbar);
            }
        }

        // Inject flat native-styled ComfyUI path hints cleanly BELOW each path input row
        for (const [key, hintText] of Object.entries(HINTS)) {
            const input = findSettingInput(key);
            if (!input) continue;
            const wrapper = input.closest('.auto-input') || input.parentElement;
            if (!wrapper) continue;
            const next = wrapper.nextElementSibling;
            if (next && next.classList && next.classList.contains('eux-path-hint')) continue;
            const div = document.createElement('div');
            div.className = 'eux-path-hint';
            div.innerHTML = '<code>' + UX.escapeHtml(hintText) + '</code>';
            wrapper.insertAdjacentElement('afterend', div);
        }
    }

    UX.onReady(() => {
        enhancePathsSection();
        let observed = false;
        const attachObserver = () => {
            const serverTab = document.getElementById('server_settings_container');
            if (!serverTab || observed) return false;
            observed = true;
            const obs = new MutationObserver(() => {
                clearTimeout(enhancePathsSection._t);
                enhancePathsSection._t = setTimeout(enhancePathsSection, 220);
            });
            obs.observe(serverTab, { childList: true, subtree: true });
            return true;
        };
        if (!attachObserver()) {
            let tries = 0;
            const iv = setInterval(() => {
                tries++;
                enhancePathsSection();
                if (attachObserver() || tries >= 15) clearInterval(iv);
            }, 1500);
        }
    });
})();

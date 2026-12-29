using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Newtonsoft.Json.Linq;
using SwarmUI.Accounts;
using SwarmUI.Core;
using SwarmUI.Utils;
using SwarmUI.WebAPI;

namespace EnhancedSwarmUIUX;

/// <summary>
/// Enhanced SwarmUI UX — a purely additive SwarmUI extension providing:
/// 1. Smart ComfyUI Paths & Auto-Scan
/// 2. Lightweight On-Demand "Group Active / Ungroup" for Inputs Parameter Groups
/// 3. Always-Ready Multi-Select + Native SwarmUI Delete (Presets & Image History)
/// 4. Hover Preview Zoom (Details List & small thumbnails)
/// 5. Prompt Studio (Split / Float / Pop-out modes, custom sources, offline HTML, update check)
/// 6. Bilingual EN + subtle RU labels
/// 7. Image History "Today / Full library" scope toggle (fast start on large archives)
/// 8. (v2.0.0) Left-sidebar Sampler Presets removed; sampler/scheduler pair groups live in Sampler Chain
/// 9. Model Queue / Scenario Runner (off by default; runs one prompt through a user-ordered list of models)
/// 10. History "Download selected" (multi-select download into a chosen folder)
/// 11. Sampler Chain (off by default; runs one prompt on the current model through editable Sampler + Scheduler pair groups)
///
/// Built strictly on top of SwarmUI by mcmonkeyprojects (https://github.com/mcmonkeyprojects/SwarmUI)
/// with zero patches to SwarmUI core.
/// </summary>
public class EnhancedSwarmUIUXExtension : Extension
{
    /// <inheritdoc/>
    public override void OnPreInit()
    {
        Version = "2.6.0";
        ExtensionAuthor = "Community";
        Description = "Additive UX, ComfyUI Unified Dark Theme & Performance suite for SwarmUI: ComfyUI dark graphite palette, smooth-scroll render containment, optimistic instant image delete, Smart ComfyUI Paths & Auto-Scan, Group Active / Ungroup, Multi-Select Native Delete, Hover Preview Zoom, Bilingual EN/RU labels, and Split/Pop-out Prompt Studio.";
        License = "MIT";
        Tags = ["ui", "ux", "presets", "history", "paths"];

        StyleSheetFiles.Add("Assets/enhanced_ux.css");
        ScriptFiles.Add("Assets/eux_lang.js"); // v2.6.0 language setting: must load before enhanced_ux_core.js
        ScriptFiles.Add("Assets/enhanced_ux_core.js");
        ScriptFiles.Add("Assets/enhanced_ux_paths.js");
        ScriptFiles.Add("Assets/enhanced_ux_trash.js");
        ScriptFiles.Add("Assets/enhanced_ux_preview.js");
        ScriptFiles.Add("Assets/enhanced_ux_groups.js");
        ScriptFiles.Add("Assets/enhanced_ux_bilingual_dict.js");
        ScriptFiles.Add("Assets/enhanced_ux_bilingual.js");
        ScriptFiles.Add("Assets/enhanced_ux_lorapause.js");
        ScriptFiles.Add("Assets/enhanced_ux_promptstudio.js");
        ScriptFiles.Add("Assets/enhanced_ux_perf.js");
        ScriptFiles.Add("Assets/enhanced_ux_historyscope.js");
        ScriptFiles.Add("Assets/enhanced_ux_modelqueue.js");
        ScriptFiles.Add("Assets/enhanced_ux_historydownload.js");
        ScriptFiles.Add("Assets/enhanced_ux_samplerchain.js");
    }

    /// <inheritdoc/>
    public override void OnInit()
    {
        API.RegisterAPICall(EnhancedUXScanModelPaths, false, Permissions.ReadServerSettings);
        Logs.Init("[EnhancedSwarmUIUX] Initialized v2.6.0 (1 WebAPI endpoint registered).");
    }

    // =========================================================================
    // Module 1: Smart ComfyUI Paths & Auto-Scan
    // =========================================================================

    private static readonly (string SettingKey, string[] Candidates, string DefaultComfy)[] PathScanRules =
    [
        ("paths.sdmodelfolder", ["checkpoints", "diffusion_models", "unet", "Stable-Diffusion", "models"], "checkpoints;diffusion_models;unet"),
        ("paths.sdlorafolder", ["loras", "Lora", "LyCORIS"], "loras"),
        ("paths.sdvaefolder", ["vae", "VAE"], "vae"),
        ("paths.sdembeddingfolder", ["embeddings", "Embeddings"], "embeddings"),
        ("paths.sdcontrolnetsfolder", ["controlnet", "model_patches", "ControlNet"], "controlnet;model_patches"),
        ("paths.sdclipfolder", ["text_encoders", "clip", "CLIP"], "text_encoders;clip"),
        ("paths.sdclipvisionfolder", ["clip_vision", "CLIP_Vision"], "clip_vision"),
    ];

    [API.APIDescription("Scans a model root folder and recommends ComfyUI-compatible SwarmUI path settings. Optionally creates the root folder when createIfMissing is true.", "\"recommended\": { ... }")]
    public static Task<JObject> EnhancedUXScanModelPaths(Session session, JObject raw)
    {
        string requestedRoot = raw?["rootPath"]?.ToString()?.Trim();
        bool createIfMissing = raw?["createIfMissing"]?.ToObject<bool>() ?? false;
        string rootPath = string.IsNullOrWhiteSpace(requestedRoot)
            ? Program.ServerSettings.Paths.ActualModelRoot
            : Utilities.CombinePathWithAbsolute(Environment.CurrentDirectory, requestedRoot.Split(';')[0].Trim());

        string fullRoot;
        try
        {
            fullRoot = Path.GetFullPath(rootPath);
        }
        catch (Exception ex)
        {
            return Task.FromResult(new JObject
            {
                ["exists"] = false,
                ["missingRoot"] = false,
                ["error"] = $"Invalid model root path: {ex.Message}"
            });
        }

        bool createdRoot = false;
        if (!Directory.Exists(fullRoot))
        {
            if (createIfMissing)
            {
                try
                {
                    Directory.CreateDirectory(fullRoot);
                    createdRoot = true;
                }
                catch (Exception ex)
                {
                    return Task.FromResult(new JObject
                    {
                        ["exists"] = false,
                        ["missingRoot"] = true,
                        ["root"] = fullRoot,
                        ["resolvedPath"] = fullRoot,
                        ["error"] = $"Failed to create directory: {ex.Message}"
                    });
                }
            }
            else
            {
                return Task.FromResult(new JObject
                {
                    ["exists"] = false,
                    ["missingRoot"] = true,
                    ["root"] = fullRoot,
                    ["resolvedPath"] = fullRoot,
                    ["error"] = $"Directory does not exist: {fullRoot}"
                });
            }
        }

        Dictionary<string, string> existingByLower = new(StringComparer.OrdinalIgnoreCase);
        List<string> foundFolders = [];
        try
        {
            foreach (string dir in Directory.GetDirectories(fullRoot))
            {
                string name = Path.GetFileName(dir);
                if (!string.IsNullOrWhiteSpace(name) && !name.StartsWith('.'))
                {
                    existingByLower[name] = name;
                    foundFolders.Add(name);
                }
            }
        }
        catch (Exception ex)
        {
            return Task.FromResult(new JObject
            {
                ["exists"] = true,
                ["root"] = fullRoot,
                ["error"] = $"Failed to scan directory: {ex.Message}"
            });
        }

        foundFolders.Sort(StringComparer.OrdinalIgnoreCase);

        JObject recommended = new();
        JObject matchedMap = new();
        foreach ((string settingKey, string[] candidates, string defaultComfy) in PathScanRules)
        {
            List<string> matched = [];
            foreach (string cand in candidates)
            {
                if (existingByLower.TryGetValue(cand, out string actualName) && !matched.Contains(actualName, StringComparer.OrdinalIgnoreCase))
                {
                    matched.Add(actualName);
                }
            }

            if (matched.Count > 0)
            {
                recommended[settingKey] = string.Join(';', matched);
                matchedMap[settingKey] = true;
            }
            else
            {
                recommended[settingKey] = defaultComfy;
                matchedMap[settingKey] = false;
            }
        }

        return Task.FromResult(new JObject
        {
            ["exists"] = true,
            ["missingRoot"] = false,
            ["createdRoot"] = createdRoot,
            ["root"] = fullRoot,
            ["resolvedPath"] = fullRoot,
            ["foundFolders"] = new JArray(foundFolders),
            ["recommended"] = recommended,
            ["matched"] = matchedMap
        });
    }
}

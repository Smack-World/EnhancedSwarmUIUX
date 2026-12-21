# EnhancedSwarmUIUX

Lightweight, purely additive UX extension for [SwarmUI](https://github.com/mcmonkeyprojects/SwarmUI) by mcmonkeyprojects.
Zero SwarmUI core patches — it only adds JS/CSS and one small WebAPI endpoint, styled to match the native SwarmUI theme.

## Features
- **Group Active / Ungroup** toggle for image history.
- **Native multi-delete** with a **Select All** toggle.
- **Hover preview zoom** (3–4x).
- **Prompt Studio** — Split view + Pop-out window, works with a custom URL or an offline HTML file.
- **Smart ComfyUI Paths & Auto-Scan** in Server Configuration.

## Installation
**Option A — git (recommended):**
```
cd <SWARMUI_FOLDER>/src/Extensions
git clone https://github.com/Smack-World/EnhancedSwarmUIUX.git EnhancedSwarmUIUX
```
Then restart SwarmUI (it rebuilds automatically, or use *Server → Update and Restart*).

**Option B — automatic:** use [Enhanced_SwarmUI.bat](https://github.com/Smack-World/Enhanced-SwarmUI/releases/latest); it installs and updates this extension for you.

**Option C — zip:** download `EnhancedSwarmUIUX.zip` from [Releases](https://github.com/Smack-World/EnhancedSwarmUIUX/releases/latest) and extract it into `<SWARMUI_FOLDER>/src/Extensions/`.

## Status
This is an initial **v1.0** release. It was deliberately kept small and non-invasive so it does not change how SwarmUI works; minor quirks may exist — please report them in Issues.

---

## RU — кратко
Лёгкое расширение для [SwarmUI](https://github.com/mcmonkeyprojects/SwarmUI) (автор — mcmonkeyprojects). Ядро SwarmUI не изменяется — только дополнительные JS/CSS в родном стиле.

**Возможности:** переключатель «Группировать / Разгруппировать», родное мультиудаление с «Выбрать всё», увеличение превью при наведении (3–4x), Prompt Studio (Split + отдельное окно, свой URL или офлайн-HTML), умные пути ComfyUI и автопоиск.

**Установка:** `git clone https://github.com/Smack-World/EnhancedSwarmUIUX.git` в `<ПАПКА_SWARMUI>/src/Extensions/EnhancedSwarmUIUX` и перезапуск SwarmUI — или автоматически через [Enhanced_SwarmUI.bat](https://github.com/Smack-World/Enhanced-SwarmUI/releases/latest).

**Статус:** первая версия v1.0 — возможны мелкие недочёты, пишите в Issues.

## Credits
- [SwarmUI](https://github.com/mcmonkeyprojects/SwarmUI) — mcmonkeyprojects (MIT)
- [ComfyUI](https://github.com/Comfy-Org/ComfyUI) — Comfy-Org

License: MIT

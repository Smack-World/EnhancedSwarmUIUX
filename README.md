# EnhancedSwarmUIUX v2.6.0

A lightweight, additive extension for [SwarmUI](https://github.com/mcmonkeyprojects/SwarmUI) (by mcmonkeyprojects). It does not patch the SwarmUI core: it only adds its own scripts, styles and one small WebAPI endpoint.

> **Download:** [Latest Release](https://github.com/Smack-World/EnhancedSwarmUIUX/releases/latest)

![EnhancedSwarmUIUX v2.6.0 — Generate page, English + Russian](docs/showcase_v2.6.0.png)

## What's new in v2.6.0 (since v2.0.0)

- **Language option in the installer:** `[1] English only` or `[2] English + Russian`. The repository default is English only. Run the installer again and choose `[2] Change language` to switch later.
- **Full English + Russian interface:** about 2,500 hand-written translations, including installed extensions. The English text stays, the Russian is shown next to it in smaller, softer text.
- **Compact tabs:** the Russian tab label sits small under the English one, so the tabs fit in one row without a horizontal scrollbar.
- **Unified prompt toolbar:** text-only, neutral buttons in one row (PE Enhance, Enhance Prompt, Magic Vision, Undo, settings).
- **Restyled Feature Settings popup** (MagicPrompt) with bilingual tooltips.
- **LoRA chip On/Off toggle:** one click pauses a selected LoRA (its weight is sent as 0), a second click restores the previous weight.
- **Replace-prompt buttons (⤴)** in image metadata, to the right of the copy button at Prompt and Negative Prompt: replaces the main or negative prompt with the one from the image.
- **Spacing fixes** in Utilities, the model selector and Server > Extensions.
- The installer now **backs up** the existing extension folder to `<SWARMUI_FOLDER>\extension_backups\` instead of deleting it, and all installer messages are in English and Russian.

## Installation

1. Download `EnhancedSwarmUIUX-v2.6.0-with-installer.zip` from [Releases](https://github.com/Smack-World/EnhancedSwarmUIUX/releases/latest) and unpack it.
2. Run `Install_EnhancedSwarmUIUX.bat` (no admin rights needed). If it is not next to SwarmUI, drag the `<SWARMUI_FOLDER>` (the one with `launch-windows.bat`) into the window.
3. Choose `[1]`, then the language. The installer copies the extension to `<SWARMUI_FOLDER>\src\Extensions\EnhancedSwarmUIUX` and marks it for rebuild.
4. Start SwarmUI with `launch-windows.bat`, then press `Ctrl+F5` in the browser.
5. `[3]` restores native SwarmUI (the extension folder is moved to the backup folder).

---

## Русский

Лёгкое расширение для SwarmUI, не патчит ядро.

**Что нового в v2.6.0 (по сравнению с v2.0.0):**
- Выбор языка в установщике: только английский или английский + русский (по умолчанию в репозитории — английский). Сменить язык можно позже, снова запустив установщик, пункт `[2]`.
- Полный перевод интерфейса на русский рядом с английским (~2 500 строк, включая установленные расширения).
- Компактные вкладки: русский мелким шрифтом под английским, без горизонтальной прокрутки.
- Единая текстовая панель кнопок над промптом и обновлённое окно Feature Settings.
- Переключатель On/Off на плашке выбранной LoRA (пауза = вес 0, повторное нажатие возвращает прежний вес).
- Кнопки ⤴ в метаданных картинки справа от копирования: заменить основной или негативный промпт.
- Поправлены отступы в Utilities, выборе модели и Server > Extensions.
- Установщик сохраняет резервную копию прежней версии в `extension_backups`.

Установка: распакуйте архив релиза, запустите `Install_EnhancedSwarmUIUX.bat`, выберите `[1]` и язык, запустите SwarmUI и нажмите `Ctrl+F5`.

## Previous versions / Прежние версии
## Благодарности и лицензия

- [SwarmUI](https://github.com/mcmonkeyprojects/SwarmUI) — mcmonkeyprojects (MIT)
- [ComfyUI](https://github.com/Comfy-Org/ComfyUI) — Comfy-Org
- [AI Pose Gallery](https://ai-pose-gallery.anhao.app/) — внешняя ссылка/iframe (сторонние ассеты в репозиторий не включены)

License: MIT

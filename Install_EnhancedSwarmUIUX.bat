@echo off
chcp 65001 >nul
:: EnhancedSwarmUIUX - Installer & Manager (UTF-8 without BOM, CRLF line endings)
:: Plain cmd commands only: no admin rights required, no encoded scripts.
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"
title EnhancedSwarmUIUX - Install / Установка

set "REPO_URL=https://github.com/Smack-World/EnhancedSwarmUIUX.git"
set "EXT_NAME=EnhancedSwarmUIUX"
set "SWARM_DIR="
set "CLONE_DIR=%TEMP%\EnhancedSwarmUIUX_clone_%RANDOM%"

echo.
echo  ============================================================
echo    EnhancedSwarmUIUX v2.6.0 - installer and manager
echo    EnhancedSwarmUIUX v2.6.0 - установщик и менеджер
echo    Extension for SwarmUI (mcmonkeyprojects/SwarmUI)
echo  ============================================================
echo.

:: ------------------------------------------------------------
:: Detect the SwarmUI folder
:: ------------------------------------------------------------
if exist "%~dp0src\Extensions\" (
    set "SWARM_DIR=%~dp0"
    goto :found
)
if exist "%~dp0SwarmUI\src\Extensions\" (
    set "SWARM_DIR=%~dp0SwarmUI"
    goto :found
)
if exist "%~dp0..\src\Extensions\" (
    for %%I in ("%~dp0..") do set "SWARM_DIR=%%~fI"
    goto :found
)

:ask_path
echo  SwarmUI folder not found next to this file.
echo  Папка SwarmUI не найдена рядом с этим файлом.
echo  Type or drag here the ^<SWARMUI_FOLDER^> (the one with launch-windows.bat) and press Enter.
echo  Введите или перетащите сюда папку ^<ПАПКА_SWARMUI^> (ту, где лежит launch-windows.bat).
echo  Empty input = exit. / Пустой ввод - выход.
echo.
set "USER_PATH="
set /p "USER_PATH=  <SWARMUI_FOLDER / ПАПКА_SWARMUI>: "
if not defined USER_PATH goto :bye
set "USER_PATH=!USER_PATH:"=!"
if "!USER_PATH:~-1!"=="\" set "USER_PATH=!USER_PATH:~0,-1!"
if exist "!USER_PATH!\src\Extensions\" (
    set "SWARM_DIR=!USER_PATH!"
    goto :found
)
if exist "!USER_PATH!\SwarmUI\src\Extensions\" (
    set "SWARM_DIR=!USER_PATH!\SwarmUI"
    goto :found
)
echo.
echo  [ERROR] This folder has no src\Extensions. Check the path and try again.
echo  [ОШИБКА] В этой папке нет src\Extensions. Проверьте путь и попробуйте снова.
echo.
goto :ask_path

:found
if "!SWARM_DIR:~-1!"=="\" set "SWARM_DIR=!SWARM_DIR:~0,-1!"
set "EXT_DIR=!SWARM_DIR!\src\Extensions"
set "TARGET=!EXT_DIR!\!EXT_NAME!"
set "BIN_DIR=!SWARM_DIR!\src\bin"
set "BACKUP_ROOT=!SWARM_DIR!\extension_backups"
echo  SwarmUI folder / Папка SwarmUI: !SWARM_DIR!
echo.

:: ------------------------------------------------------------
:: Main menu
:: ------------------------------------------------------------
:menu
set "CURLANG=not installed / не установлено"
if exist "!TARGET!\Assets\eux_lang.js" (
    findstr /c:"EUX_LANG = 'en-ru'" "!TARGET!\Assets\eux_lang.js" >nul 2>nul && set "CURLANG=English + Russian / Английский + русский"
    findstr /c:"EUX_LANG = 'en-ru'" "!TARGET!\Assets\eux_lang.js" >nul 2>nul || set "CURLANG=English only / Только английский"
) else if exist "!TARGET!\EnhancedSwarmUIUXExtension.cs" (
    set "CURLANG=English + Russian (older version) / Английский + русский (старая версия)"
)
echo  ------------------------------------------------------------
echo    [1] Install / Reinstall (Update) EnhancedSwarmUIUX
echo        Установить / Переустановить (Обновить) EnhancedSwarmUIUX
echo    [2] Change language / Сменить язык
echo    [3] Restore native SwarmUI (remove EnhancedSwarmUIUX)
echo        Вернуть нативный SwarmUI (удалить EnhancedSwarmUIUX)
echo    [0] Exit / Выход
echo  ------------------------------------------------------------
echo    Current language / Текущий язык: !CURLANG!
echo.
set "CHOICE="
set /p "CHOICE=  Your choice / Ваш выбор: "
if "!CHOICE!"=="1" goto :install
if "!CHOICE!"=="2" goto :language
if "!CHOICE!"=="3" goto :uninstall
if "!CHOICE!"=="0" goto :bye
echo  Unknown menu item. / Неизвестный пункт меню.
echo.
goto :menu

:: ------------------------------------------------------------
:: Language choice
:: ------------------------------------------------------------
:ask_lang
echo.
echo  Interface language / Язык интерфейса:
echo    [1] English only
echo    [2] English + Russian (Английский + русский)
echo    [0] Cancel / Отмена
echo.
set "LANG_CHOICE="
set "NEWLANG="
set /p "LANG_CHOICE=  Your choice / Ваш выбор: "
if "!LANG_CHOICE!"=="1" set "NEWLANG=en"
if "!LANG_CHOICE!"=="2" set "NEWLANG=en-ru"
if "!LANG_CHOICE!"=="0" exit /b 1
if not defined NEWLANG (
    echo  Unknown item. / Неизвестный пункт.
    goto :ask_lang
)
exit /b 0

:write_lang
if not exist "!TARGET!\Assets\" mkdir "!TARGET!\Assets"
> "!TARGET!\Assets\eux_lang.js" echo // EnhancedSwarmUIUX language setting (v2.6.0). Written by Install_EnhancedSwarmUIUX.bat.
>> "!TARGET!\Assets\eux_lang.js" echo // 'en'    = English only
>> "!TARGET!\Assets\eux_lang.js" echo // 'en-ru' = English + Russian labels
>> "!TARGET!\Assets\eux_lang.js" echo window.EUX_LANG = '!NEWLANG!';
exit /b 0

:language
if not exist "!TARGET!\EnhancedSwarmUIUXExtension.cs" (
    echo.
    echo  EnhancedSwarmUIUX is not installed. Use [1] first.
    echo  EnhancedSwarmUIUX не установлен. Сначала выберите [1].
    echo.
    goto :menu
)
call :ask_lang
if errorlevel 1 goto :menu
call :write_lang
echo.
echo  Language saved / Язык сохранён: !NEWLANG!
echo  Reload the SwarmUI page in the browser with Ctrl+F5. / Обновите страницу SwarmUI в браузере: Ctrl+F5.
echo  If the language does not change, restart SwarmUI once. / Если язык не изменился, один раз перезапустите SwarmUI.
echo.
goto :menu

:: ------------------------------------------------------------
:: [1] Install / Reinstall
:: ------------------------------------------------------------
:install
echo.
echo  IMPORTANT: close SwarmUI before installing if it is running.
echo  ВАЖНО: закройте SwarmUI перед установкой, если он сейчас запущен.
echo.
set "SRC="
if exist "%~dp0EnhancedSwarmUIUX\EnhancedSwarmUIUXExtension.cs" (
    set "SRC=%~dp0EnhancedSwarmUIUX"
    echo  Source / Источник: EnhancedSwarmUIUX folder next to this file.
) else if exist "%~dp0EnhancedSwarmUIUXExtension.cs" (
    set "SRC=%~dp0"
    echo  Source / Источник: this folder.
) else (
    echo  EnhancedSwarmUIUX folder not found next to this file. Trying to download from GitHub...
    echo  Папка EnhancedSwarmUIUX рядом не найдена. Пробую скачать расширение с GitHub...
    where git >nul 2>nul
    if errorlevel 1 (
        echo  [ERROR] Git not found. Install Git for Windows or unpack the EnhancedSwarmUIUX folder
        echo          next to this .bat file and run it again.
        echo  [ОШИБКА] Git не найден. Установите Git for Windows или распакуйте
        echo  папку EnhancedSwarmUIUX рядом с этим .bat файлом и запустите снова.
        echo.
        goto :menu
    )
    if exist "!CLONE_DIR!" rmdir /s /q "!CLONE_DIR!"
    git clone --depth 1 "!REPO_URL!" "!CLONE_DIR!"
    if exist "!CLONE_DIR!\EnhancedSwarmUIUX\EnhancedSwarmUIUXExtension.cs" (
        set "SRC=!CLONE_DIR!\EnhancedSwarmUIUX"
    ) else if exist "!CLONE_DIR!\EnhancedSwarmUIUXExtension.cs" (
        set "SRC=!CLONE_DIR!"
    ) else (
        echo  [ERROR] Could not download the extension from GitHub. Check your internet connection.
        echo  [ОШИБКА] Не удалось скачать расширение с GitHub. Проверьте интернет.
        if exist "!CLONE_DIR!" rmdir /s /q "!CLONE_DIR!"
        echo.
        goto :menu
    )
)

call :ask_lang
if errorlevel 1 (
    echo  Cancelled. Nothing changed. / Отменено. Ничего не изменено.
    call :cleanup_clone
    echo.
    goto :menu
)

if exist "!TARGET!\" (
    set "STAMP=%DATE%_%TIME%"
    set "STAMP=!STAMP: =0!"
    set "STAMP=!STAMP::=-!"
    set "STAMP=!STAMP:/=-!"
    set "STAMP=!STAMP:.=-!"
    set "STAMP=!STAMP:,=-!"
    set "STAMP=!STAMP:\=-!"
    if not exist "!BACKUP_ROOT!\" mkdir "!BACKUP_ROOT!"
    set "BACKUP=!BACKUP_ROOT!\EnhancedSwarmUIUX_!STAMP!"
    echo  Backing up the installed version to / Сохраняю установленную версию в:
    echo    !BACKUP!
    move "!TARGET!" "!BACKUP!" >nul
    if exist "!TARGET!\" (
        echo  [ERROR] Could not move the old folder to the backup. Close SwarmUI and try again.
        echo  [ОШИБКА] Не удалось перенести старую папку в резервную копию.
        echo  Закройте SwarmUI и попробуйте снова.
        call :cleanup_clone
        echo.
        goto :menu
    )
)

echo  Copying extension files... / Копирую файлы расширения...
robocopy "!SRC!" "!TARGET!" /E /XD .git bin obj extension_backups /XF *.user Install_EnhancedSwarmUIUX.bat >nul
if errorlevel 8 (
    echo  robocopy failed, trying xcopy... / robocopy не справился, пробую xcopy...
    xcopy "!SRC!" "!TARGET!\" /E /I /Y /Q >nul
)

if not exist "!TARGET!\EnhancedSwarmUIUXExtension.cs" (
    echo  [ERROR] Installation failed: files were not copied.
    echo  [ОШИБКА] Установка не удалась: файлы не скопированы.
    if defined BACKUP if exist "!BACKUP!\" if not exist "!TARGET!\" move "!BACKUP!" "!TARGET!" >nul
    call :cleanup_clone
    echo.
    goto :menu
)
call :cleanup_clone
call :write_lang

if /i not "%~f0"=="!SWARM_DIR!\Install_EnhancedSwarmUIUX.bat" (
    copy /y "%~f0" "!SWARM_DIR!\Install_EnhancedSwarmUIUX.bat" >nul 2>nul
)
call :mark_rebuild
echo.
echo  ============================================================
echo    DONE: EnhancedSwarmUIUX installed to / ГОТОВО: установлено в
echo    !TARGET!
echo    Language / Язык: !NEWLANG!
echo  ============================================================
echo    1. Start SwarmUI with launch-windows.bat.
echo       SwarmUI rebuilds the extension automatically on start.
echo       Запустите SwarmUI через launch-windows.bat - он сам
echo       пересоберёт расширение при запуске.
echo    2. In the browser press Ctrl+F5 to reload the page.
echo       В браузере нажмите Ctrl+F5, чтобы обновить страницу.
echo    To change the language later, run this installer again and choose [2].
echo    Чтобы потом сменить язык, запустите установщик снова и выберите [2].
echo  ============================================================
echo.
set "BACKUP="
goto :menu

:: ------------------------------------------------------------
:: [3] Restore native SwarmUI
:: ------------------------------------------------------------
:uninstall
echo.
echo  ONLY the extension folder will be moved to a backup:
echo  Будет убрана ТОЛЬКО папка расширения (перенесена в резервную копию):
echo    !TARGET!
echo  ComfyUI, the uv environment, models, images, prompts, settings and all other
echo  extensions stay untouched. / Всё остальное останется нетронутым.
echo.
if not exist "!TARGET!\" (
    echo  EnhancedSwarmUIUX is not installed - nothing to remove.
    echo  EnhancedSwarmUIUX не установлен - удалять нечего.
    echo.
    goto :menu
)
set "CONFIRM="
set /p "CONFIRM=  Remove EnhancedSwarmUIUX and restore native SwarmUI? / Удалить и вернуть нативный SwarmUI? (Y/N): "
if /i "!CONFIRM!"=="Y" goto :do_uninstall
if /i "!CONFIRM!"=="Д" goto :do_uninstall
echo  Cancelled. Nothing removed. / Отменено. Ничего не удалено.
echo.
goto :menu

:do_uninstall
echo  IMPORTANT: close SwarmUI first if it is running. / ВАЖНО: сначала закройте SwarmUI, если он запущен.
set "STAMP=%DATE%_%TIME%"
set "STAMP=!STAMP: =0!"
set "STAMP=!STAMP::=-!"
set "STAMP=!STAMP:/=-!"
set "STAMP=!STAMP:.=-!"
set "STAMP=!STAMP:,=-!"
set "STAMP=!STAMP:\=-!"
if not exist "!BACKUP_ROOT!\" mkdir "!BACKUP_ROOT!"
move "!TARGET!" "!BACKUP_ROOT!\EnhancedSwarmUIUX_removed_!STAMP!" >nul
if exist "!TARGET!\" (
    echo  [ERROR] Could not move the folder. Close SwarmUI and try again.
    echo  [ОШИБКА] Не удалось убрать папку. Закройте SwarmUI и попробуйте снова.
    echo.
    goto :menu
)
call :mark_rebuild
echo.
echo  ============================================================
echo    DONE: EnhancedSwarmUIUX removed (backup in extension_backups).
echo    ГОТОВО: EnhancedSwarmUIUX удалён (копия в extension_backups).
echo    Start SwarmUI with launch-windows.bat - it rebuilds and
echo    returns to the fully native look. Then press Ctrl+F5.
echo    Запустите SwarmUI через launch-windows.bat, затем Ctrl+F5.
echo  ============================================================
echo.
goto :menu

:: ------------------------------------------------------------
:: Helpers
:: ------------------------------------------------------------
:mark_rebuild
if not exist "!BIN_DIR!\" mkdir "!BIN_DIR!"
type nul > "!BIN_DIR!\must_rebuild"
exit /b 0

:cleanup_clone
if exist "!CLONE_DIR!" rmdir /s /q "!CLONE_DIR!"
exit /b 0

:bye
echo.
echo  Exit. / Выход.
endlocal
exit /b 0

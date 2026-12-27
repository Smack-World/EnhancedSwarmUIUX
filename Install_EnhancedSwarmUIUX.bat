@echo off
chcp 65001 >nul
:: EnhancedSwarmUIUX - Installer & Manager (UTF-8 without BOM, CRLF line endings)
:: Plain cmd commands only: no admin rights required, no encoded scripts.
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"
title EnhancedSwarmUIUX - Установка и управление

set "REPO_URL=https://github.com/Smack-World/EnhancedSwarmUIUX.git"
set "EXT_NAME=EnhancedSwarmUIUX"
set "SWARM_DIR="
set "CLONE_DIR=%TEMP%\EnhancedSwarmUIUX_clone_%RANDOM%"

echo.
echo  ============================================================
echo    EnhancedSwarmUIUX - установщик и менеджер
echo    Расширение для SwarmUI (mcmonkeyprojects/SwarmUI)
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
echo  Папка SwarmUI не найдена рядом с этим файлом.
echo  Введите или перетащите сюда папку ^<ПАПКА_SWARMUI^> (ту, где лежит launch-windows.bat)
echo  и нажмите Enter. Пустой ввод - выход.
echo.
set "USER_PATH="
set /p "USER_PATH=  <ПАПКА_SWARMUI>: "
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
echo  [ОШИБКА] В этой папке нет src\Extensions. Проверьте путь и попробуйте снова.
echo.
goto :ask_path

:found
if "!SWARM_DIR:~-1!"=="\" set "SWARM_DIR=!SWARM_DIR:~0,-1!"
set "EXT_DIR=!SWARM_DIR!\src\Extensions"
set "TARGET=!EXT_DIR!\!EXT_NAME!"
set "BIN_DIR=!SWARM_DIR!\src\bin"
echo  Найдена папка SwarmUI: !SWARM_DIR!
echo.

:: ------------------------------------------------------------
:: Main menu
:: ------------------------------------------------------------
:menu
echo  ------------------------------------------------------------
echo    [1] Установить / Переустановить (Обновить) EnhancedSwarmUIUX
echo    [2] Вернуть нативный SwarmUI (удалить EnhancedSwarmUIUX)
echo    [0] Выход
echo  ------------------------------------------------------------
set "CHOICE="
set /p "CHOICE=  Ваш выбор: "
if "!CHOICE!"=="1" goto :install
if "!CHOICE!"=="2" goto :uninstall
if "!CHOICE!"=="0" goto :bye
echo  Неизвестный пункт меню.
echo.
goto :menu

:: ------------------------------------------------------------
:: [1] Install / Reinstall
:: ------------------------------------------------------------
:install
echo.
echo  ВАЖНО: закройте SwarmUI перед установкой, если он сейчас запущен.
echo.
set "SRC="
if exist "%~dp0EnhancedSwarmUIUX\EnhancedSwarmUIUXExtension.cs" (
    set "SRC=%~dp0EnhancedSwarmUIUX"
    echo  Источник: папка EnhancedSwarmUIUX рядом с этим файлом.
) else (
    echo  Папка EnhancedSwarmUIUX рядом с этим файлом не найдена.
    echo  Пробую скачать расширение с GitHub...
    where git >nul 2>nul
    if errorlevel 1 (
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
        echo  [ОШИБКА] Не удалось скачать расширение с GitHub. Проверьте интернет.
        if exist "!CLONE_DIR!" rmdir /s /q "!CLONE_DIR!"
        echo.
        goto :menu
    )
)

if exist "!TARGET!\" (
    echo  Найдена установленная версия - удаляю старую копию для чистой переустановки...
    rmdir /s /q "!TARGET!"
    if exist "!TARGET!\" (
        echo  [ОШИБКА] Не удалось удалить старую папку:
        echo  !TARGET!
        echo  Закройте SwarmUI и попробуйте снова.
        call :cleanup_clone
        echo.
        goto :menu
    )
)

echo  Копирую файлы расширения...
robocopy "!SRC!" "!TARGET!" /E /XD .git bin obj /XF *.user >nul
if errorlevel 8 (
    echo  robocopy не справился, пробую xcopy...
    xcopy "!SRC!" "!TARGET!\" /E /I /Y /Q >nul
)

if not exist "!TARGET!\EnhancedSwarmUIUXExtension.cs" (
    echo  [ОШИБКА] Установка не удалась: файлы не скопированы.
    call :cleanup_clone
    echo.
    goto :menu
)
call :cleanup_clone

if /i not "%~f0"=="!SWARM_DIR!\Install_EnhancedSwarmUIUX.bat" (
    copy /y "%~f0" "!SWARM_DIR!\Install_EnhancedSwarmUIUX.bat" >nul 2>nul
)
call :mark_rebuild
echo.
echo  ============================================================
echo    ГОТОВО: EnhancedSwarmUIUX установлен в
echo    !TARGET!
echo  ============================================================
echo    1. Запустите SwarmUI через launch-windows.bat.
echo       SwarmUI сам пересоберёт расширение при запуске.
echo    2. В браузере нажмите Ctrl+F5, чтобы обновить страницу.
echo  ============================================================
echo.
goto :menu

:: ------------------------------------------------------------
:: [2] Restore native SwarmUI
:: ------------------------------------------------------------
:uninstall
echo.
echo  Будет удалена ТОЛЬКО папка расширения:
echo    !TARGET!
echo  ComfyUI, uv-окружение, модели, готовые изображения, промпты, настройки и все другие
echo  расширения останутся полностью нетронутыми.
echo.
if not exist "!TARGET!\" (
    echo  EnhancedSwarmUIUX не установлен - удалять нечего.
    echo.
    goto :menu
)
set "CONFIRM="
set /p "CONFIRM=  Удалить EnhancedSwarmUIUX и вернуть нативный SwarmUI? (Y/N): "
if /i "!CONFIRM!"=="Y" goto :do_uninstall
if /i "!CONFIRM!"=="Д" goto :do_uninstall
echo  Отменено. Ничего не удалено.
echo.
goto :menu

:do_uninstall
echo  ВАЖНО: закройте SwarmUI перед удалением, если он сейчас запущен.
rmdir /s /q "!TARGET!"
if exist "!TARGET!\" (
    echo  [ОШИБКА] Не удалось удалить папку. Закройте SwarmUI и попробуйте снова.
    echo.
    goto :menu
)
call :mark_rebuild
echo.
echo  ============================================================
echo    ГОТОВО: EnhancedSwarmUIUX удалён.
echo    Запустите SwarmUI через launch-windows.bat - он пересоберётся
echo    и вернётся к полностью нативному виду.
echo    В браузере нажмите Ctrl+F5.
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
echo  Выход.
endlocal
exit /b 0

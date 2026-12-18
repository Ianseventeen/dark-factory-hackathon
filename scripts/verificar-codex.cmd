@echo off
setlocal
set "PATH=%APPDATA%\npm;%PATH%"
where band >nul 2>&1 || exit /b 1
where codex >nul 2>&1
if errorlevel 1 (
 echo Codex ausente do PATH. Confira o executavel configurado no BAND.
) else (
 call codex login status
)
for %%A in (spec-tester optimizer) do (
 echo ==== %%A ====
 band --as rodrigueskaua998/%%A status
 if errorlevel 1 echo Nao foi possivel verificar %%A neste perfil.
)

@echo off
rem Dois cliques aqui: liga o servidor do jogo (se ainda nao estiver ligado) e abre o menu do jogo no navegador.
rem O servidor so atende este computador (127.0.0.1): ninguem da rede ve as pastas do projeto.
cd /d "%~dp0"
powershell -NoProfile -Command "if (-not (Get-NetTCPConnection -LocalPort 8767 -State Listen -ErrorAction SilentlyContinue)) { Start-Process python -ArgumentList '-m','http.server','8767','--bind','127.0.0.1' -WindowStyle Minimized -WorkingDirectory (Get-Location) }"
timeout /t 2 /nobreak >nul
start "" http://localhost:8767/jogo/

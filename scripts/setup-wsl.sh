#!/usr/bin/env bash
# Prepara o harness oficial do hackathon dentro do Ubuntu (WSL2).
# Uso, no PowerShell:  wsl -d Ubuntu-24.04 -- bash /mnt/c/Users/Cliente/Downloads/Ian/Hackathons/DarkFactory/scripts/setup-wsl.sh
# Pede a sua senha do Linux uma vez (para o apt).
set -euo pipefail

CHALLENGE_DIR="$HOME/band/starfield-buildathon-2026"
WORK_DIR="$HOME/band/band-work"

echo "==> Pacotes do sistema (venv, pip)"
sudo apt-get update -qq
sudo apt-get install -y -qq python3-venv python3-pip

echo "==> Repositório do desafio"
mkdir -p "$HOME/band"
[ -d "$CHALLENGE_DIR" ] || git clone -q https://github.com/band-ai/starfield-buildathon-2026.git "$CHALLENGE_DIR"
git -C "$CHALLENGE_DIR" pull -q --ff-only

echo "==> Ambiente Python do harness"
cd "$CHALLENGE_DIR"
[ -d .venv ] || python3 -m venv .venv
. .venv/bin/activate
python -m pip install -q --upgrade pip
python -m pip install -q -r harness/requirements.txt
python -m playwright install --with-deps chromium

echo "==> Pastas de trabalho (fora do repositório do desafio)"
mkdir -p "$WORK_DIR/result/stage-1" "$WORK_DIR/checks"

python -m harness --help | head -5
echo "OK: harness pronto em $CHALLENGE_DIR (ative com: . .venv/bin/activate)"

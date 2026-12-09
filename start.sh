#!/usr/bin/env bash
set -e
DIR="/home/gmg/.gemini/antigravity/scratch/lab-animaciones"
export PATH="/home/gmg/.nvm/versions/node/v24.22.3/bin:$PATH"
cd "$DIR"
exec "$DIR/node_modules/.bin/electron" --ozone-platform-hint=auto "$DIR" "$@"

#!/bin/zsh
unsetopt BG_NICE
set -eu
cd "${0:A:h}" || exit 1
if [[ ! -f connect.js ]]; then
  cd "$HOME/Documents/ChatGPT/юляя/vrasploh-15" || exit 1
fi
if [[ -x "$HOME/.nvm/versions/node/v24.20.0/bin/node" ]]; then
  export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
else
  export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
fi
if ! command -v node >/dev/null; then
  echo 'Для запуска нужен Node.js 24.'
  exit 1
fi
if [[ ! -f dist/index.html ]]; then
  if [[ ! -d node_modules ]]; then npm ci; fi
  npm run build
fi
if [[ -f .env ]]; then
  port=8935
  args=(--env-file=.env server.js)
else
  port=8936
  args=(connect.js)
fi
echo 'Врасплох · Оставь это окно открытым, пока работаешь с сайтом.'
echo "http://127.0.0.1:$port/"
(sleep 1; open "http://127.0.0.1:$port/") &
exec node "${args[@]}"

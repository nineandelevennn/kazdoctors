#!/bin/sh
# Собирает PDF из guide/index.html (правки текста — в index.html).
# Запуск: CHROME=/путь/к/chrome-headless-shell guide/build.sh
cd "$(dirname "$0")" || exit 1
"${CHROME:?укажите путь к chrome-headless-shell}" --no-pdf-header-footer --allow-file-access-from-files --virtual-time-budget=10000 \
  --print-to-pdf="kak-vrachu-uchit-angliyskiy-2027.pdf" "file://$PWD/index.html"

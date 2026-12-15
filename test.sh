#!/usr/bin/env bash

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

cd "$ROOT/backend" || exit 1
.venv/bin/python -m pytest -v
result=$?

cd "$ROOT/code/userStoryTest/FunctionTest" || exit 1
node --test || result=1

cd "$ROOT/backend" || exit 1
if [ -d "node_modules/playwright-core" ]; then
    .venv/bin/python check_browser.py || result=1
else
    echo "Browser check skipped. Run npm ci in backend to enable it."
fi

exit "$result"
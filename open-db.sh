#!/usr/bin/env bash

set -e

# Find the project directory regardless of the current working directory.
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"

# Locate the SQLite database.
DB_FILE="$SCRIPT_DIR/backend/instance/find_my.db"

# Check whether DB Browser for SQLite is installed.
if ! command -v sqlitebrowser >/dev/null 2>&1; then
    echo "DB Browser for SQLite was not found."
    echo "Install it with: sudo apt install sqlitebrowser"
    exit 1
fi

# Check whether the database exists.
if [[ ! -f "$DB_FILE" ]]; then
    echo "Default database not found."
    echo "Check DATABASE_URL or run init-db."
    exit 1
fi

# Open the database in read-only mode.
sqlitebrowser --read-only "$DB_FILE" >/dev/null 2>&1 &
EOF

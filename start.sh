#!/bin/bash

# Move to the backend directory, relative to this script
cd "$(dirname "$0")/backend" || exit 1

# Start the Flask application using the project's virtual environment
exec .venv/bin/python run.py


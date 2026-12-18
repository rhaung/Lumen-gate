#!/usr/bin/env bash
cd "$(dirname "$0")"
exec python3 server.py "${1:-8080}" --open

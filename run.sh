#!/usr/bin/env bash
set -e

PORT=${X_ZOHO_CATALYST_LISTEN_PORT:-9000}

echo "Starting SENTINEL-KA on port ${PORT}"

exec python3 -m uvicorn backend.app:app \
    --host 0.0.0.0 \
    --port "${PORT}"
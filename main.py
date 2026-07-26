"""
SENTINEL·KA — Main entry point for Zoho Catalyst AppSail deployment.

Reads X_ZOHO_CATALYST_LISTEN_PORT environment variable injected by Zoho Catalyst,
defaulting to PORT or 9000 for local execution.
"""
import os
import sys
from pathlib import Path

# Ensure root directory is in sys.path
ROOT_DIR = Path(__file__).resolve().parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

import uvicorn
from backend.app import app

if __name__ == "__main__":
    port = int(os.environ.get("X_ZOHO_CATALYST_LISTEN_PORT", os.environ.get("PORT", 9000)))
    is_prod = os.environ.get("ENVIRONMENT") == "production"
    print(f"[START] Starting SENTINEL-KA Server on 0.0.0.0:{port}...")
    uvicorn.run("backend.app:app", host="0.0.0.0", port=port, reload=not is_prod)

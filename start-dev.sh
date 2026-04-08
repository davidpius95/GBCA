#!/bin/bash
export PATH="/Users/user/.nvm/versions/node/v20.20.2/bin:$PATH"
cd "$(dirname "$0")"
exec npx next dev --port 3000

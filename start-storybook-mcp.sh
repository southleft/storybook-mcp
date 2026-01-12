#!/bin/bash

# Storybook MCP Production Start Script
# This script starts Storybook in dev mode to expose the MCP server

echo "Starting Storybook MCP server..."

PORT=${PORT:-6006}

# Start Storybook dev server
# - Uses --ci flag for non-interactive mode
# - --no-open prevents browser opening
# - Binds to 0.0.0.0 for external access
pnpm storybook --port "$PORT" --host 0.0.0.0 --ci --no-open


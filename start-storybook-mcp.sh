#!/bin/bash

# Storybook MCP Production Start Script
# This script starts both the Story UI backend and Storybook server
# The Story UI backend provides AI story generation endpoints
# Storybook proxies requests to the backend via Vite proxy configuration

echo "Starting Storybook MCP with Story UI backend..."

PORT=${PORT:-6006}
STORY_UI_PORT=${STORY_UI_PORT:-4001}

export STORY_UI_PORT

# Start Story UI backend in background
echo "Starting Story UI backend on port $STORY_UI_PORT..."
pnpm story-ui &
STORY_UI_PID=$!

# Give Story UI backend time to start
sleep 3

# Check if Story UI backend started successfully
if ! kill -0 $STORY_UI_PID 2>/dev/null; then
    echo "Warning: Story UI backend may have failed to start"
fi

# Start Storybook dev server
# - Uses --ci flag for non-interactive mode
# - --no-open prevents browser opening
# - Binds to 0.0.0.0 for external access
# - Vite proxy forwards /mcp/* and /story-ui/* to Story UI backend
echo "Starting Storybook on port $PORT..."
pnpm storybook --port "$PORT" --host 0.0.0.0 --ci --no-open

# Cleanup on exit
trap "kill $STORY_UI_PID 2>/dev/null" EXIT

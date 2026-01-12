# Storybook MCP Production Dockerfile
# Runs Storybook dev server to expose MCP endpoint at /mcp

FROM node:20-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y git wget curl && rm -rf /var/lib/apt/lists/*

# Install pnpm
RUN npm install -g pnpm

# Copy package files first for better caching
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install

# Copy the rest of the application
COPY . .

# Make start script executable
RUN chmod +x ./start-storybook-mcp.sh

# Increase Node memory for Storybook
ENV NODE_OPTIONS="--max-old-space-size=4096"

# Railway dynamically assigns PORT, but we need to expose something
# The actual port used will be set via PORT environment variable
# Port 4001 is used internally by Story UI backend (proxied via Vite)
EXPOSE 6006 4001

# Disable health check for now - let Railway handle it
# HEALTHCHECK --interval=30s --timeout=10s --start-period=180s --retries=5 \
#   CMD curl -f http://localhost:${PORT:-6006}/ || exit 1

CMD ["./start-storybook-mcp.sh"]

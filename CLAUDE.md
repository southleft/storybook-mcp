# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + TypeScript component library test environment for **Storybook MCP (Model Context Protocol)** integration. It uses Storybook 10.2.0-alpha with the `@storybook/addon-mcp` addon and includes a flight booking application built with shadcn/ui components.

## Development Commands

```bash
# Start Vite dev server (http://localhost:5173)
npm run dev

# Start Storybook dev server (http://localhost:6006)
npm run storybook

# Build for production
npm run build

# Build static Storybook site
npm run build-storybook

# Run ESLint
npm run lint
```

## Architecture

### Directory Structure
- `src/components/ui/` - shadcn/ui components (Button, Card, Calendar, etc.)
- `src/components/` - Application components (FlightBooking)
- `src/lib/utils.ts` - Utility functions (`cn` helper for class merging)
- `.storybook/` - Storybook configuration

### Key Patterns
- **Component Stories**: Co-located with components as `*.stories.tsx` files
- **Path Aliases**: `@/*` maps to `./src/*`
- **Styling**: Tailwind CSS with CSS variables for theming
- **Component Variants**: Use `class-variance-authority` (CVA) for variant management

### shadcn/ui Configuration
- Style: `new-york`
- Icon library: `lucide-react`
- Add new components: `npx shadcn@latest add <component>`

### Storybook Features
- `experimentalComponentsManifest: true` - Enables component manifest generation
- `experimentalCodeExamples: true` - Auto-generates code examples
- Addons: vitest, a11y, docs, mcp

## Tech Stack
- React 19, TypeScript 5.9, Vite 6
- Tailwind CSS 4 with `@tailwindcss/vite` plugin
- Radix UI primitives under shadcn/ui components
- pnpm for package management

## Railway Deployment

This project is configured for deployment to Railway, exposing the Storybook MCP server publicly.

### Deploy to Railway

```bash
# 1. Login to Railway (opens browser)
railway login

# 2. Initialize the project
railway init --name storybook-mcp

# 3. Deploy
railway up

# 4. Get your public URL
railway domain
```

### Production MCP Endpoint

Once deployed, the MCP server is available at:
```
https://your-app.railway.app/mcp
```

### Configuration Files
- `Dockerfile` - Docker build configuration
- `railway.toml` - Railway deployment settings
- `start-storybook-mcp.sh` - Production start script

### Integration with Story UI

Configure Story UI to use the deployed Storybook MCP:

```javascript
// story-ui.config.js
export default {
  storybookMcpUrl: 'https://your-app.railway.app',
  storybookMcpTimeout: 10000,
  // ... other config
};
```

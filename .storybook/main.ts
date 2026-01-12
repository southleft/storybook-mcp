import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  addons: [
    // "@chromatic-com/storybook", // Temporarily disabled due to ESM compatibility issues with Storybook 10.2.0-alpha.3
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-mcp"
  ],
  framework: "@storybook/react-vite",
  features: {
    experimentalComponentsManifest: true,
    experimentalCodeExamples: true,
  },
  viteFinal: async (config) => {
    // Proxy Story UI API requests to the Story UI backend server
    // This allows the Story UI panel to work in production where only one port is exposed
    const storyUiPort = process.env.STORY_UI_PORT || '4001';
    config.server = config.server || {};
    config.server.proxy = {
      // Proxy /mcp/providers, /mcp/generate-story, /mcp/generate-story-stream to Story UI backend
      // But NOT /mcp/tools which is served by Storybook MCP addon
      '/mcp/providers': {
        target: `http://localhost:${storyUiPort}`,
        changeOrigin: true,
      },
      '/mcp/generate-story': {
        target: `http://localhost:${storyUiPort}`,
        changeOrigin: true,
      },
      '/mcp/generate-story-stream': {
        target: `http://localhost:${storyUiPort}`,
        changeOrigin: true,
      },
      '/story-ui': {
        target: `http://localhost:${storyUiPort}`,
        changeOrigin: true,
      },
    };
    return config;
  },
};

export default config;

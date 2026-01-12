module.exports = {
  "importPath": "@/components/ui",
  "importStyle": "individual",
  "componentPrefix": "",
  "designSystem": "shadcn-ui",
  "componentsPath": "./src/components/ui",
  "layoutRules": {
    "multiColumnWrapper": "div",
    "columnComponent": "div",
    "containerComponent": "div",
    "layoutExamples": {
      "twoColumn": "<div className=\"grid grid-cols-2 gap-4\">\n  <div>Column 1 content</div>\n  <div>Column 2 content</div>\n</div>",
      "threeColumn": "<div className=\"grid grid-cols-3 gap-4\">\n  <div>Column 1</div>\n  <div>Column 2</div>\n  <div>Column 3</div>\n</div>"
    },
    "prohibitedElements": []
  },
  "generatedStoriesPath": "./src/stories/generated",
  "storybookFramework": "@storybook/react-vite",
  "storyPrefix": "Generated/",
  "defaultAuthor": "Story UI AI",
  "componentFramework": "react",
  "llmProvider": "claude",
  "mcpPort": 4001,
  // Storybook MCP integration - fetch context from running Storybook instance
  "storybookMcpUrl": "http://localhost:6006",
  "storybookMcpTimeout": 5000,
  // Story UI version tracking (auto-generated)
  _storyUIVersion: '4.10.0',
  _lastUpdated: '2026-01-12T23:19:00.930Z',
};;

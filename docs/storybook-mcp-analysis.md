# Storybook MCP EAP Analysis

*Analysis conducted: December 30, 2025*

## Curriculum Overview

The Storybook MCP EAP curriculum consists of **9 steps** in 3 major sections:

| Section | Steps | Focus |
|---------|-------|-------|
| Getting Started | 1-3 | Working MCP server setup, manifest optimization |
| Evaluations | 4-6 | Automated evals, custom evals, MCP optimization |
| Production | 7-9 | Chromatic hosting, pilot programs, wrap-up |

---

## Evals Framework (Steps 4-6)

### Purpose
- LLMs are complex/opaque, non-deterministic, and diverse across agents/models
- Evals measure **speed**, **cost**, and **quality** of UI code generation
- Running tests against a suite provides holistic confidence

### How It Works
1. Creates a new Vite React project & installs a design system
2. Sets up agent context (Storybook MCP, custom MCP, or system prompt)
3. Runs a prompt (e.g., "create a flight booking UI")
4. Evaluates results: Build, Type Check, Lint, Tests, Accessibility
5. Summarizes metrics: Duration, Cost ($USD), Turns
6. Optionally uploads results to shared Google Sheet + Chromatic

### Running Evals
```bash
git clone git@github.com:storybookjs/mcp.git
cd mcp/eval
node eval.ts  # Requires Node 24
```

### Metrics Tracked
| Metric | Description | Typical Values |
|--------|-------------|----------------|
| Build | Pass/fail status | ✅/❌ |
| Type errors | Count of TypeScript errors | 0-5 |
| Lint errors | Count of ESLint errors | 0-3 |
| Tests pass rate | Percentage of tests passing | 40%-100% |
| A11y violations | Accessibility issues count | 2-5 |
| Cost | USD per generation | $0.38-$0.45 |
| Duration | Seconds to complete | 100-160s |
| Turns | Number of AI interactions | 20-35 |

### Key Insight
Runs are non-deterministic - recommended to run 3-4x in parallel to get confidence intervals.

---

## Chromatic Hosting (Steps 7-9)

### How It Works
- When `experimentalComponentsManifest: true` is enabled
- Publishing to Chromatic auto-creates MCP server at:
  `https://<YOUR_BRANCH>--<YOUR_APP_ID>.chromatic.com/mcp`
- Permalinks create persistent URLs for agents

### Current Limitations
- **Experimental status**
- **Only public Storybooks** supported
- No authentication yet (planned)
- No analytics yet (planned)

### Testing Hosted MCP
```bash
node eval.ts
# Select "Generic MCP server"
# Type: HTTP
# URL: https://your-storybook-url/mcp
```

---

## MCP Server Tools

The Storybook MCP addon exposes 4 tools:

| Tool | Purpose |
|------|---------|
| `list-all-components` | List all available UI components |
| `get-component-documentation` | Get detailed component docs with stories, code, props |
| `get-ui-building-instructions` | Storybook 9 guidelines and patterns |
| `get-story-urls` | Get URLs for specific stories |

---

## Story UI vs Storybook MCP Comparison

| Aspect | Story UI | Storybook MCP |
|--------|----------|---------------|
| **Core Purpose** | AI story **generation** | Component **context provider** |
| **What it does** | Creates stories through conversation | Exposes existing components to AI |
| **Frameworks** | React, Vue, Angular, Svelte, Web Components | React (via Storybook) |
| **LLM Support** | Claude, OpenAI, Gemini | Agent-agnostic (MCP protocol) |
| **MCP Server** | Yes | Yes |
| **Remote Deployment** | Railway, production URLs | Chromatic hosting |
| **Component Discovery** | `/story-ui/components` | `list-all-components` |
| **Design System Context** | `/story-ui/considerations` | `get-ui-building-instructions` |
| **Story Generation** | Core feature | Not a feature |
| **Eval Framework** | No | Yes |
| **Maturity** | v4.6.1, ~1 year | Alpha/Experimental |

### Key Insight
Story UI is a superset of what Storybook MCP provides, except for the **eval framework**.

---

## Storybook MCP Unique Value Propositions

1. **Official Storybook ecosystem** - Deep Storybook/Chromatic integration
2. **Eval framework** - Standardized benchmarking of AI code generation
3. **Component manifest standard** - Formalized format that could become industry standard

---

## Questions for Storybook Team

1. For teams already using tools that provide AI-powered story generation with MCP integration, what's the compelling reason to adopt Storybook MCP?
2. Is the primary value proposition the eval framework?
3. When will authentication for private Storybooks be available?
4. Are there plans for real-time eval dashboards beyond Google Sheets?

---

## Should Story UI Adopt an Eval Framework?

*Deep analysis conducted December 30, 2025*

### The Core Difference

| Product | Output Type | What it Measures |
|---------|-------------|------------------|
| **Storybook MCP** | Provides context to AI generating **full UI components** | Build, TypeScript, Lint, Tests, A11y |
| **Story UI** | Generates **story files** for existing components | Story compiles, renders, follows CSF format |

**Key insight:** Storybook MCP's eval framework measures AI-generated COMPONENTS. Story UI generates STORIES. These are fundamentally different outputs requiring different quality metrics.

### What Story UI Already Has (Robust Validation)

Story UI has a **multi-layer validation system** that already handles much of what an eval would check:

| Layer | What it Validates |
|-------|-------------------|
| **TypeScript AST** | Syntax errors, JSX balance, missing imports |
| **Pattern Validation** | Forbidden patterns (UNSAFE_style, deprecated APIs) |
| **Component Import** | Blacklist of non-existent/hallucinated components |
| **Runtime Validation** | Story loads in Storybook, no render errors |
| **Self-Healing Loop** | Up to 3 retry attempts with LLM-assisted correction |

### Gaps Where Eval Would Help

| Gap | Current State | Value if Added |
|-----|---------------|----------------|
| **Accessibility (a11y)** | Not checked | HIGH - differentiate from competition |
| **Cost tracking** | Not tracked | MEDIUM - help users optimize |
| **Story coverage** | Not analyzed | HIGH - unique Story UI feature |
| **Prop correctness** | Not validated against schema | MEDIUM |
| **Historical metrics** | No collection | LOW - nice for trends |

### Recommendation: Selective Adoption

**DO adopt:**
1. **Accessibility validation** - Run axe-core on rendered stories
2. **Metrics collection** - Track cost, duration, tokens, attempts
3. **Story coverage analysis** - Score how well stories exercise component variants
4. **Quality scoring** - Gradient scores instead of pass/fail

**DON'T adopt:**
1. Full eval framework with parallel test runs - Overkill
2. Build/TypeScript/Lint metrics - Already handled
3. Test pass rate - Stories ARE tests
4. Chromatic-style hosting - Different domain

### Proposed Story UI Quality Dashboard

```
┌─────────────────────────────────────────────────────────────┐
│  Story Generation Metrics                                   │
├─────────────────────────────────────────────────────────────┤
│  Duration: 2.3s    Cost: $0.003    Tokens: 1,245           │
│  Attempts: 1       Self-healing: No                         │
├─────────────────────────────────────────────────────────────┤
│  Quality Scores                                             │
│  ┌──────────────┬────────────────┬────────────────────────┐ │
│  │ Validation   │ Accessibility  │ Coverage               │ │
│  │ ✅ Passed    │ 0 violations   │ 7/12 props (58%)      │ │
│  └──────────────┴────────────────┴────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Implementation Roadmap

| Phase | Feature | Effort | Value |
|-------|---------|--------|-------|
| 1 | Metrics Dashboard (cost, duration, tokens) | Low | High |
| 2 | Accessibility Validation (axe-core) | Medium | High |
| 3 | Story Coverage Analysis | High | High |
| 4 | Optional Benchmarking Mode | Low | Marketing |

### Competitive Advantage Opportunity

**No story generator currently validates accessibility.** Story UI could differentiate by being the first AI story generator that ensures generated stories demonstrate accessible component usage.

This is more valuable than raw benchmark scores because:
- Aligns with industry push toward accessible-by-default
- Provides tangible user value (catch a11y issues early)
- Creates marketing differentiation

### Final Verdict

**Adopt selectively, not wholesale.**

The eval framework makes sense for Storybook MCP because their product is ADVISORY - they tell AI how to build, so they need to prove their advice leads to better outcomes.

Story UI is GENERATIVE - it builds for you. Users can immediately see if it works. The validation layers already ensure working output. Add a11y checking and metrics dashboard for the 80% of eval value with 20% of the effort.

---

## Integration Test: Story UI + Storybook MCP

*Tested: January 5, 2026*

### Setup
- Installed Story UI v4.6.3 in storybook-mcp project via `pnpm link`
- Configured for shadcn/ui components
- Both MCPs running simultaneously:
  - Storybook MCP: `http://localhost:6007/mcp`
  - Story UI MCP: `http://localhost:4001`

### Key Discovery: Component Discovery Gap

| MCP | Components Discovered |
|-----|----------------------|
| **Story UI** (filesystem scanning) | 1 (FlightBooking) |
| **Storybook MCP** (manifest) | 41 (all shadcn/ui) |

**Why?** Story UI scans for explicit component exports. shadcn/ui components are in individual files without a central export, so Story UI's scanner misses them. Storybook MCP reads the component manifest that Storybook builds.

### Integration Value Demonstrated

**Use Case 1: Gap Analysis (Successful)**
1. Queried Storybook MCP: "What stories exist for Button?"
   - Found 12 stories covering variants/sizes
2. Analyzed Button component source
   - Found `icon`, `icon-sm`, `icon-lg` sizes NOT covered by stories
3. Generated missing stories via Story UI
   - Created `Button Icon Sizes` story with all 3 icon sizes

**Use Case 2: Component Validation Enhancement (Opportunity)**
- Story UI rejected valid shadcn/ui components (Card, Input, Label, etc.)
- Reason: Story UI only knows about components it discovered
- **Integration opportunity**: Story UI could use Storybook MCP's component list for validation

### Screenshots

The generated "Button Icon Sizes" stories appear in Storybook under `Generated/`:
- Icon Small (8px square button)
- Icon Default (9px square button)
- Icon Large (10px square button)
- All Sizes (composite view)

### Integration Architecture Recommendation

```
┌─────────────────┐      ┌──────────────────┐
│  Storybook MCP  │      │    Story UI      │
│  (Read Layer)   │      │  (Write Layer)   │
└────────┬────────┘      └────────┬─────────┘
         │                        │
         ▼                        ▼
   ┌─────────────────────────────────────┐
   │        Integration Layer            │
   │  • Component whitelist from SB MCP  │
   │  • Existing stories context         │
   │  • Gap analysis                     │
   └─────────────────────────────────────┘
```

### Feedback for Storybook Team

1. **Storybook MCP is valuable as a READ layer** - exposes component metadata that other tools can't easily discover
2. **Natural synergy with WRITE tools** - Story UI, AI agents, etc.
3. **Component manifest is key** - provides authoritative component list
4. **Recommendation**: Document integration patterns with third-party tools

### Generated Files

- `src/stories/generated/button-icon-sizes-small-medium-large-77dfbe67.stories.tsx`

---

## References

- [Storybook MCP Sneak Peek](https://storybook.js.org/blog/storybook-mcp-sneak-peek/)
- [MCP Evals - HuggingFace Blog](https://huggingface.co/blog/mclenhard/mcp-evals)
- [Chromatic Publishing Features](https://www.chromatic.com/features/publish)
- [Codrops LLMs + Storybook MCP](https://tympanus.net/codrops/2025/12/09/supercharge-your-design-system-with-llms-and-storybook-mcp/)
- [Storybook MCP EAP Curriculum](https://chromatic-ui.notion.site/Storybook-MCP-EAP-curriculum-2976e816203480df9b30c78c5df79c6a)

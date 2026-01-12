# Story UI AI Considerations

This file contains specific instructions for the AI when generating stories for this shadcn/ui component library.

## Component Library Details

**Library Name**: shadcn/ui
**Import Path**: `@/components/ui/*`
**Utility Path**: `@/lib/utils` (cn helper function)

## Core Principles

- Use Tailwind CSS utility classes for all styling
- Import components from `@/components/ui/[component-name]`
- Use the `cn()` helper from `@/lib/utils` for conditional classes
- Components are built on Radix UI primitives
- Follow the "new-york" style variant

## Component Usage Rules

### Layout Components
- Use Tailwind's flexbox and grid utilities: `flex`, `grid`, `gap-*`
- Use spacing utilities: `p-*`, `m-*`, `space-y-*`, `space-x-*`
- Container widths: `max-w-sm`, `max-w-md`, `max-w-lg`, `max-w-xl`

### Spacing and Sizing
- Spacing scale: 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24
- Standard gaps: `gap-2` (8px), `gap-4` (16px), `gap-6` (24px)
- Padding: `p-4` for cards, `p-6` for larger containers

### Color System
- Use CSS variables: `bg-background`, `text-foreground`, `border-border`
- Semantic colors: `bg-primary`, `bg-secondary`, `bg-destructive`, `bg-muted`
- Text colors: `text-primary-foreground`, `text-muted-foreground`

## Import Guidelines

### Primary Imports
```javascript
// Components from @/components/ui
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
```

### Utility Import
```javascript
// Always import cn for conditional classes
import { cn } from '@/lib/utils';
```

### Icons
```javascript
// Use lucide-react for icons
import { Search, ChevronDown, X } from 'lucide-react';
```

## Common Patterns

### Card Layouts
```jsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description text</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Content here */}
  </CardContent>
</Card>
```

### Form Layouts
```jsx
<div className="grid gap-4">
  <div className="grid gap-2">
    <Label htmlFor="email">Email</Label>
    <Input id="email" type="email" placeholder="m@example.com" />
  </div>
  <div className="grid gap-2">
    <Label htmlFor="password">Password</Label>
    <Input id="password" type="password" />
  </div>
  <Button type="submit">Submit</Button>
</div>
```

### Grid Layouts
```jsx
<div className="grid grid-cols-2 gap-4">
  <Card>Left</Card>
  <Card>Right</Card>
</div>
```

## Do's and Don'ts

### DO
- Use Tailwind utilities for all styling
- Import icons from `lucide-react`
- Use `asChild` prop when wrapping components with links
- Use `className` with `cn()` for conditional styles

### DON'T
- Don't use inline styles (`style={{}}`)
- Don't create custom CSS files
- Don't use non-existent components
- Don't use `@radix-ui` directly - use shadcn/ui wrappers

## Available Components

These components are available in this project:
- Accordion, Alert, AlertDialog, AspectRatio, Avatar
- Badge, Breadcrumb, Button
- Calendar, Card, Carousel, Chart, Checkbox, Collapsible, Command
- Dialog, Drawer, DropdownMenu
- Form, HoverCard, Input, InputOTP, Label
- Menubar, NavigationMenu
- Pagination, Popover, Progress
- RadioGroup, Resizable
- ScrollArea, Select, Separator, Sheet, Sidebar, Skeleton, Slider, Sonner, Switch
- Table, Tabs, Textarea, Toast, Toggle, ToggleGroup, Tooltip

## Error Patterns to Avoid

1. **Wrong**: `import { Button } from '@radix-ui/react-button'`
   **Right**: `import { Button } from '@/components/ui/button'`
   **Why**: Always use shadcn/ui wrappers, not raw Radix

2. **Wrong**: `<div style={{marginTop: '16px'}}>...</div>`
   **Right**: `<div className="mt-4">...</div>`
   **Why**: Use Tailwind classes, never inline styles

3. **Wrong**: `<Button color="blue">Click</Button>`
   **Right**: `<Button variant="default">Click</Button>`
   **Why**: Use variant prop, not color

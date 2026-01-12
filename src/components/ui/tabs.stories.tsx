import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'
import { Button } from './button'
import { Input } from './input'
import { Label } from './label'

/**
 * A set of layered sections of content, known as tab panels, displayed one at a time.
 * Built on Radix UI Tabs primitive.
 */
const meta = {
  title: 'UI/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default tabs with account and password sections.
 */
export const Default: Story = {
  args: {
    defaultValue: 'account',
    className: 'w-[400px]',
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" defaultValue="John Doe" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <Input id="username" defaultValue="@johndoe" />
        </div>
        <Button>Save changes</Button>
      </TabsContent>
      <TabsContent value="password" className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="current">Current password</Label>
          <Input id="current" type="password" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new">New password</Label>
          <Input id="new" type="password" />
        </div>
        <Button>Change password</Button>
      </TabsContent>
    </Tabs>
  ),
}

/**
 * Simple tabs with text content.
 */
export const Simple: Story = {
  args: {
    defaultValue: 'overview',
    className: 'w-[400px]',
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p className="text-sm text-muted-foreground p-4">
          Overview content goes here. This tab shows general information.
        </p>
      </TabsContent>
      <TabsContent value="analytics">
        <p className="text-sm text-muted-foreground p-4">
          Analytics content goes here. View your metrics and data.
        </p>
      </TabsContent>
      <TabsContent value="reports">
        <p className="text-sm text-muted-foreground p-4">
          Reports content goes here. Generate and view reports.
        </p>
      </TabsContent>
    </Tabs>
  ),
}

/**
 * Tabs with a disabled tab.
 */
export const WithDisabled: Story = {
  args: {
    defaultValue: 'active',
    className: 'w-[400px]',
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="active">Active</TabsTrigger>
        <TabsTrigger value="disabled" disabled>Disabled</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="active">
        <p className="text-sm text-muted-foreground p-4">
          This is the active tab content.
        </p>
      </TabsContent>
      <TabsContent value="disabled">
        <p className="text-sm text-muted-foreground p-4">
          You cannot access this content.
        </p>
      </TabsContent>
      <TabsContent value="settings">
        <p className="text-sm text-muted-foreground p-4">
          Settings content here.
        </p>
      </TabsContent>
    </Tabs>
  ),
}

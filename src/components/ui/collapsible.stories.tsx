import type { Meta, StoryObj } from '@storybook/react-vite'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible'
import { Button } from './button'
import { ChevronsUpDown } from 'lucide-react'

/**
 * An interactive component which expands/collapses a panel.
 * Built on Radix UI Collapsible primitive.
 */
const meta = {
  title: 'UI/Collapsible',
  component: Collapsible,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Collapsible>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default collapsible with toggle button.
 */
export const Default: Story = {
  args: {},
  render: () => (
    <Collapsible className="w-[350px] space-y-2">
      <div className="flex items-center justify-between space-x-4 px-4">
        <h4 className="text-sm font-semibold">
          @peduarte starred 3 repositories
        </h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm" className="w-9 p-0">
            <ChevronsUpDown className="h-4 w-4" />
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-3 font-mono text-sm">
        @radix-ui/primitives
      </div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border px-4 py-3 font-mono text-sm">
          @radix-ui/colors
        </div>
        <div className="rounded-md border px-4 py-3 font-mono text-sm">
          @stitches/react
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
}

/**
 * Collapsible open by default.
 */
export const DefaultOpen: Story = {
  args: {},
  render: () => (
    <Collapsible defaultOpen className="w-[350px] space-y-2">
      <div className="flex items-center justify-between space-x-4 px-4">
        <h4 className="text-sm font-semibold">Settings</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm" className="w-9 p-0">
            <ChevronsUpDown className="h-4 w-4" />
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border px-4 py-3 text-sm">
          Enable notifications
        </div>
        <div className="rounded-md border px-4 py-3 text-sm">
          Dark mode
        </div>
        <div className="rounded-md border px-4 py-3 text-sm">
          Auto-save
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
}

/**
 * Simple collapsible FAQ.
 */
export const FAQ: Story = {
  args: {},
  render: () => (
    <div className="w-[400px] space-y-4">
      <Collapsible className="space-y-2">
        <CollapsibleTrigger asChild>
          <Button variant="outline" className="w-full justify-between">
            What is your return policy?
            <ChevronsUpDown className="h-4 w-4" />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="rounded-md bg-muted px-4 py-3 text-sm">
            We offer a 30-day return policy on all items. Items must be in original condition.
          </div>
        </CollapsibleContent>
      </Collapsible>
      <Collapsible className="space-y-2">
        <CollapsibleTrigger asChild>
          <Button variant="outline" className="w-full justify-between">
            How long does shipping take?
            <ChevronsUpDown className="h-4 w-4" />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="rounded-md bg-muted px-4 py-3 text-sm">
            Standard shipping takes 5-7 business days. Express shipping is available for 2-3 day delivery.
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  ),
}

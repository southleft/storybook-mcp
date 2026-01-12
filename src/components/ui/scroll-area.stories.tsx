import type { Meta, StoryObj } from '@storybook/react-vite'
import { ScrollArea, ScrollBar } from './scroll-area'
import { Separator } from './separator'

/**
 * Augments native scroll functionality for custom, cross-browser styling.
 * Built on Radix UI ScrollArea primitive.
 */
const meta = {
  title: 'UI/ScrollArea',
  component: ScrollArea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

const tags = Array.from({ length: 50 }).map((_, i) => `Tag ${i + 1}`)

/**
 * Default vertical scroll area.
 */
export const Default: Story = {
  args: {},
  render: () => (
    <ScrollArea className="h-72 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium leading-none">Tags</h4>
        {tags.map((tag) => (
          <div key={tag}>
            <div className="text-sm">{tag}</div>
            <Separator className="my-2" />
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
}

/**
 * Horizontal scroll area.
 */
export const Horizontal: Story = {
  args: {},
  render: () => (
    <ScrollArea className="w-96 whitespace-nowrap rounded-md border">
      <div className="flex w-max space-x-4 p-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="w-40 shrink-0 rounded-md border p-4"
          >
            <div className="text-sm font-medium">Card {i + 1}</div>
            <p className="text-xs text-muted-foreground">
              Some content for card {i + 1}
            </p>
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}

/**
 * Scroll area with both scrollbars.
 */
export const Both: Story = {
  args: {},
  render: () => (
    <ScrollArea className="h-72 w-72 rounded-md border">
      <div className="w-[500px] p-4">
        <h4 className="mb-4 text-sm font-medium leading-none">Content</h4>
        {Array.from({ length: 20 }).map((_, i) => (
          <p key={i} className="text-sm">
            This is line {i + 1} with some extra content that makes it wider than the container.
          </p>
        ))}
      </div>
      <ScrollBar orientation="vertical" />
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}

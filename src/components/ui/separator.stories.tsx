import type { Meta, StoryObj } from '@storybook/react-vite'
import { Separator } from './separator'

/**
 * Visually or semantically separates content.
 * Built on Radix UI Separator primitive.
 */
const meta = {
  title: 'UI/Separator',
  component: Separator,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
  },
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default horizontal separator.
 */
export const Default: Story = {
  args: {
    className: 'w-[200px]',
  },
}

/**
 * Separator with content above and below.
 */
export const WithContent: Story = {
  args: {},
  render: () => (
    <div className="w-[300px]">
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none">Radix Primitives</h4>
        <p className="text-sm text-muted-foreground">
          An open-source UI component library.
        </p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center space-x-4 text-sm">
        <div>Blog</div>
        <Separator orientation="vertical" />
        <div>Docs</div>
        <Separator orientation="vertical" />
        <div>Source</div>
      </div>
    </div>
  ),
}

/**
 * Vertical separator.
 */
export const Vertical: Story = {
  args: {
    orientation: 'vertical',
  },
  render: (args) => (
    <div className="flex h-10 items-center space-x-4 text-sm">
      <div>Item One</div>
      <Separator {...args} />
      <div>Item Two</div>
      <Separator {...args} />
      <div>Item Three</div>
    </div>
  ),
}

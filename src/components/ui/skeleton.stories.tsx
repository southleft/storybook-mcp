import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from './skeleton'

/**
 * A placeholder animation to indicate loading content.
 */
const meta = {
  title: 'UI/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default skeleton rectangle.
 */
export const Default: Story = {
  args: {
    className: 'h-4 w-[200px]',
  },
}

/**
 * Skeleton as a circle (avatar placeholder).
 */
export const Circle: Story = {
  args: {
    className: 'h-12 w-12 rounded-full',
  },
}

/**
 * Card skeleton layout.
 */
export const Card: Story = {
  args: {},
  render: () => (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  ),
}

/**
 * Full card skeleton.
 */
export const FullCard: Story = {
  args: {},
  render: () => (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-[125px] w-[250px] rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  ),
}

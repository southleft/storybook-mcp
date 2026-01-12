import type { Meta, StoryObj } from '@storybook/react-vite'
import { Progress } from './progress'

/**
 * Displays an indicator showing the completion progress of a task.
 * Built on Radix UI Progress primitive.
 */
const meta = {
  title: 'UI/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100 },
    },
  },
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default progress at 0%.
 */
export const Default: Story = {
  args: {
    value: 0,
    className: 'w-[300px]',
  },
}

/**
 * Progress at 33%.
 */
export const OneThird: Story = {
  args: {
    value: 33,
    className: 'w-[300px]',
  },
}

/**
 * Progress at 66%.
 */
export const TwoThirds: Story = {
  args: {
    value: 66,
    className: 'w-[300px]',
  },
}

/**
 * Complete progress at 100%.
 */
export const Complete: Story = {
  args: {
    value: 100,
    className: 'w-[300px]',
  },
}

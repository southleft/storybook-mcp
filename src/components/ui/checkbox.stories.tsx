import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './checkbox'
import { Label } from './label'

/**
 * A control that allows the user to toggle between checked and not checked.
 * Built on Radix UI Checkbox primitive.
 */
const meta = {
  title: 'UI/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default checkbox state.
 */
export const Default: Story = {
  args: {},
}

/**
 * Checkbox in checked state.
 */
export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
}

/**
 * Disabled checkbox.
 */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

/**
 * Disabled and checked checkbox.
 */
export const DisabledChecked: Story = {
  args: {
    disabled: true,
    defaultChecked: true,
  },
}

/**
 * Checkbox with a label.
 */
export const WithLabel: Story = {
  args: {},
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms" {...args} />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  ),
}

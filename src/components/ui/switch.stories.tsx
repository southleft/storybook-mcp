import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './switch'
import { Label } from './label'

/**
 * A control that allows the user to toggle between two states.
 * Built on Radix UI Switch primitive.
 */
const meta = {
  title: 'UI/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default switch state.
 */
export const Default: Story = {
  args: {},
}

/**
 * Switch in checked state.
 */
export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
}

/**
 * Disabled switch.
 */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

/**
 * Disabled and checked switch.
 */
export const DisabledChecked: Story = {
  args: {
    disabled: true,
    defaultChecked: true,
  },
}

/**
 * Switch with a label.
 */
export const WithLabel: Story = {
  args: {},
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" {...args} />
      <Label htmlFor="airplane-mode">Airplane Mode</Label>
    </div>
  ),
}

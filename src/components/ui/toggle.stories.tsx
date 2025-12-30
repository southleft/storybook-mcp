import type { Meta, StoryObj } from '@storybook/react-vite'
import { Toggle } from './toggle'

/**
 * Toggle buttons allow users to switch between two states, such as on/off or active/inactive.
 * They are commonly used for enabling/disabling features or switching between modes.
 */
const meta: Meta<typeof Toggle> = {
  title: 'UI/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline'],
      description: 'The visual style variant of the toggle',
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
      description: 'The size of the toggle',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the toggle is disabled',
    },
    pressed: {
      control: 'boolean',
      description: 'Whether the toggle is pressed/active',
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * A default toggle button.
 */
export const Default: Story = {
  args: {
    children: 'Toggle',
  },
}

/**
 * An outline variant toggle.
 */
export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline',
  },
}

/**
 * A small toggle button.
 */
export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small',
  },
}

/**
 * A large toggle button.
 */
export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large',
  },
}

/**
 * A pressed/active toggle button.
 */
export const Pressed: Story = {
  args: {
    pressed: true,
    children: 'Active',
  },
}

/**
 * A disabled toggle button.
 */
export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled',
  },
}

/**
 * Toggle button for one-way vs return flight selection.
 */
export const FlightType: Story = {
  render: () => (
    <div className="flex gap-2">
      <Toggle pressed>One-way</Toggle>
      <Toggle>Return</Toggle>
    </div>
  ),
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label } from './label'
import { Input } from './input'
import { Checkbox } from './checkbox'

/**
 * A label component for form elements. Renders an accessible label
 * associated with controls.
 */
const meta = {
  title: 'UI/Label',
  component: Label,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default label.
 */
export const Default: Story = {
  args: {
    children: 'Email address',
  },
}

/**
 * Label with an input field.
 */
export const WithInput: Story = {
  args: {
    htmlFor: 'email',
    children: 'Email',
  },
  render: (args) => (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label {...args} />
      <Input type="email" id="email" placeholder="Enter your email" />
    </div>
  ),
}

/**
 * Label with a checkbox.
 */
export const WithCheckbox: Story = {
  args: {
    htmlFor: 'terms',
    children: 'Accept terms and conditions',
  },
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms" />
      <Label {...args} />
    </div>
  ),
}

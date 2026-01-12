import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from './textarea'
import { Label } from './label'

/**
 * A multi-line text input field for longer form content.
 */
const meta = {
  title: 'UI/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default textarea.
 */
export const Default: Story = {
  args: {
    placeholder: 'Type your message here.',
  },
}

/**
 * Textarea with a label.
 */
export const WithLabel: Story = {
  args: {
    placeholder: 'Tell us about yourself...',
    id: 'bio',
  },
  render: (args) => (
    <div className="grid w-full gap-1.5">
      <Label htmlFor="bio">Your bio</Label>
      <Textarea {...args} />
    </div>
  ),
}

/**
 * Disabled textarea.
 */
export const Disabled: Story = {
  args: {
    placeholder: 'Type your message here.',
    disabled: true,
  },
}

/**
 * Textarea with default value.
 */
export const WithText: Story = {
  args: {
    defaultValue: 'This is some default text in the textarea.',
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { HoverCard, HoverCardContent, HoverCardTrigger } from './hover-card'
import { Avatar, AvatarFallback, AvatarImage } from './avatar'
import { Button } from './button'

/**
 * For sighted users to preview content available behind a link.
 * Built on Radix UI HoverCard primitive.
 */
const meta = {
  title: 'UI/HoverCard',
  component: HoverCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof HoverCard>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default hover card with user profile.
 */
export const Default: Story = {
  args: {},
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link">@nextjs</Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex justify-between space-x-4">
          <Avatar>
            <AvatarImage src="https://github.com/vercel.png" />
            <AvatarFallback>VC</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">@nextjs</h4>
            <p className="text-sm">
              The React Framework – created and maintained by @vercel.
            </p>
            <div className="flex items-center pt-2">
              <span className="text-xs text-muted-foreground">
                Joined December 2021
              </span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
}

/**
 * Simple hover card with text.
 */
export const Simple: Story = {
  args: {},
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="outline">Hover for info</Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="text-sm">
          This is a simple hover card with some information that appears on hover.
        </p>
      </HoverCardContent>
    </HoverCard>
  ),
}

/**
 * Hover card aligned to start.
 */
export const AlignStart: Story = {
  args: {},
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="outline">Align Start</Button>
      </HoverCardTrigger>
      <HoverCardContent align="start">
        <p className="text-sm">
          This hover card is aligned to the start of the trigger.
        </p>
      </HoverCardContent>
    </HoverCard>
  ),
}

/**
 * Hover card aligned to end.
 */
export const AlignEnd: Story = {
  args: {},
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="outline">Align End</Button>
      </HoverCardTrigger>
      <HoverCardContent align="end">
        <p className="text-sm">
          This hover card is aligned to the end of the trigger.
        </p>
      </HoverCardContent>
    </HoverCard>
  ),
}

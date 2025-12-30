import type { Meta, StoryObj } from '@storybook/react-vite'
import { FlightBooking } from './FlightBooking'

/**
 * FlightBooking is a comprehensive flight search component that allows users to:
 * - Select source and destination airports with autocomplete
 * - Toggle between one-way and return trips
 * - Pick departure and return dates using calendar popovers
 *
 * The component uses shadcn/ui primitives including Command, Toggle, Popover,
 * Calendar, Card, and Button to create a cohesive booking experience.
 */
const meta: Meta<typeof FlightBooking> = {
  title: 'Components/FlightBooking',
  component: FlightBooking,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * The default flight booking form with all features enabled.
 * Users can search for one-way or return flights between airports.
 */
export const Default: Story = {}

/**
 * Example showing the flight booking component in a dark container.
 */
export const InContext: Story = {
  decorators: [
    (Story) => (
      <div className="min-h-[600px] w-full flex items-center justify-center bg-muted p-8">
        <Story />
      </div>
    ),
  ],
}

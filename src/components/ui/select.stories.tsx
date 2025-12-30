import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from './select'

/**
 * Select components allow users to choose from a list of options.
 * They are accessible and support keyboard navigation.
 */
const meta: Meta<typeof Select> = {
  title: 'UI/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * A basic select with simple options.
 */
export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="orange">Orange</SelectItem>
        <SelectItem value="grape">Grape</SelectItem>
      </SelectContent>
    </Select>
  ),
}

/**
 * A select with grouped options.
 */
export const WithGroups: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[280px]">
        <SelectValue placeholder="Select a timezone" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>North America</SelectLabel>
          <SelectItem value="est">Eastern Standard Time (EST)</SelectItem>
          <SelectItem value="cst">Central Standard Time (CST)</SelectItem>
          <SelectItem value="pst">Pacific Standard Time (PST)</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>Europe</SelectLabel>
          <SelectItem value="gmt">Greenwich Mean Time (GMT)</SelectItem>
          <SelectItem value="cet">Central European Time (CET)</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

/**
 * A passenger count select for flight booking.
 */
export const PassengerSelect: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium">Passengers</label>
      <Select defaultValue="1">
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder="Select passengers" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="1">1 Passenger</SelectItem>
          <SelectItem value="2">2 Passengers</SelectItem>
          <SelectItem value="3">3 Passengers</SelectItem>
          <SelectItem value="4">4 Passengers</SelectItem>
          <SelectItem value="5">5 Passengers</SelectItem>
          <SelectItem value="6">6+ Passengers</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}

/**
 * A travel class select for flight booking.
 */
export const TravelClassSelect: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium">Travel Class</label>
      <Select defaultValue="economy">
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder="Select class" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="economy">Economy</SelectItem>
          <SelectItem value="premium-economy">Premium Economy</SelectItem>
          <SelectItem value="business">Business</SelectItem>
          <SelectItem value="first">First Class</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}

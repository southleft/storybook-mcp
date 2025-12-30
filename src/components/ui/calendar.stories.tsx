import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Calendar } from './calendar'

/**
 * Calendar component for date selection. Built on top of react-day-picker,
 * it provides a full-featured calendar widget with navigation and date selection.
 */
const meta: Meta<typeof Calendar> = {
  title: 'UI/Calendar',
  component: Calendar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'select',
      options: ['single', 'multiple', 'range'],
      description: 'Selection mode for the calendar',
    },
    showOutsideDays: {
      control: 'boolean',
      description: 'Show days from adjacent months',
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * A basic calendar with single date selection.
 */
export const Default: Story = {
  render: function DefaultCalendar() {
    const [date, setDate] = useState<Date | undefined>(new Date())
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md border"
      />
    )
  },
}

/**
 * A calendar with a disabled past dates (useful for flight booking).
 */
export const DisabledPastDates: Story = {
  render: function DisabledPastCalendar() {
    const [date, setDate] = useState<Date | undefined>(undefined)
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
        className="rounded-md border"
      />
    )
  },
}

/**
 * A calendar for selecting a date range (useful for return flights).
 */
export const DateRange: Story = {
  render: function DateRangeCalendar() {
    const [range, setRange] = useState<{ from: Date; to?: Date } | undefined>(undefined)
    return (
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        numberOfMonths={2}
        className="rounded-md border"
      />
    )
  },
}

/**
 * A calendar with multiple date selection.
 */
export const MultipleSelection: Story = {
  render: function MultipleCalendar() {
    const [dates, setDates] = useState<Date[] | undefined>([])
    return (
      <Calendar
        mode="multiple"
        selected={dates}
        onSelect={setDates}
        className="rounded-md border"
      />
    )
  },
}

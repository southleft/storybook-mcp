import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from './command'
import { Popover, PopoverContent, PopoverTrigger } from './popover'
import { Button } from './button'

/**
 * Command is a powerful autocomplete/combobox component that supports keyboard
 * navigation, filtering, and grouping. It's ideal for search interfaces and
 * selection from large lists like airport codes.
 */
const meta: Meta<typeof Command> = {
  title: 'UI/Command',
  component: Command,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

const airports = [
  { code: 'SYD', name: 'Sydney Airport', country: 'Australia' },
  { code: 'MEL', name: 'Melbourne Airport (Tullamarine)', country: 'Australia' },
  { code: 'BNE', name: 'Brisbane Airport', country: 'Australia' },
  { code: 'PER', name: 'Perth Airport', country: 'Australia' },
  { code: 'LAX', name: 'Los Angeles International Airport', country: 'USA' },
  { code: 'JFK', name: 'John F. Kennedy International Airport', country: 'USA' },
  { code: 'ATL', name: 'Hartsfield-Jackson Atlanta International', country: 'USA' },
  { code: 'DFW', name: 'Dallas Fort Worth International', country: 'USA' },
  { code: 'LHR', name: 'Heathrow Airport', country: 'UK' },
  { code: 'CDG', name: 'Charles de Gaulle Airport', country: 'France' },
  { code: 'DXB', name: 'Dubai International Airport', country: 'UAE' },
  { code: 'HKG', name: 'Hong Kong International Airport', country: 'Hong Kong' },
]

/**
 * A basic command menu with search functionality.
 */
export const Default: Story = {
  render: () => (
    <Command className="rounded-lg border shadow-md w-[400px]">
      <CommandInput placeholder="Search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>Calendar</CommandItem>
          <CommandItem>Search</CommandItem>
          <CommandItem>Settings</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

/**
 * An airport autocomplete for flight booking.
 * This demonstrates the combobox pattern for selecting airports.
 */
export const AirportAutocomplete: Story = {
  render: function AirportAutocompleteExample() {
    const [open, setOpen] = useState(false)
    const [value, setValue] = useState('')

    const selectedAirport = airports.find((airport) => airport.code === value)

    return (
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Departure Airport</label>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-[400px] justify-between"
            >
              {selectedAirport
                ? `${selectedAirport.code} - ${selectedAirport.name}`
                : 'Select airport...'}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[400px] p-0">
            <Command>
              <CommandInput placeholder="Search airports..." />
              <CommandList>
                <CommandEmpty>No airport found.</CommandEmpty>
                <CommandGroup heading="Australia">
                  {airports
                    .filter((a) => a.country === 'Australia')
                    .map((airport) => (
                      <CommandItem
                        key={airport.code}
                        value={`${airport.code} ${airport.name}`}
                        onSelect={() => {
                          setValue(airport.code)
                          setOpen(false)
                        }}
                      >
                        <span className="font-mono font-bold mr-2">{airport.code}</span>
                        <span className="text-muted-foreground">{airport.name}</span>
                      </CommandItem>
                    ))}
                </CommandGroup>
                <CommandSeparator />
                <CommandGroup heading="USA">
                  {airports
                    .filter((a) => a.country === 'USA')
                    .map((airport) => (
                      <CommandItem
                        key={airport.code}
                        value={`${airport.code} ${airport.name}`}
                        onSelect={() => {
                          setValue(airport.code)
                          setOpen(false)
                        }}
                      >
                        <span className="font-mono font-bold mr-2">{airport.code}</span>
                        <span className="text-muted-foreground">{airport.name}</span>
                      </CommandItem>
                    ))}
                </CommandGroup>
                <CommandSeparator />
                <CommandGroup heading="International">
                  {airports
                    .filter((a) => !['Australia', 'USA'].includes(a.country))
                    .map((airport) => (
                      <CommandItem
                        key={airport.code}
                        value={`${airport.code} ${airport.name}`}
                        onSelect={() => {
                          setValue(airport.code)
                          setOpen(false)
                        }}
                      >
                        <span className="font-mono font-bold mr-2">{airport.code}</span>
                        <span className="text-muted-foreground">{airport.name}</span>
                      </CommandItem>
                    ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
    )
  },
}

/**
 * Command dialog for keyboard shortcuts (Cmd+K pattern).
 */
export const CommandDialogExample: Story = {
  render: function CommandDialogStory() {
    const [open, setOpen] = useState(false)

    return (
      <>
        <Button onClick={() => setOpen(true)} variant="outline">
          Press Cmd+K or click here
        </Button>
        <CommandDialog open={open} onOpenChange={setOpen}>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Actions">
              <CommandItem onSelect={() => setOpen(false)}>New Booking</CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>Search Flights</CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>My Trips</CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Help">
              <CommandItem onSelect={() => setOpen(false)}>Documentation</CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>Support</CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>
      </>
    )
  },
}

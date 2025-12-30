'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Toggle } from '@/components/ui/toggle'
import { cn } from '@/lib/utils'

const airports = [
  { code: 'SYD', name: 'Sydney Airport', country: 'Australia' },
  { code: 'MEL', name: 'Melbourne Airport (Tullamarine)', country: 'Australia' },
  { code: 'BNE', name: 'Brisbane Airport', country: 'Australia' },
  { code: 'PER', name: 'Perth Airport', country: 'Australia' },
  { code: 'LAX', name: 'Los Angeles International Airport', country: 'USA' },
  { code: 'JFK', name: 'John F. Kennedy International Airport', country: 'USA' },
  { code: 'ATL', name: 'Hartsfield-Jackson Atlanta International Airport', country: 'USA' },
  { code: 'DFW', name: 'Dallas Fort Worth International Airport', country: 'USA' },
  { code: 'LHR', name: 'Heathrow Airport', country: 'UK' },
  { code: 'CDG', name: 'Charles de Gaulle Airport', country: 'France' },
  { code: 'DXB', name: 'Dubai International Airport', country: 'UAE' },
  { code: 'HKG', name: 'Hong Kong International Airport', country: 'Hong Kong' },
]

interface AirportSelectProps {
  label: string
  value: string
  onChange: (code: string) => void
}

function AirportSelect({ label, value, onChange }: AirportSelectProps) {
  const [open, setOpen] = useState(false)
  const selectedAirport = airports.find((airport) => airport.code === value)

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium">{label}</label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between"
          >
            {selectedAirport
              ? `${selectedAirport.code} - ${selectedAirport.name}`
              : 'Select airport...'}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[400px] p-0" align="start">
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
                        onChange(airport.code)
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
                        onChange(airport.code)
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
                        onChange(airport.code)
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
}

interface DatePickerProps {
  label: string
  value: Date | undefined
  onChange: (date: Date | undefined) => void
}

function DatePicker({ label, value, onChange }: DatePickerProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium">{label}</label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              'w-full justify-start text-left font-normal',
              !value && 'text-muted-foreground'
            )}
          >
            {value ? (
              value.toLocaleDateString('en-US', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })
            ) : (
              <span>Select date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={value}
            onSelect={(date) => {
              onChange(date)
              setOpen(false)
            }}
            disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}

export function FlightBooking() {
  const [fromAirport, setFromAirport] = useState('')
  const [toAirport, setToAirport] = useState('')
  const [isReturn, setIsReturn] = useState(false)
  const [departureDate, setDepartureDate] = useState<Date | undefined>()
  const [returnDate, setReturnDate] = useState<Date | undefined>()

  const handleSearch = () => {
    console.log({
      from: fromAirport,
      to: toAirport,
      tripType: isReturn ? 'return' : 'one-way',
      departureDate,
      returnDate: isReturn ? returnDate : undefined,
    })
  }

  return (
    <Card className="w-full max-w-[500px]">
      <CardHeader>
        <CardTitle>Book a Flight</CardTitle>
        <CardDescription>Search for available flights to your destination</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Trip Type Toggle */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Trip Type</label>
          <div className="flex gap-2">
            <Toggle
              pressed={!isReturn}
              onPressedChange={() => setIsReturn(false)}
              variant="outline"
              className="flex-1"
            >
              One-way
            </Toggle>
            <Toggle
              pressed={isReturn}
              onPressedChange={() => setIsReturn(true)}
              variant="outline"
              className="flex-1"
            >
              Return
            </Toggle>
          </div>
        </div>

        {/* Airport Selection */}
        <AirportSelect
          label="From"
          value={fromAirport}
          onChange={setFromAirport}
        />
        <AirportSelect
          label="To"
          value={toAirport}
          onChange={setToAirport}
        />

        {/* Date Selection */}
        <div className={cn('grid gap-4', isReturn ? 'grid-cols-2' : 'grid-cols-1')}>
          <DatePicker
            label="Departure Date"
            value={departureDate}
            onChange={setDepartureDate}
          />
          {isReturn && (
            <DatePicker
              label="Return Date"
              value={returnDate}
              onChange={setReturnDate}
            />
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" size="lg" onClick={handleSearch}>
          Search Flights
        </Button>
      </CardFooter>
    </Card>
  )
}

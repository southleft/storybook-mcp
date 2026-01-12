import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { CalendarIcon, MapPin, Users, BedDouble, Loader2 } from 'lucide-react';

const meta: Meta = {
  title: 'Generated/Hotel Booking Form States',
  id: 'hotel-booking-form-states-c1d9debd',
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Book Your Stay</CardTitle>
          <CardDescription>Find and book the perfect hotel for your trip</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="location" 
                  placeholder="Enter city or hotel name"
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Check-in</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      Select date
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" />
                  </PopoverContent>
                </Popover>
              </div>
              
              <div className="space-y-2">
                <Label>Check-out</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      Select date
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Guests</Label>
              <Select>
                <SelectTrigger>
                  <Users className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Select number of guests" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Guest</SelectItem>
                  <SelectItem value="2">2 Guests</SelectItem>
                  <SelectItem value="3">3 Guests</SelectItem>
                  <SelectItem value="4">4 Guests</SelectItem>
                  <SelectItem value="5">5 Guests</SelectItem>
                  <SelectItem value="6">6 Guests</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Room Type</Label>
              <Select>
                <SelectTrigger>
                  <BedDouble className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Select room type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="deluxe">Deluxe</SelectItem>
                  <SelectItem value="suite">Suite</SelectItem>
                  <SelectItem value="penthouse">Penthouse</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="mt-6">
              <Button variant="default" className="w-full">
                Search Rooms
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  ),
};

export const ValidationState: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Book Your Stay</CardTitle>
          <CardDescription>Find and book the perfect hotel for your trip</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Alert variant="destructive">
              <AlertDescription>
                Please correct the following errors: Location is required, Check-out date must be after check-in date.
              </AlertDescription>
            </Alert>
            
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="location" 
                  placeholder="Enter city or hotel name"
                  className="pl-10 border-destructive"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Check-in</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      Dec 25, 2024
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" />
                  </PopoverContent>
                </Popover>
              </div>
              
              <div className="space-y-2">
                <Label>Check-out</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal border-destructive">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      Dec 20, 2024
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Guests</Label>
              <Select>
                <SelectTrigger>
                  <Users className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="2 Guests" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Guest</SelectItem>
                  <SelectItem value="2">2 Guests</SelectItem>
                  <SelectItem value="3">3 Guests</SelectItem>
                  <SelectItem value="4">4 Guests</SelectItem>
                  <SelectItem value="5">5 Guests</SelectItem>
                  <SelectItem value="6">6 Guests</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Room Type</Label>
              <Select>
                <SelectTrigger>
                  <BedDouble className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Deluxe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="deluxe">Deluxe</SelectItem>
                  <SelectItem value="suite">Suite</SelectItem>
                  <SelectItem value="penthouse">Penthouse</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="mt-6">
              <Button variant="default" className="w-full">
                Search Rooms
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  ),
};

export const LoadingState: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <Card className="w-full max-w-md">
        <CardHeader>
          <Skeleton className="h-7 w-40 mb-2" />
          <Skeleton className="h-4 w-full" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-10 w-full" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-10 w-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-10 w-full" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Skeleton className="h-4 w-14" />
              <Skeleton className="h-10 w-full" />
            </div>
            
            <div className="space-y-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-10 w-full" />
            </div>
            
            <div className="mt-6">
              <Button variant="default" className="w-full" disabled>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Searching...
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  ),
};

export const SuccessState: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle>Grand Plaza Hotel</CardTitle>
            <Badge variant="destructive">Best Deal</Badge>
          </div>
          <CardDescription>Downtown • 4.8 ⭐ (1,234 reviews)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <img 
              src="https://picsum.photos/400/200?random=1" 
              alt="Hotel room" 
              className="w-full h-40 object-cover rounded-md"
            />
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Check-in</span>
                <span className="text-sm font-medium">Dec 25, 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Check-out</span>
                <span className="text-sm font-medium">Dec 28, 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Guests</span>
                <span className="text-sm font-medium">2 Adults</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Room Type</span>
                <span className="text-sm font-medium">Deluxe Suite</span>
              </div>
              
              <div className="border-t pt-3 mt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-2xl font-bold text-primary">$299/night</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">3 nights • Includes taxes</p>
              </div>
            </div>
            
            <div className="mt-6">
              <Button variant="default" className="w-full">
                Book Now
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  ),
};
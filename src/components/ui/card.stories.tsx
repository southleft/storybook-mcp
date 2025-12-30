import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
} from './card'
import { Button } from './button'
import { Input } from './input'
import { Label } from './label'

/**
 * Cards are containers used to group related content and actions. They provide
 * a clear visual hierarchy and are commonly used for displaying information in
 * a structured format.
 */
const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * A basic card with header, content, and footer.
 */
export const Default: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card Description</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card Content</p>
      </CardContent>
      <CardFooter>
        <p>Card Footer</p>
      </CardFooter>
    </Card>
  ),
}

/**
 * A card with a form for user input.
 */
export const WithForm: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Name of your project" />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  ),
}

/**
 * A flight booking card example.
 */
export const FlightBooking: Story = {
  render: () => (
    <Card className="w-[400px]">
      <CardHeader>
        <CardTitle>Book a Flight</CardTitle>
        <CardDescription>Search for available flights</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <div className="flex flex-col space-y-1.5">
            <Label htmlFor="from">From</Label>
            <Input id="from" placeholder="Departure city" />
          </div>
          <div className="flex flex-col space-y-1.5">
            <Label htmlFor="to">To</Label>
            <Input id="to" placeholder="Destination city" />
          </div>
          <div className="flex flex-col space-y-1.5">
            <Label htmlFor="date">Departure Date</Label>
            <Input id="date" type="date" />
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Search Flights</Button>
      </CardFooter>
    </Card>
  ),
}

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { CalendarDays, MapPin, Star } from 'lucide-react';

const meta: Meta<typeof Card> = {
  title: 'Generated/Card with Header Content Footer',
  id: 'card-with-header-content-footer-14c068b5',
  component: Card,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="p-6">
      <Card className="w-80">
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>
            Card description goes here. This provides context about the card content.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            This is the main content area of the card. You can put any content here.
          </p>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline">Cancel</Button>
          <Button>Save changes</Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const ProductCard: Story = {
  render: () => (
    <div className="p-6">
      <Card className="w-80">
        <CardHeader className="pb-4">
          <div className="aspect-video relative rounded-lg overflow-hidden mb-4">
            <img
              src="https://picsum.photos/320/180?random=1"
              alt="Product"
              className="object-cover w-full h-full"
            />
          </div>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">Premium Headphones</CardTitle>
            <Badge variant="secondary">New</Badge>
          </div>
          <CardDescription>
            High-quality wireless headphones with noise cancellation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">(128 reviews)</span>
          </div>
          <div className="text-2xl font-bold">$299.99</div>
        </CardContent>
        <CardFooter className="pt-4">
          <div className="flex space-x-2 w-full">
            <Button variant="outline" className="flex-1">
              Add to Cart
            </Button>
            <Button className="flex-1">
              Buy Now
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const UserProfile: Story = {
  render: () => (
    <div className="p-6">
      <Card className="w-80">
        <CardHeader className="flex flex-row items-center space-y-0 pb-4">
          <Avatar className="h-12 w-12 mr-4">
            <AvatarImage src="https://picsum.photos/48/48?random=2" alt="User" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-lg">John Doe</CardTitle>
            <CardDescription>Software Engineer</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>San Francisco, CA</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <CalendarDays className="w-4 h-4" />
            <span>Joined March 2023</span>
          </div>
          <p className="text-sm">
            Passionate about creating beautiful and functional user interfaces. 
            Love working with React and modern web technologies.
          </p>
        </CardContent>
        <CardFooter className="pt-4">
          <div className="flex space-x-2 w-full">
            <Button variant="outline" className="flex-1">
              Follow
            </Button>
            <Button className="flex-1">
              Message
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const EventCard: Story = {
  render: () => (
    <div className="p-6">
      <Card className="w-80">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-xl">Tech Conference 2024</CardTitle>
              <CardDescription className="mt-2">
                Join us for the biggest tech event of the year
              </CardDescription>
            </div>
            <Badge>Featured</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm">
              <CalendarDays className="w-4 h-4 text-muted-foreground" />
              <span>March 15-17, 2024</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span>Convention Center, Downtown</span>
            </div>
          </div>
          <div className="pt-2">
            <div className="text-sm text-muted-foreground mb-2">Featured Speakers:</div>
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <Avatar key={i} className="h-8 w-8 border-2 border-background">
                  <AvatarImage src={`https://picsum.photos/32/32?random=${i + 10}`} alt={`Speaker ${i}`} />
                  <AvatarFallback>S{i}</AvatarFallback>
                </Avatar>
              ))}
              <div className="h-8 w-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                <span className="text-xs text-muted-foreground">+12</span>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col space-y-3">
          <div className="flex justify-between items-center w-full text-sm">
            <span className="text-muted-foreground">Early Bird</span>
            <span className="font-semibold">$199</span>
          </div>
          <Button className="w-full">
            Register Now
          </Button>
        </CardFooter>
      </Card>
    </div>
  ),
};
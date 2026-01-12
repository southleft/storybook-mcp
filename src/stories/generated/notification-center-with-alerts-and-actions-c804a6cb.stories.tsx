import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Terminal, AlertCircle, Bell } from 'lucide-react';

const meta: Meta = {
  title: 'Generated/Notification Center with Alerts and Actions',
  id: 'notification-center-with-alerts-and-actions-c804a6cb',
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const WithNotifications: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <div className="w-96 bg-background border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            <h2 className="text-lg font-semibold">Notifications</h2>
            <Badge variant="secondary">3</Badge>
          </div>
          <Button variant="outline" size="sm">View All</Button>
        </div>
        
        <div className="space-y-4">
          <Alert variant="default">
            <Terminal className="h-4 w-4" />
            <AlertTitle>System Update Available</AlertTitle>
            <AlertDescription>
              A new version is ready to install. Update now to get the latest features.
            </AlertDescription>
            <div className="flex gap-2 mt-3">
              <Button variant="ghost" size="sm">Mark Read</Button>
              <Button variant="destructive" size="sm">Delete</Button>
            </div>
          </Alert>

          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Payment Failed</AlertTitle>
            <AlertDescription>
              Your subscription payment could not be processed. Please update your payment method.
            </AlertDescription>
            <div className="flex gap-2 mt-3">
              <Button variant="ghost" size="sm">Mark Read</Button>
              <Button variant="destructive" size="sm">Delete</Button>
            </div>
          </Alert>

          <Alert variant="default">
            <Terminal className="h-4 w-4" />
            <AlertTitle>New Feature Released</AlertTitle>
            <AlertDescription>
              Check out our new dashboard analytics feature to track your progress.
            </AlertDescription>
            <div className="flex gap-2 mt-3">
              <Button variant="ghost" size="sm">Mark Read</Button>
              <Button variant="destructive" size="sm">Delete</Button>
            </div>
          </Alert>
        </div>
      </div>
    </div>
  ),
};

export const EmptyState: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <div className="w-96 bg-background border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            <h2 className="text-lg font-semibold">Notifications</h2>
            <Badge variant="secondary">0</Badge>
          </div>
          <Button variant="outline" size="sm" disabled>View All</Button>
        </div>
        
        <div className="text-center py-8">
          <Bell className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground mb-4">
            No notifications yet. Enable notifications to stay updated.
          </p>
          <Button variant="default">Enable Notifications</Button>
        </div>
      </div>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold mb-4">Button Variants</h3>
          <div className="flex flex-wrap gap-2">
            <Button variant="default">Default</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Button Sizes</h3>
          <div className="flex items-center gap-2">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Badge Variants</h3>
          <div className="flex gap-2">
            <Badge variant="default">Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Alert Variants</h3>
          <div className="space-y-4">
            <Alert variant="default">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Default Alert</AlertTitle>
              <AlertDescription>This is a default alert variant.</AlertDescription>
            </Alert>
            
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Destructive Alert</AlertTitle>
              <AlertDescription>This is a destructive alert variant.</AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </div>
  ),
};
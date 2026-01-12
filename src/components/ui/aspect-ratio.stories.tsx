import type { Meta, StoryObj } from '@storybook/react-vite'
import { AspectRatio } from './aspect-ratio'

/**
 * Displays content within a desired ratio.
 * Built on Radix UI AspectRatio primitive.
 */
const meta = {
  title: 'UI/AspectRatio',
  component: AspectRatio,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    ratio: {
      control: { type: 'number', min: 0.1, max: 4, step: 0.1 },
    },
  },
} satisfies Meta<typeof AspectRatio>

export default meta
type Story = StoryObj<typeof meta>

/**
 * 16:9 aspect ratio (default for video).
 */
export const Default: Story = {
  args: {
    ratio: 16 / 9,
  },
  render: (args) => (
    <div className="w-[400px]">
      <AspectRatio {...args} className="bg-muted rounded-md">
        <div className="flex h-full items-center justify-center text-muted-foreground">
          16:9 Ratio
        </div>
      </AspectRatio>
    </div>
  ),
}

/**
 * Square aspect ratio (1:1).
 */
export const Square: Story = {
  args: {
    ratio: 1,
  },
  render: (args) => (
    <div className="w-[300px]">
      <AspectRatio {...args} className="bg-muted rounded-md">
        <div className="flex h-full items-center justify-center text-muted-foreground">
          1:1 Ratio
        </div>
      </AspectRatio>
    </div>
  ),
}

/**
 * Portrait aspect ratio (3:4).
 */
export const Portrait: Story = {
  args: {
    ratio: 3 / 4,
  },
  render: (args) => (
    <div className="w-[300px]">
      <AspectRatio {...args} className="bg-muted rounded-md">
        <div className="flex h-full items-center justify-center text-muted-foreground">
          3:4 Ratio
        </div>
      </AspectRatio>
    </div>
  ),
}

/**
 * With an image.
 */
export const WithImage: Story = {
  args: {
    ratio: 16 / 9,
  },
  render: (args) => (
    <div className="w-[400px]">
      <AspectRatio {...args}>
        <img
          src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
          alt="Photo by Drew Beamer"
          className="h-full w-full rounded-md object-cover"
        />
      </AspectRatio>
    </div>
  ),
}

/**
 * Cinematic aspect ratio (21:9).
 */
export const Cinematic: Story = {
  args: {
    ratio: 21 / 9,
  },
  render: (args) => (
    <div className="w-[500px]">
      <AspectRatio {...args} className="bg-muted rounded-md">
        <div className="flex h-full items-center justify-center text-muted-foreground">
          21:9 Cinematic Ratio
        </div>
      </AspectRatio>
    </div>
  ),
}

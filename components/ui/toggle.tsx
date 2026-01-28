"use client"

import * as React from "react"
import * as TogglePrimitive from "@radix-ui/react-toggle"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const toggleVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium hover:bg-muted hover:text-muted-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] outline-none transition-[color,box-shadow] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline:
          "border border-input bg-transparent shadow-xs hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-9 px-2 min-w-9",
        sm: "h-8 px-1.5 min-w-8",
        lg: "h-10 px-2.5 min-w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }

// --- Previews ---
import { preview } from "@/lib/next-previews"
import { Bold, Italic, Underline } from "lucide-react"

export const previews = [
  preview("Default", () => (
    <Toggle aria-label="Toggle bold">
      <Bold className="size-4" />
    </Toggle>
  )),

  preview("With Text", () => (
    <Toggle aria-label="Toggle italic">
      <Italic className="size-4" />
      Italic
    </Toggle>
  )),

  preview("Outline Variant", () => (
    <Toggle variant="outline" aria-label="Toggle underline">
      <Underline className="size-4" />
    </Toggle>
  )),

  preview("Sizes", () => (
    <div className="flex items-center gap-2">
      <Toggle size="sm" aria-label="Small">
        <Bold className="size-4" />
      </Toggle>
      <Toggle size="default" aria-label="Default">
        <Bold className="size-4" />
      </Toggle>
      <Toggle size="lg" aria-label="Large">
        <Bold className="size-4" />
      </Toggle>
    </div>
  )),

  preview("Text Formatting Bar", () => (
    <div className="flex items-center gap-1 rounded-md border p-1">
      <Toggle size="sm" aria-label="Bold">
        <Bold className="size-4" />
      </Toggle>
      <Toggle size="sm" aria-label="Italic">
        <Italic className="size-4" />
      </Toggle>
      <Toggle size="sm" aria-label="Underline">
        <Underline className="size-4" />
      </Toggle>
    </div>
  )),
]

import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }

// --- Previews ---
import { preview } from "@/lib/next-previews"

export const previews = [
  preview("Default", () => (
    <Input placeholder="Enter your email..." className="max-w-sm" />
  )),

  preview("Types", () => (
    <div className="flex flex-col gap-3 max-w-sm">
      <Input type="text" placeholder="Text input" />
      <Input type="email" placeholder="email@example.com" />
      <Input type="password" placeholder="Password" />
      <Input type="number" placeholder="0" />
      <Input type="search" placeholder="Search..." />
    </div>
  )),

  preview("States", () => (
    <div className="flex flex-col gap-3 max-w-sm">
      <Input placeholder="Default" />
      <Input placeholder="Disabled" disabled />
      <Input placeholder="With value" defaultValue="Hello world" />
      <Input placeholder="Invalid" aria-invalid="true" />
    </div>
  )),

  preview("With Labels", () => (
    <div className="flex flex-col gap-4 max-w-sm">
      <div className="space-y-2">
        <label className="text-sm font-medium">Email</label>
        <Input type="email" placeholder="you@example.com" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Password</label>
        <Input type="password" placeholder="Enter password" />
        <p className="text-xs text-muted-foreground">Must be at least 8 characters.</p>
      </div>
    </div>
  )),
]

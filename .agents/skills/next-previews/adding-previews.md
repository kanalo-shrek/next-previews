# Adding Previews

## Import

```tsx
import { preview } from "@/lib/next-previews"
```

## API Styles

### Raw JSX (Simplest)

For quick single previews:

```tsx
export const previews = <Button>Click me</Button>
```

### Single Preview with Title

```tsx
export const previews = preview("Primary Button", () => (
  <Button variant="primary">Click me</Button>
))
```

### Multiple Previews

```tsx
export const previews = [
  preview("Default", () => <Button>Click</Button>),
  preview("Secondary", () => <Button variant="secondary">Click</Button>),
  preview("Destructive", () => <Button variant="destructive">Delete</Button>),
  preview("Disabled", () => <Button disabled>Can't click</Button>),
]
```

## State Previews

Show all component states:

```tsx
interface FormProps {
  state?: "default" | "loading" | "error" | "success"
  errorMessage?: string
}

export function Form({ state = "default", errorMessage }: FormProps) {
  // component implementation
}

export const previews = [
  preview("Default", () => <Form />),
  preview("Loading", () => <Form state="loading" />),
  preview("Error", () => <Form state="error" errorMessage="Invalid input" />),
  preview("Success", () => <Form state="success" />),
]
```

## Composition Patterns

### Single vs Collection

```tsx
export const previews = [
  preview("Single Card", () => (
    <PricingCard name="Pro" price="$19" />
  )),

  preview("Pricing Table", () => (
    <div className="flex gap-4">
      <PricingCard name="Free" price="$0" />
      <PricingCard name="Pro" price="$19" popular />
      <PricingCard name="Enterprise" price="$99" />
    </div>
  )),
]
```

### With Container Styling

```tsx
export const previews = [
  preview("Dashboard Layout", () => (
    <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
      <StatsCard title="Revenue" value="$45k" change={12} />
      <StatsCard title="Users" value="2,350" change={-3} />
    </div>
  )),
]
```

## Props Variations

```tsx
export const previews = [
  preview("Small", () => <Avatar size="sm" name="John" />),
  preview("Medium", () => <Avatar size="md" name="John" />),
  preview("Large", () => <Avatar size="lg" name="John" />),
  preview("With Image", () => <Avatar name="John" src="/john.jpg" />),
  preview("Fallback", () => <Avatar name="John Doe" />),
]
```

## Interactive Previews

Client components with state work in previews:

```tsx
"use client"

export function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>
}

export const previews = preview("Counter", () => <Counter />)
```

## File Location

Previews are colocated with the component:

```
components/ui/button.tsx     # Component + previews in same file
```

The plugin auto-discovers files with `export const previews`.

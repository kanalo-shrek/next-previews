# Best Practices

## Preview All Variants

Show every variant a component supports:

```tsx
export const previews = [
  preview("Variants", () => (
    <div className="flex flex-wrap gap-2">
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  )),

  preview("Sizes", () => (
    <div className="flex items-center gap-2">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
    </div>
  )),
]
```

## Preview All States

Loading, error, success, disabled, empty:

```tsx
export const previews = [
  preview("Default", () => <DataTable data={sampleData} />),
  preview("Loading", () => <DataTable loading />),
  preview("Empty", () => <DataTable data={[]} />),
  preview("Error", () => <DataTable error="Failed to load" />),
  preview("Disabled", () => <DataTable data={sampleData} disabled />),
]
```

## Use Realistic Data

Don't use "Lorem ipsum". Use realistic examples:

```tsx
// Bad
preview("User", () => <UserCard name="Test User" email="test@test.com" />)

// Good
preview("User", () => (
  <UserCard
    name="Sarah Chen"
    email="sarah.chen@acme.com"
    role="Senior Engineer"
    avatar="/avatars/sarah.jpg"
  />
))
```

## Preview Edge Cases

```tsx
export const previews = [
  // Normal case
  preview("Default", () => <List items={["Apple", "Banana", "Cherry"]} />),

  // Edge cases
  preview("Empty", () => <List items={[]} />),
  preview("Single Item", () => <List items={["Only one"]} />),
  preview("Many Items", () => <List items={Array(50).fill("Item")} />),
  preview("Long Text", () => (
    <List items={["This is a very long item that might overflow the container"]} />
  )),
  preview("Special Chars", () => <List items={["<script>alert('xss')</script>"]} />),
]
```

## Design for Viewport Switching

The preview UI has mobile/tablet/desktop toggles. Make sure previews demonstrate responsive behavior:

```tsx
export const previews = [
  preview("Responsive Grid", () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>One</Card>
      <Card>Two</Card>
      <Card>Three</Card>
      <Card>Four</Card>
    </div>
  )),
]
```

## Design for Theme Switching

Use Tailwind dark mode classes so components work with the theme toggle:

```tsx
// Good - works in light and dark
<div className="bg-white dark:bg-slate-900 text-black dark:text-white">

// Also good - uses CSS variables from shadcn
<div className="bg-background text-foreground">
```

## Group Related Previews

```tsx
export const previews = [
  // Input states
  preview("Input - Default", () => <Input placeholder="Type here..." />),
  preview("Input - Filled", () => <Input value="Hello world" />),
  preview("Input - Disabled", () => <Input disabled value="Can't edit" />),
  preview("Input - Error", () => <Input aria-invalid value="Invalid" />),

  // With labels
  preview("With Label", () => (
    <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  )),
]
```

## Preview Composition

Show how components work together:

```tsx
export const previews = [
  preview("Standalone", () => <Button>Submit</Button>),

  preview("In Form", () => (
    <form className="space-y-4 w-[300px]">
      <Input placeholder="Email" type="email" />
      <Input placeholder="Password" type="password" />
      <Button className="w-full">Sign In</Button>
    </form>
  )),

  preview("In Card", () => (
    <Card className="w-[300px]">
      <CardContent className="pt-6">
        <Button className="w-full">Action</Button>
      </CardContent>
    </Card>
  )),
]
```

## When to Add Previews

Always add previews when:
- Creating a new reusable component
- Adding a new variant or size
- A component has multiple states (loading, error, etc.)
- Building complex composite components
- You want to document component usage

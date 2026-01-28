// Previews layout - nested under root layout, no html/body tags

export const metadata = {
  title: "Component Previews",
}

export default function PreviewsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Just a wrapper div - html/body come from app/layout.tsx
  return (
    <div className="min-h-screen bg-background">
      {children}
    </div>
  )
}

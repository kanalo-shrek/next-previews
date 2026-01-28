import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { preview } from "@/lib/next-previews"
import { Check } from "lucide-react"

interface PricingCardProps {
  name: string
  price: string
  description: string
  features: string[]
  popular?: boolean
  buttonText?: string
}

export function PricingCard({
  name,
  price,
  description,
  features,
  popular = false,
  buttonText = "Get started",
}: PricingCardProps) {
  return (
    <Card className={`w-[300px] ${popular ? "border-primary shadow-lg" : ""}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{name}</CardTitle>
          {popular && <Badge>Popular</Badge>}
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold">{price}</span>
          <span className="text-muted-foreground">/month</span>
        </div>
        <ul className="grid gap-2 text-sm">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button className="w-full" variant={popular ? "default" : "outline"}>
          {buttonText}
        </Button>
      </CardFooter>
    </Card>
  )
}

export const previews = [
  preview("Free Tier", () => (
    <PricingCard
      name="Free"
      price="$0"
      description="For individuals getting started"
      features={[
        "Up to 3 projects",
        "Basic analytics",
        "Community support",
      ]}
    />
  )),

  preview("Pro Tier", () => (
    <PricingCard
      name="Pro"
      price="$19"
      description="For growing teams"
      features={[
        "Unlimited projects",
        "Advanced analytics",
        "Priority support",
        "Custom integrations",
        "Team collaboration",
      ]}
      popular
    />
  )),

  preview("Enterprise", () => (
    <PricingCard
      name="Enterprise"
      price="$99"
      description="For large organizations"
      features={[
        "Everything in Pro",
        "SSO & SAML",
        "Dedicated support",
        "Custom contracts",
        "SLA guarantees",
        "On-premise option",
      ]}
      buttonText="Contact sales"
    />
  )),

  preview("Pricing Table", () => (
    <div className="flex gap-4">
      <PricingCard
        name="Free"
        price="$0"
        description="Get started"
        features={["3 projects", "Basic analytics"]}
      />
      <PricingCard
        name="Pro"
        price="$19"
        description="For teams"
        features={["Unlimited projects", "Advanced analytics", "Priority support"]}
        popular
      />
      <PricingCard
        name="Enterprise"
        price="$99"
        description="For orgs"
        features={["Everything in Pro", "SSO", "Dedicated support"]}
        buttonText="Contact sales"
      />
    </div>
  )),
]

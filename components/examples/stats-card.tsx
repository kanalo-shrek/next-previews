import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { preview } from "@/lib/next-previews"
import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Activity } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string
  change: number
  changeLabel: string
  icon: React.ReactNode
}

export function StatsCard({ title, value, change, changeLabel, icon }: StatsCardProps) {
  const isPositive = change >= 0

  return (
    <Card className="w-[280px]">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center text-muted-foreground">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center gap-1 mt-1">
          <Badge
            variant={isPositive ? "default" : "destructive"}
            className="h-5 px-1.5 text-xs font-medium"
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3 mr-0.5" />
            ) : (
              <TrendingDown className="h-3 w-3 mr-0.5" />
            )}
            {isPositive ? "+" : ""}{change}%
          </Badge>
          <span className="text-xs text-muted-foreground">{changeLabel}</span>
        </div>
      </CardContent>
    </Card>
  )
}

export const previews = [
  preview("Revenue", () => (
    <StatsCard
      title="Total Revenue"
      value="$45,231.89"
      change={20.1}
      changeLabel="from last month"
      icon={<DollarSign className="h-4 w-4" />}
    />
  )),

  preview("Users", () => (
    <StatsCard
      title="Active Users"
      value="2,350"
      change={180.1}
      changeLabel="from last month"
      icon={<Users className="h-4 w-4" />}
    />
  )),

  preview("Sales (Negative)", () => (
    <StatsCard
      title="Sales"
      value="12,234"
      change={-4.5}
      changeLabel="from last month"
      icon={<ShoppingCart className="h-4 w-4" />}
    />
  )),

  preview("Activity", () => (
    <StatsCard
      title="Active Now"
      value="573"
      change={12}
      changeLabel="since last hour"
      icon={<Activity className="h-4 w-4" />}
    />
  )),

  preview("Dashboard Grid", () => (
    <div className="grid grid-cols-2 gap-4">
      <StatsCard
        title="Total Revenue"
        value="$45,231.89"
        change={20.1}
        changeLabel="from last month"
        icon={<DollarSign className="h-4 w-4" />}
      />
      <StatsCard
        title="Subscriptions"
        value="+2,350"
        change={180.1}
        changeLabel="from last month"
        icon={<Users className="h-4 w-4" />}
      />
      <StatsCard
        title="Sales"
        value="+12,234"
        change={19}
        changeLabel="from last month"
        icon={<ShoppingCart className="h-4 w-4" />}
      />
      <StatsCard
        title="Active Now"
        value="+573"
        change={-2}
        changeLabel="since last hour"
        icon={<Activity className="h-4 w-4" />}
      />
    </div>
  )),
]

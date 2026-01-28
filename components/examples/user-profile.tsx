import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { preview } from "@/lib/next-previews"
import { MapPin, Link as LinkIcon, Calendar, Mail, MoreHorizontal } from "lucide-react"

interface UserProfileProps {
  name: string
  username: string
  avatar: string
  bio?: string
  location?: string
  website?: string
  joinDate: string
  following: number
  followers: number
  isFollowing?: boolean
  isVerified?: boolean
}

export function UserProfile({
  name,
  username,
  avatar,
  bio,
  location,
  website,
  joinDate,
  following,
  followers,
  isFollowing = false,
  isVerified = false,
}: UserProfileProps) {
  return (
    <Card className="w-[380px]">
      <CardHeader className="pb-0">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-xl font-bold">
              {avatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg">{name}</h3>
                {isVerified && (
                  <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                    ✓
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">@{username}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="grid gap-4 pt-4">
        {bio && <p className="text-sm">{bio}</p>}

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          {location && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {location}
            </span>
          )}
          {website && (
            <span className="flex items-center gap-1">
              <LinkIcon className="h-3.5 w-3.5" />
              <a href="#" className="text-primary hover:underline">{website}</a>
            </span>
          )}
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            Joined {joinDate}
          </span>
        </div>

        <div className="flex gap-4 text-sm">
          <span>
            <strong>{following.toLocaleString()}</strong>{" "}
            <span className="text-muted-foreground">Following</span>
          </span>
          <span>
            <strong>{followers.toLocaleString()}</strong>{" "}
            <span className="text-muted-foreground">Followers</span>
          </span>
        </div>

        <div className="flex gap-2">
          <Button className="flex-1" variant={isFollowing ? "outline" : "default"}>
            {isFollowing ? "Following" : "Follow"}
          </Button>
          <Button variant="outline" size="icon">
            <Mail className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export const previews = [
  preview("Default", () => (
    <UserProfile
      name="Sarah Chen"
      username="sarahchen"
      avatar="SC"
      bio="Design engineer at Vercel. Building beautiful interfaces and design systems."
      location="San Francisco, CA"
      website="sarah.dev"
      joinDate="March 2020"
      following={284}
      followers={12400}
      isVerified
    />
  )),

  preview("Following", () => (
    <UserProfile
      name="Alex Rivera"
      username="arivera"
      avatar="AR"
      bio="Full-stack developer. Open source enthusiast."
      location="Austin, TX"
      joinDate="January 2021"
      following={156}
      followers={892}
      isFollowing
    />
  )),

  preview("Minimal", () => (
    <UserProfile
      name="New User"
      username="newuser"
      avatar="NU"
      joinDate="January 2024"
      following={3}
      followers={0}
    />
  )),
]

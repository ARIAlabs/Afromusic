import StatsCard from '../StatsCard'
import { Play, Heart, Users, DollarSign } from 'lucide-react'

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      <StatsCard
        icon={Play}
        label="Total Plays"
        value="45.2K"
        trend={{ value: 12, isPositive: true }}
        iconColor="text-neon-blue"
      />
      <StatsCard
        icon={Heart}
        label="Likes"
        value="8.9K"
        trend={{ value: 8, isPositive: true }}
        iconColor="text-neon-pink"
      />
      <StatsCard
        icon={Users}
        label="Followers"
        value="12.4K"
        trend={{ value: 15, isPositive: true }}
        iconColor="text-neon-purple"
      />
      <StatsCard
        icon={DollarSign}
        label="Tips Earned"
        value="$2.3K"
        trend={{ value: 22, isPositive: true }}
        iconColor="text-neon-green"
      />
    </div>
  )
}

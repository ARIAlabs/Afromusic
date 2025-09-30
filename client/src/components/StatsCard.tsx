import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  iconColor?: string;
}

export default function StatsCard({
  icon: Icon,
  label,
  value,
  trend,
  iconColor = "text-neon-blue",
}: StatsCardProps) {
  return (
    <Card className="p-4 space-y-2 hover-elevate border-white/5">
      <div className="flex items-center justify-between">
        <Icon className={`w-5 h-5 ${iconColor}`} />
        {trend && (
          <span
            className={`text-xs font-medium ${
              trend.isPositive ? "text-neon-green" : "text-destructive"
            }`}
          >
            {trend.isPositive ? "+" : ""}
            {trend.value}%
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </Card>
  );
}

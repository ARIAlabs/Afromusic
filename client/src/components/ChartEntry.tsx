import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Play, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useLocation } from "wouter";

interface ChartEntryProps {
  rank: number;
  previousRank?: number;
  title: string;
  artistName: string;
  plays: number;
  coverImage?: string;
  onPlay?: () => void;
}

export default function ChartEntry({
  rank,
  previousRank,
  title,
  artistName,
  plays,
  coverImage,
  onPlay,
}: ChartEntryProps) {
  const [, setLocation] = useLocation();
  const getTrendIcon = () => {
    if (!previousRank) return <Minus className="w-3 h-3 text-muted-foreground" />;
    if (previousRank > rank) return <TrendingUp className="w-3 h-3 text-neon-green" />;
    if (previousRank < rank) return <TrendingDown className="w-3 h-3 text-destructive" />;
    return <Minus className="w-3 h-3 text-muted-foreground" />;
  };

  const getRankColor = () => {
    if (rank === 1) return "text-yellow-400";
    if (rank === 2) return "text-gray-300";
    if (rank === 3) return "text-orange-400";
    return "text-muted-foreground";
  };

  return (
    <div 
      className="flex items-center gap-4 p-3 rounded-lg hover-elevate active-elevate-2 cursor-pointer"
      data-testid={`chart-entry-${rank}`}
      onClick={() => setLocation(`/player/chart-${rank}`)}
    >
      <div className="flex items-center gap-3 min-w-[50px]">
        <span className={`text-2xl font-bold ${getRankColor()}`}>
          {rank}
        </span>
        {getTrendIcon()}
      </div>
      
      <Avatar className="w-12 h-12 rounded-md">
        <AvatarImage src={coverImage || `https://picsum.photos/seed/chart-${rank}/200/200`} alt={title} />
        <AvatarFallback className="bg-neon-blue/20 rounded-md">🎵</AvatarFallback>
      </Avatar>
      
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-foreground truncate" data-testid={`text-title-${rank}`}>
          {title}
        </h4>
        <p className="text-sm text-muted-foreground truncate">
          {artistName}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {plays.toLocaleString()} plays
        </p>
      </div>
      
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPlay?.();
          console.log('Play from chart:', title);
        }}
        className="bg-neon-blue rounded-full p-2.5 shadow-[0_0_12px_rgba(0,200,255,0.5)] hover-elevate"
        data-testid={`button-play-${rank}`}
      >
        <Play className="w-4 h-4 text-black fill-black" />
      </button>
    </div>
  );
}

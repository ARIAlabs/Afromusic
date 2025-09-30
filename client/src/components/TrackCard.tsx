import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Heart, Lock } from "lucide-react";
import { useLocation } from "wouter";

interface TrackCardProps {
  id: string;
  title: string;
  artistName: string;
  genre: string;
  plays: number;
  likes: number;
  isLocked?: boolean;
  coverImage?: string;
  onPlay?: () => void;
  onLike?: () => void;
}

export default function TrackCard({
  id,
  title,
  artistName,
  genre,
  plays,
  likes,
  isLocked = false,
  coverImage,
  onPlay,
  onLike,
}: TrackCardProps) {
  const [, setLocation] = useLocation();

  const handleCardClick = () => {
    if (!isLocked) {
      setLocation(`/player/${id}`);
    }
  };

  return (
    <Card 
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer border-white/5"
      data-testid={`card-track-${id}`}
      onClick={handleCardClick}
    >
      <div className="relative">
        <div className="aspect-square bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex items-center justify-center overflow-hidden">
          <img 
            src={coverImage || `https://picsum.photos/seed/${id}-cover/400/400`} 
            alt={title} 
            className="w-full h-full object-cover" 
          />
        </div>
        
        {isLocked && (
          <div className="absolute inset-0 backdrop-blur-sm bg-black/60 flex items-center justify-center">
            <Lock className="w-8 h-8 text-neon-pink" />
          </div>
        )}
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPlay?.();
            console.log('Play track:', title);
          }}
          className="absolute bottom-3 right-3 bg-neon-blue rounded-full p-3 shadow-[0_0_15px_rgba(0,200,255,0.6)] hover-elevate"
          data-testid={`button-play-${id}`}
        >
          <Play className="w-4 h-4 text-black fill-black" />
        </button>
      </div>
      
      <div className="p-4 space-y-2">
        <div>
          <h3 className="font-semibold text-foreground truncate" data-testid={`text-title-${id}`}>
            {title}
          </h3>
          <p className="text-sm text-muted-foreground truncate" data-testid={`text-artist-${id}`}>
            {artistName}
          </p>
        </div>
        
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="border-neon-blue/30 text-neon-blue text-xs">
            {genre}
          </Badge>
          
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Play className="w-3 h-3" />
              {plays.toLocaleString()}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onLike?.();
                console.log('Like track:', title);
              }}
              className="flex items-center gap-1 hover:text-neon-pink transition-colors"
              data-testid={`button-like-${id}`}
            >
              <Heart className="w-3 h-3" />
              {likes}
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
}

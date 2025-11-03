import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Play, Heart, Lock, MessageCircle, DollarSign } from "lucide-react";
import { useLocation } from "wouter";

interface TrackCardProps {
  id: string;
  title: string;
  artistName: string;
  artistId?: string;
  artistImage?: string;
  genre: string;
  plays: number;
  likes: number;
  comments?: number;
  tips?: number;
  isLocked?: boolean;
  coverImage?: string;
  onPlay?: () => void;
  onLike?: () => void;
}

export default function TrackCard({
  id,
  title,
  artistName,
  artistId,
  artistImage,
  genre,
  plays,
  likes,
  comments = 0,
  tips = 0,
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

  const handleArtistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (artistId) {
      setLocation(`/profile/${artistId}`);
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
      
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-foreground truncate" data-testid={`text-title-${id}`}>
            {title}
          </h3>
          <Badge variant="outline" className="border-neon-blue/30 text-neon-blue text-xs mt-1.5">
            {genre}
          </Badge>
        </div>
        
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1" data-testid={`text-plays-${id}`}>
            <Play className="w-3 h-3" />
            {plays >= 1000 ? `${(plays / 1000).toFixed(1)}K` : plays}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onLike?.();
            }}
            className="flex items-center gap-1 hover:text-neon-pink transition-colors"
            data-testid={`button-like-${id}`}
          >
            <Heart className="w-3 h-3" />
            {likes >= 1000 ? `${(likes / 1000).toFixed(1)}K` : likes}
          </button>
          {comments > 0 && (
            <span className="flex items-center gap-1" data-testid={`text-comments-${id}`}>
              <MessageCircle className="w-3 h-3" />
              {comments >= 1000 ? `${(comments / 1000).toFixed(1)}K` : comments}
            </span>
          )}
          {tips > 0 && (
            <span className="flex items-center gap-1 text-neon-green" data-testid={`text-tips-${id}`}>
              <DollarSign className="w-3 h-3" />
              {tips >= 1000 ? `${(tips / 1000).toFixed(1)}K` : tips}
            </span>
          )}
        </div>

        <div 
          className="flex items-center gap-2 pt-2 border-t border-white/5 hover-elevate rounded-md p-1 -mx-1"
          onClick={handleArtistClick}
          data-testid={`artist-card-${id}`}
        >
          <Avatar className="w-7 h-7">
            <AvatarImage src={artistImage || `https://picsum.photos/seed/${artistId || artistName}/200/200`} alt={artistName} />
            <AvatarFallback className="text-xs">{artistName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium truncate" data-testid={`text-artist-${id}`}>{artistName}</p>
            <p className="text-xs text-muted-foreground">{genre}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}

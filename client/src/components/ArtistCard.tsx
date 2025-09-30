import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { UserPlus, Check } from "lucide-react";
import { useState } from "react";

interface ArtistCardProps {
  id: string;
  name: string;
  bio?: string;
  genre: string[];
  followers: number;
  profileImage?: string;
  bannerImage?: string;
  isFollowing?: boolean;
  onFollow?: () => void;
}

export default function ArtistCard({
  id,
  name,
  bio,
  genre,
  followers,
  profileImage,
  bannerImage,
  isFollowing: initialFollowing = false,
  onFollow,
}: ArtistCardProps) {
  const [isFollowing, setIsFollowing] = useState(initialFollowing);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    onFollow?.();
    console.log(isFollowing ? 'Unfollowed' : 'Followed', name);
  };

  return (
    <Card className="overflow-hidden hover-elevate border-white/5" data-testid={`card-artist-${id}`}>
      <div className="relative h-24 bg-gradient-to-r from-neon-purple/30 via-neon-pink/30 to-neon-blue/30 overflow-hidden">
        <img 
          src={bannerImage || `https://picsum.photos/seed/${id}-banner/800/200`} 
          alt="" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
      </div>
      
      <div className="px-4 pb-4 -mt-10 relative">
        <Avatar className="w-20 h-20 border-4 border-card ring-2 ring-neon-blue/50">
          <AvatarImage src={profileImage || `https://picsum.photos/seed/${id}-profile/200/200`} alt={name} />
          <AvatarFallback className="bg-neon-purple/20 text-lg font-semibold">
            {name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        
        <div className="mt-3 space-y-3">
          <div>
            <h3 className="font-semibold text-foreground" data-testid={`text-name-${id}`}>
              {name}
            </h3>
            {bio && (
              <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                {bio}
              </p>
            )}
          </div>
          
          <div className="flex flex-wrap gap-1.5">
            {genre.slice(0, 3).map((g) => (
              <Badge 
                key={g} 
                variant="outline" 
                className="border-neon-pink/30 text-neon-pink text-xs"
              >
                {g}
              </Badge>
            ))}
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              {followers.toLocaleString()} followers
            </span>
            
            <Button
              size="sm"
              variant={isFollowing ? "secondary" : "default"}
              onClick={handleFollow}
              data-testid={`button-follow-${id}`}
              className={isFollowing ? "" : "bg-neon-blue hover:bg-neon-blue text-black"}
            >
              {isFollowing ? (
                <>
                  <Check className="w-3 h-3 mr-1" />
                  Following
                </>
              ) : (
                <>
                  <UserPlus className="w-3 h-3 mr-1" />
                  Follow
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star, DollarSign, MessageCircle } from "lucide-react";

interface ProducerCardProps {
  id: string;
  name: string;
  specialty: string[];
  priceRange: string;
  rating: number;
  reviewCount: number;
  matchScore?: number;
  profileImage?: string;
  onContact?: () => void;
}

export default function ProducerCard({
  id,
  name,
  specialty,
  priceRange,
  rating,
  reviewCount,
  matchScore,
  profileImage,
  onContact,
}: ProducerCardProps) {
  return (
    <Card className="p-4 space-y-4 hover-elevate border-white/5" data-testid={`card-producer-${id}`}>
      <div className="flex items-start gap-3">
        <Avatar className="w-14 h-14 ring-2 ring-neon-purple/40">
          <AvatarImage src={profileImage || `https://picsum.photos/seed/${id}-producer/200/200`} alt={name} />
          <AvatarFallback className="bg-neon-purple/20 font-semibold">
            {name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground" data-testid={`text-name-${id}`}>
            {name}
          </h3>
          
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1 text-sm">
              <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
              <span className="text-foreground font-medium">{rating}</span>
              <span className="text-muted-foreground">({reviewCount})</span>
            </div>
            
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <DollarSign className="w-3.5 h-3.5" />
              <span>{priceRange}</span>
            </div>
          </div>
        </div>
        
        {matchScore && (
          <Badge 
            className="bg-gradient-to-r from-neon-green to-neon-pink border-0 text-xs font-semibold"
          >
            {matchScore}% Match
          </Badge>
        )}
      </div>
      
      <div className="flex flex-wrap gap-1.5">
        {specialty.map((spec) => (
          <Badge 
            key={spec} 
            variant="outline" 
            className="border-neon-blue/30 text-neon-blue text-xs"
          >
            {spec}
          </Badge>
        ))}
      </div>
      
      <Button
        className="w-full bg-neon-pink hover:bg-neon-pink text-white"
        onClick={() => {
          onContact?.();
          console.log('Contact producer:', name);
        }}
        data-testid={`button-contact-${id}`}
      >
        <MessageCircle className="w-4 h-4 mr-2" />
        Contact Producer
      </Button>
    </Card>
  );
}

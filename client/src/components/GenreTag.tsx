import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface GenreTagProps {
  genre: string;
  isSelected?: boolean;
  onToggle?: (genre: string) => void;
}

export default function GenreTag({ genre, isSelected: initialSelected = false, onToggle }: GenreTagProps) {
  const [isSelected, setIsSelected] = useState(initialSelected);

  const handleClick = () => {
    setIsSelected(!isSelected);
    onToggle?.(genre);
    console.log('Toggle genre:', genre, !isSelected);
  };

  return (
    <Badge
      variant={isSelected ? "default" : "outline"}
      className={`cursor-pointer transition-all ${
        isSelected
          ? "bg-neon-blue text-black border-neon-blue shadow-[0_0_10px_rgba(0,200,255,0.4)]"
          : "border-white/20 hover-elevate"
      }`}
      onClick={handleClick}
      data-testid={`tag-${genre.toLowerCase()}`}
    >
      {genre}
    </Badge>
  );
}

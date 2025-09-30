import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ProducerCard from "@/components/ProducerCard";
import GenreTag from "@/components/GenreTag";
import { useState } from "react";

export default function Collaborate() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const genres = ["All", "Afrobeat", "Afro-pop", "Hip-Hop", "Trap", "R&B"];
  
  const producers = [
    {
      id: "1",
      name: "BeatsbyTunde",
      specialty: ["Afrobeat", "Hip-Hop", "Trap"],
      priceRange: "$100-500",
      rating: 4.8,
      reviewCount: 127,
      matchScore: 92,
    },
    {
      id: "2",
      name: "SoundsByAyo",
      specialty: ["Afro-pop", "R&B", "Soul"],
      priceRange: "$200-800",
      rating: 4.9,
      reviewCount: 203,
      matchScore: 85,
    },
    {
      id: "3",
      name: "ProducerKojo",
      specialty: ["Afro-fusion", "Jazz", "Experimental"],
      priceRange: "$150-600",
      rating: 4.7,
      reviewCount: 89,
      matchScore: 78,
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md">
        <header className="sticky top-0 z-10 backdrop-blur-xl bg-background/80 border-b border-white/5 p-4 space-y-4">
          <div>
            <h1 className="text-2xl font-bold">Collaborate</h1>
            <p className="text-sm text-muted-foreground">Find the perfect producer</p>
          </div>
          
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search producers..."
                className="pl-10 bg-card border-white/10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search"
              />
            </div>
            <Button size="icon" variant="outline" className="border-white/10" data-testid="button-filter">
              <SlidersHorizontal className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {genres.map((genre) => (
              <GenreTag key={genre} genre={genre} isSelected={genre === "All"} />
            ))}
          </div>
        </header>

        <main className="p-4 space-y-4">
          {producers.map((producer) => (
            <ProducerCard key={producer.id} {...producer} />
          ))}
        </main>
      </div>
    </div>
  );
}

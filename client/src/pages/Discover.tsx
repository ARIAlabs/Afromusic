import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import GenreTag from "@/components/GenreTag";
import TrackCard from "@/components/TrackCard";
import { useState } from "react";

export default function Discover() {
  const [searchQuery, setSearchQuery] = useState("");
  const genres = ["All", "Afrobeat", "Afro-pop", "Highlife", "Afro-fusion", "Afro-jazz", "Afro-house"];
  
  const tracks = [
    { id: "1", title: "Lagos Nights", artist: "Urban Tribe", genre: "Afrobeat", plays: 45200, likes: 3400 },
    { id: "2", title: "Sunset Groove", artist: "Coast Vibes", genre: "Afro-pop", plays: 32100, likes: 2100 },
    { id: "3", title: "Ancestral Echo", artist: "Roots Collective", genre: "Highlife", plays: 28500, likes: 1900 },
    { id: "4", title: "Urban Jungle", artist: "City Sounds", genre: "Afro-fusion", plays: 51200, likes: 4200 },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md">
        <header className="sticky top-0 z-10 backdrop-blur-xl bg-background/80 border-b border-white/5 p-4 space-y-4">
          <h1 className="text-2xl font-bold">Discover</h1>
          
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search tracks, artists..."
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

        <main className="p-4">
          <div className="grid grid-cols-2 gap-4">
            {tracks.map((track) => (
              <TrackCard
                key={track.id}
                id={track.id}
                title={track.title}
                artistName={track.artist}
                genre={track.genre}
                plays={track.plays}
                likes={track.likes}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

import { Search, SlidersHorizontal, Sparkles, Info, Clock, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
            <p className="text-sm text-muted-foreground">Find the perfect producer match</p>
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

          <Card className="border-neon-green/20 bg-neon-green/5">
            <CardContent className="p-3 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-neon-green mt-0.5 flex-shrink-0" />
              <div className="space-y-1">
                <p className="text-xs font-medium text-neon-green">24-Hour Payouts</p>
                <p className="text-xs text-muted-foreground">All producers receive secure payment within 24 hours of delivery. Platform fee: 20%</p>
              </div>
            </CardContent>
          </Card>
        </header>

        <main className="p-4 space-y-4">
          <Card className="border-neon-purple/20 bg-neon-purple/5">
            <CardHeader className="gap-1 space-y-0 pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-neon-purple" />
                AI Match Score Explained
              </CardTitle>
              <CardDescription className="text-xs">How we calculate your compatibility</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-xs text-muted-foreground">
              <div className="flex items-start gap-2">
                <div className="w-1 h-1 rounded-full bg-neon-purple mt-1.5 flex-shrink-0" />
                <p><strong>Genre match:</strong> Analyzes your music style vs producer specialty</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1 h-1 rounded-full bg-neon-purple mt-1.5 flex-shrink-0" />
                <p><strong>Success rate:</strong> Based on similar artists they've worked with</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1 h-1 rounded-full bg-neon-purple mt-1.5 flex-shrink-0" />
                <p><strong>Production quality:</strong> Track record, ratings, and past work</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1 h-1 rounded-full bg-neon-purple mt-1.5 flex-shrink-0" />
                <p><strong>Budget fit:</strong> Price range alignment with your profile tier</p>
              </div>
              <div className="mt-3 p-2 rounded bg-neon-purple/10 border border-neon-purple/20">
                <p className="text-neon-purple font-medium">Scores 85%+ indicate excellent compatibility</p>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Top Matches For You</h2>
            <Badge variant="outline" className="text-xs border-neon-purple/30">
              <Sparkles className="w-3 h-3 mr-1" />
              AI Sorted
            </Badge>
          </div>

          {producers.map((producer) => (
            <ProducerCard key={producer.id} {...producer} />
          ))}
        </main>
      </div>
    </div>
  );
}

import { Search, SlidersHorizontal, Sparkles, Info, Clock, CheckCircle2, Upload as UploadIcon, DollarSign } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import ProducerCard from "@/components/ProducerCard";
import GenreTag from "@/components/GenreTag";
import { useState } from "react";

export default function Collaborate() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("match");
  const [priceRange, setPriceRange] = useState("all");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [selectedProducer, setSelectedProducer] = useState<{id: string; name: string} | null>(null);
  const { toast } = useToast();
  
  const genres = ["All", "Afrobeat", "Afro-pop", "Hip-Hop", "Trap", "R&B"];
  
  const allProducers = [
    {
      id: "1",
      name: "BeatsbyTunde",
      specialty: ["Afrobeat", "Hip-Hop", "Trap"],
      priceRange: "$100-500",
      priceMin: 100,
      priceMax: 500,
      rating: 4.8,
      reviewCount: 127,
      matchScore: 92,
      verified: true,
    },
    {
      id: "2",
      name: "SoundsByAyo",
      specialty: ["Afro-pop", "R&B", "Soul"],
      priceRange: "$200-800",
      priceMin: 200,
      priceMax: 800,
      rating: 4.9,
      reviewCount: 203,
      matchScore: 85,
      verified: true,
    },
    {
      id: "3",
      name: "ProducerKojo",
      specialty: ["Afro-fusion", "Jazz", "Experimental"],
      priceRange: "$150-600",
      priceMin: 150,
      priceMax: 600,
      rating: 4.7,
      reviewCount: 89,
      matchScore: 78,
      verified: false,
    },
  ];

  // Filter producers by search query, price range, genre, and verified status
  const filteredProducers = allProducers.filter((producer) => {
    // Search query filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesName = producer.name.toLowerCase().includes(query);
      const matchesSpecialty = producer.specialty.some(spec => spec.toLowerCase().includes(query));
      if (!matchesName && !matchesSpecialty) {
        return false;
      }
    }

    // Price range filter (check for overlap)
    if (priceRange !== "all") {
      const [min, max] = priceRange.includes("+") 
        ? [1000, Infinity]
        : priceRange.split("-").map(Number);
      
      if (!(producer.priceMax >= min && producer.priceMin <= (max || Infinity))) {
        return false;
      }
    }

    // Genre filter
    if (selectedGenre !== "All") {
      if (!producer.specialty.includes(selectedGenre)) {
        return false;
      }
    }

    // Verified filter
    if (verifiedOnly && !producer.verified) {
      return false;
    }

    return true;
  });

  // Sort filtered producers
  const producers = [...filteredProducers].sort((a, b) => {
    switch (sortBy) {
      case "match":
        return b.matchScore - a.matchScore;
      case "price-low":
        return a.priceMin - b.priceMin;
      case "price-high":
        return b.priceMax - a.priceMax;
      case "rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const handleBookingSubmit = () => {
    toast({
      title: "Booking Request Sent",
      description: `Your project brief has been sent to ${selectedProducer?.name}. They'll respond within 24 hours.`,
    });
    setSelectedProducer(null);
  };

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
            <Sheet>
              <SheetTrigger asChild>
                <Button size="icon" variant="outline" className="border-white/10" data-testid="button-filter">
                  <SlidersHorizontal className="w-4 h-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="mx-auto max-w-md rounded-t-2xl">
                <SheetHeader>
                  <SheetTitle>Sort & Filter</SheetTitle>
                  <SheetDescription>Refine your producer search</SheetDescription>
                </SheetHeader>
                <div className="space-y-6 mt-6">
                  <div className="space-y-3">
                    <Label>Sort By</Label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="bg-card border-white/10" data-testid="select-sort">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="match">Match %</SelectItem>
                        <SelectItem value="price-low">Price: Low to High</SelectItem>
                        <SelectItem value="price-high">Price: High to Low</SelectItem>
                        <SelectItem value="rating">Top Rated</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label>Price Range</Label>
                    <Select value={priceRange} onValueChange={setPriceRange}>
                      <SelectTrigger className="bg-card border-white/10" data-testid="select-price-range">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Prices</SelectItem>
                        <SelectItem value="0-300">$0 - $300</SelectItem>
                        <SelectItem value="300-600">$300 - $600</SelectItem>
                        <SelectItem value="600-1000">$600 - $1000</SelectItem>
                        <SelectItem value="1000+">$1000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="verified-only">Verified Producers Only</Label>
                      <p className="text-xs text-muted-foreground">Show only verified producers</p>
                    </div>
                    <input
                      type="checkbox"
                      id="verified-only"
                      checked={verifiedOnly}
                      onChange={(e) => setVerifiedOnly(e.target.checked)}
                      className="w-4 h-4"
                      data-testid="checkbox-verified-only"
                    />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {genres.map((genre) => (
              <GenreTag 
                key={genre} 
                genre={genre} 
                isSelected={genre === selectedGenre}
                onToggle={() => setSelectedGenre(genre)}
              />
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
            <ProducerCard 
              key={producer.id} 
              {...producer} 
              onContact={() => setSelectedProducer({ id: producer.id, name: producer.name })}
            />
          ))}
        </main>
      </div>

      <Dialog open={!!selectedProducer} onOpenChange={(open) => !open && setSelectedProducer(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Book {selectedProducer?.name}</DialogTitle>
            <DialogDescription>Share your project details and get a custom quote</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="project-brief">Project Brief</Label>
              <Textarea
                id="project-brief"
                placeholder="Describe your project, genre, mood, and any specific requirements..."
                className="min-h-24"
                data-testid="textarea-project-brief"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget">Your Budget Range</Label>
              <Select defaultValue="flexible">
                <SelectTrigger id="budget" data-testid="select-budget">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="flexible">Flexible</SelectItem>
                  <SelectItem value="0-300">$0 - $300</SelectItem>
                  <SelectItem value="300-600">$300 - $600</SelectItem>
                  <SelectItem value="600-1000">$600 - $1000</SelectItem>
                  <SelectItem value="1000+">$1000+</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Reference Track (Optional)</Label>
              <Button variant="outline" className="w-full" data-testid="button-upload-reference">
                <UploadIcon className="w-4 h-4 mr-2" />
                Upload Reference Track
              </Button>
              <p className="text-xs text-muted-foreground">Upload a track that inspires your vision</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setSelectedProducer(null)}>
                Cancel
              </Button>
              <Button className="flex-1 bg-neon-pink text-white" onClick={handleBookingSubmit} data-testid="button-send-booking">
                Send Booking Request
              </Button>
            </div>
            <div className="flex items-center gap-2 p-3 rounded-lg bg-neon-green/10 border border-neon-green/20">
              <CheckCircle2 className="w-4 h-4 text-neon-green flex-shrink-0" />
              <p className="text-xs text-muted-foreground">
                Secure payment within 24 hours • Platform fee: 20%
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import { Search, SlidersHorizontal, Sparkles, Music, Video, TrendingUp, Clock, MapPin, DollarSign, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import GenreTag from "@/components/GenreTag";
import TrackCard from "@/components/TrackCard";
import { useState } from "react";

export default function Discover() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [viewMode, setViewMode] = useState<"music" | "video">("music");
  const [sortBy, setSortBy] = useState("trending");
  const [autoplay, setAutoplay] = useState(false);
  
  // Filter states
  const [selectedMood, setSelectedMood] = useState<string>("");
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [filterPerformance, setFilterPerformance] = useState<string>("");

  const genres = ["All", "Afrobeat", "Afro-pop", "Highlife", "Afro-fusion", "Afro-jazz", "Afro-house"];
  const moods = ["Uplifting", "Energetic", "Chill", "Melancholic", "Party", "Romantic"];
  const locations = ["Lagos", "Accra", "Johannesburg", "Nairobi", "London", "New York"];
  
  const aiRecommendations = [
    { id: "ai-1", title: "Midnight Groove", artist: "Luna Beats", genre: "Afrobeat", plays: 34200, likes: 2800, reason: "Similar to your recent favorites" },
    { id: "ai-2", title: "Sunset Dreams", artist: "Wave Makers", genre: "Afro-pop", plays: 28900, likes: 2100, reason: "Based on your listening history" },
    { id: "ai-3", title: "City Lights", artist: "Urban Flow", genre: "Afro-fusion", plays: 42100, likes: 3400, reason: "Trending in your region" },
  ];

  const allTracks = [
    { id: "1", title: "Lagos Nights", artistName: "Urban Tribe", artistId: "artist-1", genre: "Afrobeat", plays: 45200, likes: 3400, comments: 127, tips: 89, timestamp: Date.now() - 86400000 * 2 },
    { id: "2", title: "Sunset Groove", artistName: "Coast Vibes", artistId: "artist-2", genre: "Afro-pop", plays: 32100, likes: 2100, comments: 95, tips: 156, timestamp: Date.now() - 86400000 * 5 },
    { id: "3", title: "Ancestral Echo", artistName: "Roots Collective", artistId: "artist-3", genre: "Highlife", plays: 28500, likes: 1900, comments: 78, tips: 62, timestamp: Date.now() - 86400000 * 10 },
    { id: "4", title: "Urban Jungle", artistName: "City Sounds", artistId: "artist-4", genre: "Afro-fusion", plays: 51200, likes: 4200, comments: 203, tips: 234, timestamp: Date.now() - 86400000 * 1 },
    { id: "5", title: "Ocean Waves", artistName: "Coastal Rhythm", artistId: "artist-5", genre: "Afro-house", plays: 38700, likes: 3100, comments: 142, tips: 178, timestamp: Date.now() - 86400000 * 3 },
    { id: "6", title: "Desert Moon", artistName: "Sahara Sounds", artistId: "artist-6", genre: "Afro-jazz", plays: 24800, likes: 1700, comments: 56, tips: 45, timestamp: Date.now() - 86400000 * 7 },
  ];

  // Sort tracks based on selected sort option
  const tracks = [...allTracks].sort((a, b) => {
    switch (sortBy) {
      case "trending": // Most Played
        return b.plays - a.plays;
      case "newest":
        return b.timestamp - a.timestamp;
      case "top-region": // Top Rated (by likes)
        return b.likes - a.likes;
      case "most-tipped":
        return b.tips - a.tips;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md">
        <header className="sticky top-0 z-10 backdrop-blur-xl bg-background/80 border-b border-white/5 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Discover</h1>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={viewMode === "music" ? "default" : "outline"}
                onClick={() => setViewMode("music")}
                data-testid="button-view-music"
              >
                <Music className="w-4 h-4 mr-1.5" />
                Music
              </Button>
              <Button
                size="sm"
                variant={viewMode === "video" ? "default" : "outline"}
                onClick={() => setViewMode("video")}
                data-testid="button-view-video"
              >
                <Video className="w-4 h-4 mr-1.5" />
                Videos
              </Button>
            </div>
          </div>
          
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search tracks, artists... (Try: Afrobeats from Nigeria)"
                className="pl-10 bg-card border-white/10 text-sm"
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
                  <SheetTitle>Filters</SheetTitle>
                  <SheetDescription>Refine your discovery experience</SheetDescription>
                </SheetHeader>
                <div className="space-y-6 mt-6">
                  <div className="space-y-3">
                    <Label>Sort By</Label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="bg-card border-white/10" data-testid="select-sort">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="trending">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" />
                            Trending
                          </div>
                        </SelectItem>
                        <SelectItem value="newest">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            Newest
                          </div>
                        </SelectItem>
                        <SelectItem value="top-region">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            Top by Region
                          </div>
                        </SelectItem>
                        <SelectItem value="most-tipped">
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4" />
                            Most Tipped
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label>Mood</Label>
                    <div className="flex flex-wrap gap-2">
                      {moods.map((mood) => (
                        <Badge
                          key={mood}
                          variant={selectedMood === mood ? "default" : "outline"}
                          className="cursor-pointer"
                          onClick={() => setSelectedMood(selectedMood === mood ? "" : mood)}
                        >
                          {mood}
                          {selectedMood === mood && <X className="w-3 h-3 ml-1" />}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>Location</Label>
                    <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                      <SelectTrigger className="bg-card border-white/10" data-testid="select-location">
                        <SelectValue placeholder="Any location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Any location</SelectItem>
                        {locations.map((location) => (
                          <SelectItem key={location} value={location}>{location}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label>Performance</Label>
                    <Select value={filterPerformance} onValueChange={setFilterPerformance}>
                      <SelectTrigger className="bg-card border-white/10" data-testid="select-performance">
                        <SelectValue placeholder="Any performance" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Any performance</SelectItem>
                        <SelectItem value="rising">Rising (100%+ growth)</SelectItem>
                        <SelectItem value="viral">Viral (1M+ plays)</SelectItem>
                        <SelectItem value="underground">Underground (under 10K plays)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="autoplay">Autoplay</Label>
                      <p className="text-xs text-muted-foreground">Auto-play next track</p>
                    </div>
                    <Switch
                      id="autoplay"
                      checked={autoplay}
                      onCheckedChange={setAutoplay}
                      data-testid="switch-autoplay"
                    />
                  </div>

                  <Button 
                    className="w-full" 
                    onClick={() => {
                      setSelectedMood("");
                      setSelectedLocation("");
                      setFilterPerformance("");
                      setSortBy("trending");
                    }}
                    variant="outline"
                    data-testid="button-reset-filters"
                  >
                    Reset Filters
                  </Button>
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
        </header>

        <main className="p-4 space-y-6">
          <Card className="border-neon-purple/20 bg-neon-purple/5">
            <CardHeader className="gap-1 space-y-0 pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-neon-purple" />
                Recommended For You
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {aiRecommendations.map((track) => (
                <div key={track.id} className="flex gap-3 p-2 rounded-lg hover-elevate active-elevate-2 cursor-pointer">
                  <div className="w-16 h-16 rounded bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex-shrink-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={`https://picsum.photos/seed/${track.id}/200/200`}
                      alt={track.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">{track.title}</h3>
                    <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs border-neon-purple/30">
                        <Sparkles className="w-2.5 h-2.5 mr-1" />
                        {track.reason}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">
                {sortBy === "trending" && "Trending Now"}
                {sortBy === "newest" && "Latest Releases"}
                {sortBy === "top-region" && "Top in Your Region"}
                {sortBy === "most-tipped" && "Most Supported"}
              </h2>
              <Badge variant="outline" className="text-xs">
                {tracks.length} tracks
              </Badge>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              <Button
                size="sm"
                variant={sortBy === "trending" ? "default" : "outline"}
                onClick={() => setSortBy("trending")}
                className="flex-shrink-0"
                data-testid="button-filter-trending"
              >
                <TrendingUp className="w-3.5 h-3.5 mr-1.5" />
                Most Played
              </Button>
              <Button
                size="sm"
                variant={sortBy === "newest" ? "default" : "outline"}
                onClick={() => setSortBy("newest")}
                className="flex-shrink-0"
                data-testid="button-filter-newest"
              >
                <Clock className="w-3.5 h-3.5 mr-1.5" />
                Newest
              </Button>
              <Button
                size="sm"
                variant={sortBy === "top-region" ? "default" : "outline"}
                onClick={() => setSortBy("top-region")}
                className="flex-shrink-0"
                data-testid="button-filter-top-rated"
              >
                <MapPin className="w-3.5 h-3.5 mr-1.5" />
                Top Rated
              </Button>
              <Button
                size="sm"
                variant={sortBy === "most-tipped" ? "default" : "outline"}
                onClick={() => setSortBy("most-tipped")}
                className="flex-shrink-0"
                data-testid="button-filter-most-tipped"
              >
                <DollarSign className="w-3.5 h-3.5 mr-1.5" />
                Tipped Most
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {tracks.map((track) => (
                <TrackCard
                  key={track.id}
                  {...track}
                />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

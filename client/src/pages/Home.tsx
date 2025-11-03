import { Bell, Sparkles, Radio, TrendingUp, MapPin, DollarSign, Share2, Play, Pause, Video, ChevronRight, UserPlus, MessageCircle, X, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import TrackCard from "@/components/TrackCard";
import ArtistCard from "@/components/ArtistCard";
import GenreTag from "@/components/GenreTag";
import HeroCarousel from "@/components/HeroCarousel";
import ChartEntry from "@/components/ChartEntry";
import { useState, useEffect, useRef } from "react";
import logoImage from "@assets/logo-removebg-preview (1)_1761729259160.png";

export default function Home() {
  const [radioAutoplay, setRadioAutoplay] = useState(() => {
    const saved = localStorage.getItem('afromusic-radio-autoplay');
    return saved === 'true';
  });
  const [isRadioPlaying, setIsRadioPlaying] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<{ id: string; title: string; artist: string } | null>(null);
  const { toast } = useToast();
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoScrollRef = useRef<HTMLDivElement>(null);
  const radioScrollRef = useRef<HTMLDivElement>(null);

  // Simulated radio stream URL (using a placeholder audio file)
  const radioStreamUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

  useEffect(() => {
    localStorage.setItem('afromusic-radio-autoplay', radioAutoplay.toString());
  }, [radioAutoplay]);

  // Auto-start playback if autoplay is enabled on mount
  useEffect(() => {
    if (radioAutoplay && !isRadioPlaying) {
      setTimeout(() => setIsRadioPlaying(true), 1000);
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (isRadioPlaying) {
        audioRef.current.play().catch(err => {
          console.log('Playback prevented:', err);
          setIsRadioPlaying(false);
          toast({
            title: "Playback Blocked",
            description: "Please interact with the page first to enable audio playback",
            variant: "destructive",
          });
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isRadioPlaying]);

  const featuredTracks = [
    { id: "1", title: "Rhythm of Africa", artistName: "Kojo Waters", genre: "Afrobeat", plays: 24500, likes: 2100 },
    { id: "2", title: "Desert Dreams", artistName: "Sahara Sounds", genre: "Afro-fusion", plays: 18200, likes: 1450 },
    { id: "3", title: "Ocean Waves", artistName: "Coastal Rhythm", genre: "Afro-house", plays: 21300, likes: 1780 },
    { id: "4", title: "Midnight Groove", artistName: "Luna Beats", genre: "Afrobeat", plays: 19500, likes: 1620 },
  ];

  const aiForYou = [
    { id: "ai-1", title: "Sunset Dreams", artistName: "Wave Makers", genre: "Afro-pop", plays: 28900, likes: 2100 },
    { id: "ai-2", title: "City Lights", artistName: "Urban Flow", genre: "Afro-fusion", plays: 42100, likes: 3400 },
  ];

  const trendingNearYou = [
    { id: "near-1", title: "Lagos Vibes", artistName: "City Sounds", genre: "Afrobeat", plays: 35200, likes: 2800 },
    { id: "near-2", title: "Accra Nights", artistName: "Ghana Gold", genre: "Highlife", plays: 29100, likes: 2300 },
  ];

  const topCharts = [
    { rank: 1, previousRank: 2, title: "Fire & Ice", artistName: "Blaze Dynasty", plays: 892000 },
    { rank: 2, previousRank: 1, title: "Summer Love", artistName: "Tropical Minds", plays: 845000 },
    { rank: 3, previousRank: 5, title: "Golden Hour", artistName: "Sunset Collective", plays: 721000 },
    { rank: 4, previousRank: 3, title: "Ocean Deep", artistName: "Wave Theory", plays: 689000 },
    { rank: 5, previousRank: 4, title: "Midnight City", artistName: "Urban Legends", plays: 654000 },
  ];

  const radioStations = [
    { id: "afromusic", name: "Afromusic Radio", description: "24/7 curated Afrobeat hits", genre: "Afrobeat Mix" },
    { id: "highlife", name: "Highlife Classics", description: "Traditional and modern highlife", genre: "Highlife" },
    { id: "afrohouse", name: "Afro House", description: "Electronic African rhythms", genre: "Afro-house" },
  ];

  const musicVideos = [
    { id: "v1", title: "Rhythm of the Night", artist: "Kojo Waters", views: "245K", thumbnail: "https://picsum.photos/seed/video1/600/400" },
    { id: "v2", title: "Desert Mirage", artist: "Sahara Sounds", views: "182K", thumbnail: "https://picsum.photos/seed/video2/600/400" },
    { id: "v3", title: "Ocean Dreams", artist: "Coastal Rhythm", views: "156K", thumbnail: "https://picsum.photos/seed/video3/600/400" },
  ];

  const trendingArtists = [
    { id: "1", name: "Ama Divine", bio: "Blending traditional rhythms with modern beats", genre: ["Afrobeat", "Highlife"], followers: 34500 },
    { id: "2", name: "Chief Beats", bio: "Producer & DJ from Lagos", genre: ["Afro-house"], followers: 28900 },
  ];

  const genres = ["Afrobeat", "Afro-pop", "Highlife", "Afro-fusion", "Afro-house"];

  const handleTip = (trackId: string, trackTitle: string) => {
    toast({
      title: "Tip Jar Opened",
      description: `Send a tip to support "${trackTitle}"`,
    });
  };

  const handleShare = (trackId: string, trackTitle: string) => {
    toast({
      title: "Share Options",
      description: `Share "${trackTitle}" on social media`,
    });
  };

  const handleSubmitToRadio = (trackId: string, trackTitle: string) => {
    toast({
      title: "Submitted to Radio",
      description: `"${trackTitle}" has been submitted to Afromusic Radio for airplay consideration`,
    });
  };

  const handlePlayRadio = () => {
    const newState = !isRadioPlaying;
    setIsRadioPlaying(newState);
    toast({
      title: newState ? "Radio Playing" : "Radio Stopped",
      description: newState
        ? "Now playing: Afromusic Radio - 24/7 Afrobeat hits"
        : "Afromusic Radio has been paused",
    });
  };

  const handleAutoplayChange = (checked: boolean) => {
    setRadioAutoplay(checked);
    toast({
      title: checked ? "Autoplay Enabled" : "Autoplay Disabled",
      description: checked 
        ? "Radio will continue playing automatically" 
        : "Radio autoplay has been turned off",
    });
    if (checked && !isRadioPlaying) {
      setTimeout(() => setIsRadioPlaying(true), 500);
    } else if (!checked && isRadioPlaying) {
      setIsRadioPlaying(false);
    }
  };

  const handleVideoClick = (video: { id: string; title: string; artist: string }) => {
    setSelectedVideo(video);
    toast({
      title: "Video Player",
      description: `Now playing: ${video.title} by ${video.artist}`,
    });
  };

  const handleFollowArtist = (artistName: string) => {
    toast({
      title: "Following Artist",
      description: `You're now following ${artistName}`,
    });
  };

  const scrollCarousel = (ref: React.RefObject<HTMLDivElement>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = ref.current.clientWidth * 0.8;
      ref.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <audio ref={audioRef} src={radioStreamUrl} loop />
      <div className="mx-auto max-w-md">
        <header className="sticky top-0 z-10 backdrop-blur-xl bg-background/80 border-b border-white/5">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <img src={logoImage} alt="AfroMusic" className="h-10 w-auto" data-testid="img-logo" />
              <p className="text-sm text-muted-foreground">Discover the rhythm</p>
            </div>
            <Button size="icon" variant="ghost" data-testid="button-notifications">
              <Bell className="w-5 h-5" />
            </Button>
          </div>
        </header>

        <main className="p-4 space-y-8">
          <HeroCarousel />

          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Radio className="w-5 h-5 text-neon-pink" />
                <h2 className="text-xl font-semibold">Radio Stations</h2>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-7 w-7"
                  onClick={() => scrollCarousel(radioScrollRef, 'left')}
                  data-testid="button-scroll-radio-left"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-7 w-7"
                  onClick={() => scrollCarousel(radioScrollRef, 'right')}
                  data-testid="button-scroll-radio-right"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div 
              ref={radioScrollRef}
              className="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2"
            >
              {radioStations.map((station) => (
                <Card 
                  key={station.id}
                  className="border-neon-pink/20 bg-neon-pink/5 flex-shrink-0 w-72 snap-start hover-elevate active-elevate-2"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Radio className="w-5 h-5 text-neon-pink" />
                        <div>
                          <h3 className="font-semibold">{station.name}</h3>
                          <p className="text-xs text-muted-foreground">{station.description}</p>
                        </div>
                      </div>
                      <Badge className="bg-neon-pink/20 border-neon-pink/40 text-neon-pink">
                        LIVE
                      </Badge>
                    </div>
                    <Badge variant="outline" className="border-neon-pink/30 text-neon-pink text-xs mb-3">
                      {station.genre}
                    </Badge>
                    <div className="flex gap-2">
                      <Button
                        className="flex-1 bg-neon-pink text-white"
                        onClick={handlePlayRadio}
                        data-testid={`button-play-radio-${station.id}`}
                      >
                        {isRadioPlaying ? (
                          <>
                            <Pause className="w-4 h-4 mr-2 fill-white" />
                            Pause
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 mr-2 fill-white" />
                            Play
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-3 justify-end">
              <Label htmlFor="radio-autoplay" className="text-sm cursor-pointer text-muted-foreground">
                Autoplay
              </Label>
              <Switch
                id="radio-autoplay"
                checked={radioAutoplay}
                onCheckedChange={handleAutoplayChange}
                data-testid="switch-radio-autoplay"
              />
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5 text-neon-purple" />
                <h2 className="text-xl font-semibold">Music Videos</h2>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-7 w-7"
                  onClick={() => scrollCarousel(videoScrollRef, 'left')}
                  data-testid="button-scroll-videos-left"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-7 w-7"
                  onClick={() => scrollCarousel(videoScrollRef, 'right')}
                  data-testid="button-scroll-videos-right"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" data-testid="button-view-all-videos">
                  View All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
            <div 
              ref={videoScrollRef}
              className="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {musicVideos.map((video) => (
                <Card 
                  key={video.id} 
                  className="border-white/5 overflow-hidden hover-elevate active-elevate-2 cursor-pointer flex-shrink-0 w-64 snap-start transition-transform" 
                  onClick={() => handleVideoClick(video)}
                  data-testid={`card-video-${video.id}`}
                >
                  <div className="relative h-40 bg-gradient-to-br from-neon-purple/20 to-neon-blue/20">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-neon-blue/90 flex items-center justify-center hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                      </div>
                    </div>
                    <Badge className="absolute top-2 right-2 bg-neon-purple/90 border-0 text-xs shadow-[0_0_10px_rgba(168,85,247,0.4)]">
                      <Sparkles className="w-2.5 h-2.5 mr-1" />
                      AI
                    </Badge>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm truncate">{video.title}</h3>
                    <p className="text-xs text-muted-foreground truncate">{video.artist}</p>
                    <p className="text-xs text-muted-foreground mt-1">{video.views} views</p>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-neon-purple" />
                <h2 className="text-xl font-semibold">For You</h2>
                <Badge variant="outline" className="border-neon-purple/30 text-neon-purple text-xs">
                  AI Powered
                </Badge>
              </div>
              <Button variant="ghost" size="sm" data-testid="button-see-all-for-you">
                See All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {aiForYou.map((track) => (
                <div key={track.id} className="space-y-2">
                  <TrackCard {...track} />
                  <div className="grid grid-cols-3 gap-1">
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-neon-green/30 text-neon-green text-xs h-7"
                      onClick={() => handleTip(track.id, track.title)}
                      data-testid={`button-tip-${track.id}`}
                    >
                      <DollarSign className="w-3 h-3 mr-1" />
                      Tip
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-neon-blue/30 text-neon-blue text-xs h-7"
                      onClick={() => handleShare(track.id, track.title)}
                      data-testid={`button-share-${track.id}`}
                    >
                      <Share2 className="w-3 h-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-neon-pink/30 text-neon-pink text-xs h-7"
                      onClick={() => handleSubmitToRadio(track.id, track.title)}
                      data-testid={`button-radio-${track.id}`}
                    >
                      <Radio className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-neon-blue" />
                <h2 className="text-xl font-semibold">Trending Near You</h2>
              </div>
              <div className="flex items-center gap-2">
                <Select defaultValue="lagos">
                  <SelectTrigger className="h-7 text-xs border-neon-blue/30 w-auto" data-testid="select-location">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lagos">Lagos, Nigeria</SelectItem>
                    <SelectItem value="accra">Accra, Ghana</SelectItem>
                    <SelectItem value="johannesburg">Johannesburg, SA</SelectItem>
                    <SelectItem value="nairobi">Nairobi, Kenya</SelectItem>
                    <SelectItem value="london">London, UK</SelectItem>
                    <SelectItem value="newyork">New York, USA</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="ghost" size="sm" data-testid="button-see-all-trending">
                  See All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {trendingNearYou.map((track) => (
                <div key={track.id} className="space-y-2">
                  <TrackCard {...track} />
                  <div className="grid grid-cols-3 gap-1">
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-neon-green/30 text-neon-green text-xs h-7"
                      onClick={() => handleTip(track.id, track.title)}
                      data-testid={`button-tip-${track.id}`}
                    >
                      <DollarSign className="w-3 h-3 mr-1" />
                      Tip
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-neon-blue/30 text-neon-blue text-xs h-7"
                      onClick={() => handleShare(track.id, track.title)}
                      data-testid={`button-share-${track.id}`}
                    >
                      <Share2 className="w-3 h-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-neon-pink/30 text-neon-pink text-xs h-7"
                      onClick={() => handleSubmitToRadio(track.id, track.title)}
                      data-testid={`button-radio-${track.id}`}
                    >
                      <Radio className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-neon-green" />
                <h2 className="text-xl font-semibold">Top Charts</h2>
              </div>
              <Button variant="ghost" size="sm" data-testid="button-view-all-charts">
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <Card className="border-white/5">
              <CardContent className="p-3 space-y-1">
                {topCharts.map((entry) => (
                  <ChartEntry key={entry.rank} {...entry} />
                ))}
              </CardContent>
            </Card>
          </section>

          <section>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-neon-pink" />
              <h2 className="text-xl font-semibold">Featured Genres</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <GenreTag key={genre} genre={genre} />
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Trending Now</h2>
              <Button variant="ghost" size="sm" data-testid="button-see-all-trending-now">
                See All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {featuredTracks.map((track) => (
                <div key={track.id} className="space-y-2">
                  <TrackCard {...track} />
                  <div className="grid grid-cols-3 gap-1">
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-neon-green/30 text-neon-green text-xs h-7"
                      onClick={() => handleTip(track.id, track.title)}
                      data-testid={`button-tip-${track.id}`}
                    >
                      <DollarSign className="w-3 h-3 mr-1" />
                      Tip
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-neon-blue/30 text-neon-blue text-xs h-7"
                      onClick={() => handleShare(track.id, track.title)}
                      data-testid={`button-share-${track.id}`}
                    >
                      <Share2 className="w-3 h-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-neon-pink/30 text-neon-pink text-xs h-7"
                      onClick={() => handleSubmitToRadio(track.id, track.title)}
                      data-testid={`button-radio-${track.id}`}
                    >
                      <Radio className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Rising Artists</h2>
              <Button variant="ghost" size="sm" data-testid="button-see-all-artists">
                See All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <div className="space-y-4">
              {trendingArtists.map((artist) => (
                <div key={artist.id} className="space-y-2">
                  <ArtistCard
                    id={artist.id}
                    name={artist.name}
                    bio={artist.bio}
                    genre={artist.genre}
                    followers={artist.followers}
                  />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-neon-blue/30 text-neon-blue"
                      onClick={() => handleFollowArtist(artist.name)}
                      data-testid={`button-follow-${artist.id}`}
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      Follow
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-neon-purple/30 text-neon-purple"
                      data-testid={`button-subscribe-${artist.id}`}
                      onClick={() => toast({ title: "Fan Club", description: `Join ${artist.name}'s exclusive fan club` })}
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Subscribe
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      <Dialog open={!!selectedVideo} onOpenChange={(open) => !open && setSelectedVideo(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedVideo?.title}</DialogTitle>
            <DialogDescription>{selectedVideo?.artist}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="aspect-video bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 rounded-md flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-neon-blue/90 flex items-center justify-center">
                <Play className="w-8 h-8 text-black fill-black ml-1" />
              </div>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1 bg-neon-green text-black" data-testid="button-video-tip">
                <DollarSign className="w-4 h-4 mr-2" />
                Tip Artist
              </Button>
              <Button variant="outline" className="flex-1" data-testid="button-video-share">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
            <div className="border-t border-white/5 pt-4">
              <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Comments
              </h4>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-neon-purple/20 flex items-center justify-center text-xs">
                    MF
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium">Music Fan</p>
                    <p className="text-xs text-muted-foreground">Amazing video! Love the energy 🔥</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-neon-blue/20 flex items-center justify-center text-xs">
                    AL
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium">Afro Lover</p>
                    <p className="text-xs text-muted-foreground">This is fire! 🎵</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

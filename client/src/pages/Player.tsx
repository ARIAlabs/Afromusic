import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  ChevronDown,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Heart,
  Share2,
  MoreHorizontal,
  Volume2,
  ListMusic,
} from "lucide-react";

export default function Player() {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/player/:id");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [progress, setProgress] = useState(33);
  const [volume, setVolume] = useState(75);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);

  const track = {
    id: params?.id || "1",
    title: "Rhythm of the Night",
    artist: "Kojo Waters",
    album: "Afrobeat Dreams",
    genre: "Afrobeat",
    duration: "3:45",
    currentTime: "1:14",
    coverImage: `https://picsum.photos/seed/${params?.id || "1"}-player/600/600`,
    plays: 24500,
    likes: 2100,
  };

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="mx-auto max-w-md w-full flex-1 flex flex-col">
        <header className="flex items-center justify-between p-4">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setLocation("/")}
            data-testid="button-back"
          >
            <ChevronDown className="w-6 h-6" />
          </Button>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">Playing from</p>
            <p className="text-sm font-medium">Trending Now</p>
          </div>

          <Button size="icon" variant="ghost" data-testid="button-menu">
            <MoreHorizontal className="w-6 h-6" />
          </Button>
        </header>

        <main className="flex-1 flex flex-col px-6 pb-6 space-y-6">
          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-full max-w-sm aspect-square">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/30 to-neon-blue/30 rounded-2xl blur-3xl" />
              <img
                src={track.coverImage}
                alt={track.title}
                className="relative w-full h-full object-cover rounded-2xl shadow-2xl ring-1 ring-white/10"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold text-foreground truncate">
                  {track.title}
                </h1>
                <p className="text-lg text-muted-foreground truncate">
                  {track.artist}
                </p>
              </div>

              <button
                onClick={() => {
                  setIsLiked(!isLiked);
                  console.log(isLiked ? "Unliked" : "Liked", track.title);
                }}
                className="mt-1"
                data-testid="button-like"
              >
                <Heart
                  className={`w-7 h-7 transition-colors ${
                    isLiked
                      ? "text-neon-pink fill-neon-pink"
                      : "text-muted-foreground"
                  }`}
                />
              </button>
            </div>

            <div className="flex gap-2">
              <Badge variant="outline" className="border-neon-blue/30 text-neon-blue">
                {track.genre}
              </Badge>
              <Badge variant="outline" className="border-white/20">
                {track.plays.toLocaleString()} plays
              </Badge>
            </div>
          </div>

          <div className="space-y-2">
            <Slider
              value={[progress]}
              onValueChange={(value) => {
                setProgress(value[0]);
                console.log("Seek to:", value[0]);
              }}
              max={100}
              step={0.1}
              className="cursor-pointer"
              data-testid="slider-progress"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{track.currentTime}</span>
              <span>{track.duration}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                setIsShuffle(!isShuffle);
                console.log("Shuffle:", !isShuffle);
              }}
              className={`transition-colors ${
                isShuffle ? "text-neon-blue" : "text-muted-foreground"
              }`}
              data-testid="button-shuffle"
            >
              <Shuffle className="w-5 h-5" />
            </button>

            <button
              onClick={() => console.log("Previous track")}
              className="text-foreground"
              data-testid="button-previous"
            >
              <SkipBack className="w-7 h-7" />
            </button>

            <button
              onClick={() => {
                setIsPlaying(!isPlaying);
                console.log(isPlaying ? "Paused" : "Playing");
              }}
              className="bg-neon-blue rounded-full p-5 shadow-[0_0_30px_rgba(0,200,255,0.5)] hover-elevate active-elevate-2"
              data-testid="button-play-pause"
            >
              {isPlaying ? (
                <Pause className="w-8 h-8 text-black fill-black" />
              ) : (
                <Play className="w-8 h-8 text-black fill-black ml-0.5" />
              )}
            </button>

            <button
              onClick={() => console.log("Next track")}
              className="text-foreground"
              data-testid="button-next"
            >
              <SkipForward className="w-7 h-7" />
            </button>

            <button
              onClick={() => {
                setIsRepeat(!isRepeat);
                console.log("Repeat:", !isRepeat);
              }}
              className={`transition-colors ${
                isRepeat ? "text-neon-blue" : "text-muted-foreground"
              }`}
              data-testid="button-repeat"
            >
              <Repeat className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-muted-foreground" />
            <Slider
              value={[volume]}
              onValueChange={(value) => {
                setVolume(value[0]);
                console.log("Volume:", value[0]);
              }}
              max={100}
              step={1}
              className="cursor-pointer flex-1"
              data-testid="slider-volume"
            />
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 border-white/10"
              onClick={() => console.log("Share track")}
              data-testid="button-share"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button
              variant="outline"
              className="flex-1 border-white/10"
              onClick={() => console.log("View queue")}
              data-testid="button-queue"
            >
              <ListMusic className="w-4 h-4 mr-2" />
              Queue
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}

import { Bell, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import TrackCard from "@/components/TrackCard";
import ArtistCard from "@/components/ArtistCard";
import GenreTag from "@/components/GenreTag";
import HeroCarousel from "@/components/HeroCarousel";

export default function Home() {
  const featuredTracks = [
    { id: "1", title: "Rhythm of Africa", artist: "Kojo Waters", genre: "Afrobeat", plays: 24500, likes: 2100 },
    { id: "2", title: "Desert Dreams", artist: "Sahara Sounds", genre: "Afro-fusion", plays: 18200, likes: 1450 },
  ];

  const trendingArtists = [
    { id: "1", name: "Ama Divine", bio: "Blending traditional rhythms with modern beats", genre: ["Afrobeat", "Highlife"], followers: 34500 },
    { id: "2", name: "Chief Beats", bio: "Producer & DJ from Lagos", genre: ["Afro-house"], followers: 28900 },
  ];

  const genres = ["Afrobeat", "Afro-pop", "Highlife", "Afro-fusion", "Afro-house"];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md">
        <header className="sticky top-0 z-10 backdrop-blur-xl bg-background/80 border-b border-white/5">
          <div className="flex items-center justify-between p-4">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
                Afromusic
              </h1>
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
            <h2 className="text-xl font-semibold mb-4">Trending Now</h2>
            <div className="grid grid-cols-2 gap-4">
              {featuredTracks.map((track) => (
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
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">Rising Artists</h2>
            <div className="space-y-4">
              {trendingArtists.map((artist) => (
                <ArtistCard
                  key={artist.id}
                  id={artist.id}
                  name={artist.name}
                  bio={artist.bio}
                  genre={artist.genre}
                  followers={artist.followers}
                />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

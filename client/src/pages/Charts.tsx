import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ChartEntry from "@/components/ChartEntry";

export default function Charts() {
  const topTracks = [
    { rank: 1, prev: 3, title: "African Giant", artist: "Burna Boy", plays: 2450000 },
    { rank: 2, prev: 1, title: "Essence", artist: "Wizkid ft. Tems", plays: 2100000 },
    { rank: 3, prev: 2, title: "Calm Down", artist: "Rema", plays: 1890000 },
    { rank: 4, prev: 5, title: "Organize", artist: "Asake", plays: 1670000 },
    { rank: 5, prev: 4, title: "Last Last", artist: "Burna Boy", plays: 1520000 },
  ];

  const afrobeatTracks = [
    { rank: 1, prev: 1, title: "Ye", artist: "Burna Boy", plays: 1850000 },
    { rank: 2, prev: 3, title: "Fall", artist: "Davido", plays: 1720000 },
    { rank: 3, prev: 2, title: "Jerusalema", artist: "Master KG", plays: 1650000 },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md">
        <header className="sticky top-0 z-10 backdrop-blur-xl bg-background/80 border-b border-white/5 p-4">
          <h1 className="text-2xl font-bold">Charts</h1>
          <p className="text-sm text-muted-foreground">Top tracks this week</p>
        </header>

        <Tabs defaultValue="top" className="p-4">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="top" data-testid="tab-top">Top 100</TabsTrigger>
            <TabsTrigger value="afrobeat" data-testid="tab-afrobeat">Afrobeat</TabsTrigger>
            <TabsTrigger value="trending" data-testid="tab-trending">Trending</TabsTrigger>
          </TabsList>

          <TabsContent value="top" className="space-y-2 mt-0">
            {topTracks.map((track) => (
              <ChartEntry
                key={track.rank}
                rank={track.rank}
                previousRank={track.prev}
                title={track.title}
                artistName={track.artist}
                plays={track.plays}
              />
            ))}
          </TabsContent>

          <TabsContent value="afrobeat" className="space-y-2 mt-0">
            {afrobeatTracks.map((track) => (
              <ChartEntry
                key={track.rank}
                rank={track.rank}
                previousRank={track.prev}
                title={track.title}
                artistName={track.artist}
                plays={track.plays}
              />
            ))}
          </TabsContent>

          <TabsContent value="trending" className="space-y-2 mt-0">
            <div className="text-center py-12 text-muted-foreground">
              Trending charts updated daily
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

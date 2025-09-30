import { Settings, Share2, DollarSign, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StatsCard from "@/components/StatsCard";
import TrackCard from "@/components/TrackCard";
import { Play, Heart, Users } from "lucide-react";

export default function Profile() {
  const userTracks = [
    { id: "1", title: "My Latest Hit", artistName: "You", genre: "Afrobeat", plays: 12400, likes: 890 },
    { id: "2", title: "Exclusive Track", artistName: "You", genre: "Afro-pop", plays: 8200, likes: 620, isLocked: true },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md">
        <div className="relative h-32 bg-gradient-to-r from-neon-purple/30 via-neon-pink/30 to-neon-blue/30 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/profile-banner/800/300"
            alt="Profile banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          <Button
            size="icon"
            variant="ghost"
            className="absolute top-4 right-4 backdrop-blur-sm bg-black/20"
            data-testid="button-settings"
          >
            <Settings className="w-5 h-5" />
          </Button>
        </div>

        <div className="px-4 -mt-16 relative space-y-6">
          <div className="flex items-end gap-4">
            <Avatar className="w-24 h-24 border-4 border-background ring-2 ring-neon-blue/50">
              <AvatarImage src="https://picsum.photos/seed/profile-avatar/200/200" alt="Profile" />
              <AvatarFallback className="bg-neon-purple/20 text-2xl font-bold">
                DJ
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">DJ Afro</h1>
                <Badge className="bg-neon-purple border-0 text-xs">
                  Label Ready
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">Afrobeat Artist</p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            Creating authentic Afrobeat sounds from Lagos. Blending traditional rhythms with modern production.
          </p>

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1 border-neon-pink/30 text-neon-pink hover-elevate"
              data-testid="button-share"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button
              className="flex-1 bg-neon-blue hover:bg-neon-blue text-black"
              data-testid="button-tip"
            >
              <DollarSign className="w-4 h-4 mr-2" />
              Tip Jar
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <StatsCard icon={Play} label="Plays" value="45.2K" iconColor="text-neon-blue" />
            <StatsCard icon={Heart} label="Likes" value="8.9K" iconColor="text-neon-pink" />
            <StatsCard icon={Users} label="Followers" value="12.4K" iconColor="text-neon-purple" />
          </div>

          <Tabs defaultValue="tracks">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="tracks" data-testid="tab-tracks">Tracks</TabsTrigger>
              <TabsTrigger value="locked" data-testid="tab-locked">
                <Lock className="w-3 h-3 mr-1" />
                Locked
              </TabsTrigger>
            </TabsList>

            <TabsContent value="tracks" className="mt-4">
              <div className="grid grid-cols-2 gap-4">
                {userTracks.filter(t => !t.isLocked).map((track) => (
                  <TrackCard key={track.id} {...track} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="locked" className="mt-4">
              <div className="grid grid-cols-2 gap-4">
                {userTracks.filter(t => t.isLocked).map((track) => (
                  <TrackCard key={track.id} {...track} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

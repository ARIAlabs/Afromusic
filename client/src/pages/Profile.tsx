import {
  Settings,
  Share2,
  DollarSign,
  Lock,
  Play,
  Heart,
  Users,
  TrendingUp,
  MapPin,
  Calendar,
  Sparkles,
  Target,
  Radio,
  ListMusic,
  Video,
  Shield,
  Lightbulb,
  Briefcase,
  Rocket,
  Award,
  Music,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import StatsCard from "@/components/StatsCard";
import TrackCard from "@/components/TrackCard";

export default function Profile() {
  const userTracks = [
    { id: "1", title: "My Latest Hit", artistName: "You", genre: "Afrobeat", plays: 12400, likes: 890 },
    { id: "2", title: "Exclusive Track", artistName: "You", genre: "Afro-pop", plays: 8200, likes: 620, isLocked: true },
    { id: "3", title: "Summer Vibes", artistName: "You", genre: "Afrobeat", plays: 15300, likes: 1240 },
  ];

  const aiInsights = {
    topRegion: "Lagos, Nigeria",
    topGenre: "Afrobeat",
    growthRate: "+127%",
    recommendation: "Your Afro-pop tracks get 40% more engagement. Consider releasing more in this genre.",
    nextRelease: "Based on your fans' listening patterns, Friday 8PM is your best release time.",
  };

  const crowdfunding = {
    goal: 5000,
    raised: 3240,
    backers: 47,
    daysLeft: 12,
  };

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

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              className="border-neon-pink/30 text-neon-pink"
              data-testid="button-share"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button
              className="bg-neon-blue text-black"
              data-testid="button-tip"
            >
              <DollarSign className="w-4 h-4 mr-2" />
              Tip Jar
            </Button>
            <Button
              variant="outline"
              className="border-neon-purple/30 text-neon-purple"
              data-testid="button-work-with-me"
            >
              <Briefcase className="w-4 h-4 mr-2" />
              Work With Me
            </Button>
            <Button
              variant="outline"
              className="border-neon-green/30 text-neon-green"
              data-testid="button-fan-club"
            >
              <Users className="w-4 h-4 mr-2" />
              Fan Club
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <StatsCard icon={Play} label="Plays" value="45.2K" iconColor="text-neon-blue" />
            <StatsCard icon={Heart} label="Likes" value="8.9K" iconColor="text-neon-pink" />
            <StatsCard icon={Users} label="Followers" value="12.4K" iconColor="text-neon-purple" />
          </div>

          <Card className="border-white/5">
            <CardHeader className="gap-1 space-y-0 pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-neon-blue" />
                Learn: Growing Your Fanbase
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>• <strong>Post consistently</strong> – Upload 2-3 tracks per month to stay visible</p>
              <p>• <strong>Engage fans</strong> – Respond to comments and create exclusive content</p>
              <p>• <strong>Use AI insights</strong> – Check your growth data weekly to optimize strategy</p>
              <p>• <strong>Collaborate</strong> – Feature other artists to cross-promote</p>
            </CardContent>
          </Card>

          <Card className="border-neon-purple/20 bg-neon-purple/5">
            <CardHeader className="gap-1 space-y-0 pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-neon-purple" />
                AI Growth Insights
              </CardTitle>
              <CardDescription>Powered by AI • Updated weekly</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>Top Region</span>
                  </div>
                  <p className="font-semibold">{aiInsights.topRegion}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Music className="w-3 h-3" />
                    <span>Top Genre</span>
                  </div>
                  <p className="font-semibold">{aiInsights.topGenre}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <TrendingUp className="w-3 h-3" />
                    <span>Growth (30 days)</span>
                  </div>
                  <p className="font-semibold text-neon-green">{aiInsights.growthRate}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    <span>Best Release Time</span>
                  </div>
                  <p className="font-semibold text-xs">Fri 8PM</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Target className="w-4 h-4 text-neon-purple mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">{aiInsights.recommendation}</p>
                </div>
                <div className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-neon-blue mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">{aiInsights.nextRelease}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-neon-green/20 bg-neon-green/5">
            <CardHeader className="gap-1 space-y-0 pb-3">
              <CardTitle className="text-base flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Rocket className="w-4 h-4 text-neon-green" />
                  Active Crowdfunding
                </div>
                <Badge variant="outline" className="border-neon-green/30 text-neon-green text-xs">
                  {crowdfunding.daysLeft} days left
                </Badge>
              </CardTitle>
              <CardDescription>Fund my next album project</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">${crowdfunding.raised.toLocaleString()} raised</span>
                  <span className="font-semibold">${crowdfunding.goal.toLocaleString()} goal</span>
                </div>
                <Progress value={(crowdfunding.raised / crowdfunding.goal) * 100} className="h-2" />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{crowdfunding.backers} backers</span>
                <Button size="sm" className="bg-neon-green text-black" data-testid="button-view-campaign">
                  View Campaign
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="border-neon-pink/30 text-neon-pink"
              data-testid="button-submit-radio"
            >
              <Radio className="w-4 h-4 mr-2" />
              Submit to Radio
            </Button>
            <Button
              variant="outline"
              className="border-neon-blue/30 text-neon-blue"
              data-testid="button-submit-charts"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Submit to Charts
            </Button>
            <Button
              variant="outline"
              className="border-neon-purple/30 text-neon-purple"
              data-testid="button-start-crowdfund"
            >
              <Rocket className="w-4 h-4 mr-2" />
              Start Crowdfund
            </Button>
            <Button
              variant="outline"
              className="border-white/20"
              data-testid="button-ip-rights"
            >
              <Shield className="w-4 h-4 mr-2" />
              IP & Rights
            </Button>
          </div>

          <Tabs defaultValue="tracks">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="tracks" data-testid="tab-tracks">
                <Music className="w-3 h-3 mr-1" />
                Tracks
              </TabsTrigger>
              <TabsTrigger value="videos" data-testid="tab-videos">
                <Video className="w-3 h-3 mr-1" />
                Videos
              </TabsTrigger>
              <TabsTrigger value="locked" data-testid="tab-locked">
                <Lock className="w-3 h-3 mr-1" />
                Locked
              </TabsTrigger>
              <TabsTrigger value="fanclub" data-testid="tab-fanclub">
                <Award className="w-3 h-3 mr-1" />
                Club
              </TabsTrigger>
            </TabsList>

            <TabsContent value="tracks" className="mt-4">
              <div className="grid grid-cols-2 gap-4">
                {userTracks.filter(t => !t.isLocked).map((track) => (
                  <TrackCard key={track.id} {...track} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="videos" className="mt-4 space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="border-white/5">
                  <div className="relative aspect-video bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex items-center justify-center overflow-hidden">
                    <img
                      src={`https://picsum.photos/seed/video-${i}/600/400`}
                      alt={`Video ${i}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 hover-elevate">
                      <div className="w-12 h-12 rounded-full bg-neon-blue flex items-center justify-center">
                        <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                      </div>
                    </div>
                    <Badge className="absolute top-2 right-2 bg-neon-purple/90 border-0 text-xs">
                      <Sparkles className="w-3 h-3 mr-1" />
                      AI Generated
                    </Badge>
                  </div>
                  <CardContent className="p-3">
                    <h3 className="font-semibold text-sm">Video Title {i}</h3>
                    <p className="text-xs text-muted-foreground">24K views • 2 days ago</p>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="locked" className="mt-4">
              <div className="grid grid-cols-2 gap-4">
                {userTracks.filter(t => t.isLocked).map((track) => (
                  <TrackCard key={track.id} {...track} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="fanclub" className="mt-4 space-y-4">
              <Card className="border-neon-purple/20 bg-neon-purple/5">
                <CardHeader className="gap-1 space-y-0 pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Award className="w-4 h-4 text-neon-purple" />
                    Fan Club Membership
                  </CardTitle>
                  <CardDescription>Exclusive perks for your biggest supporters</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Active Members</span>
                      <span className="text-sm font-bold text-neon-purple">247</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Monthly Revenue</span>
                      <span className="text-sm font-bold text-neon-green">$1,235</span>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-neon-purple" />
                      $4.99/month subscription
                    </p>
                    <p>• Early access to new releases</p>
                    <p>• Exclusive behind-the-scenes content</p>
                    <p>• Members-only live sessions</p>
                    <p>• Special Discord channel access</p>
                  </div>
                  <Button className="w-full bg-neon-purple text-white" data-testid="button-manage-fanclub">
                    Manage Fan Club
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-white/5">
                <CardHeader className="gap-1 space-y-0 pb-3">
                  <CardTitle className="text-sm">Recent Fan Club Posts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-3 p-2 rounded-lg hover-elevate">
                      <div className="w-16 h-16 rounded bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">Exclusive Preview {i}</h4>
                        <p className="text-xs text-muted-foreground">Posted {i} days ago</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <Card className="border-white/5">
            <CardHeader className="gap-1 space-y-0 pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Shield className="w-4 h-4 text-neon-purple" />
                IP & Rights Management
              </CardTitle>
              <CardDescription>Protect and manage your intellectual property</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="border-white/10" data-testid="button-check-originality">
                  <Shield className="w-4 h-4 mr-2" />
                  Check Originality
                </Button>
                <Button variant="outline" className="border-white/10" data-testid="button-register-track">
                  <Award className="w-4 h-4 mr-2" />
                  Register Track
                </Button>
              </div>
              <div className="p-3 rounded-lg bg-neon-blue/10 border border-neon-blue/20">
                <p className="text-xs text-neon-blue flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span><strong>Your Rights:</strong> All tracks uploaded to Afromusic remain 100% your intellectual property. You retain full ownership and can license or sell your music freely.</span>
                </p>
              </div>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>• <strong>3 tracks</strong> registered with copyright protection</p>
                <p>• <strong>All tracks</strong> passed originality verification</p>
                <p>• <strong>Licensed:</strong> 1 track to commercial use</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

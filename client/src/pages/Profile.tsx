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
  Edit,
  Globe,
  Instagram,
  Youtube,
  Twitter,
  Pin,
} from "lucide-react";
import { SiSpotify, SiSoundcloud } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import StatsCard from "@/components/StatsCard";
import TrackCard from "@/components/TrackCard";
import { useState } from "react";

export default function Profile() {
  const { toast } = useToast();
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [workWithMeOpen, setWorkWithMeOpen] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "DJ Afro",
    bio: "Creating authentic Afrobeat sounds from Lagos. Blending traditional rhythms with modern production.",
    website: "https://djafro.com",
    instagram: "@djafro",
    youtube: "@djafroofficial",
    twitter: "@djafro",
    spotify: "djafro",
    soundcloud: "djafro",
  });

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
          <div className="absolute top-4 right-4 flex gap-2">
            <Dialog open={editProfileOpen} onOpenChange={setEditProfileOpen}>
              <DialogTrigger asChild>
                <Button
                  size="icon"
                  variant="ghost"
                  className="backdrop-blur-sm bg-black/20"
                  data-testid="button-edit-profile"
                >
                  <Edit className="w-5 h-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Edit Profile</DialogTitle>
                  <DialogDescription>Update your profile information and social links</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Display Name</Label>
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      data-testid="input-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                      rows={3}
                      data-testid="input-bio"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      value={profileData.website}
                      onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                      placeholder="https://your-website.com"
                      data-testid="input-website"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="instagram">Instagram</Label>
                    <Input
                      id="instagram"
                      value={profileData.instagram}
                      onChange={(e) => setProfileData({ ...profileData, instagram: e.target.value })}
                      placeholder="@username"
                      data-testid="input-instagram"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="twitter">Twitter/X</Label>
                    <Input
                      id="twitter"
                      value={profileData.twitter}
                      onChange={(e) => setProfileData({ ...profileData, twitter: e.target.value })}
                      placeholder="@username"
                      data-testid="input-twitter"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="youtube">YouTube</Label>
                    <Input
                      id="youtube"
                      value={profileData.youtube}
                      onChange={(e) => setProfileData({ ...profileData, youtube: e.target.value })}
                      placeholder="@channel"
                      data-testid="input-youtube"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="spotify">Spotify Artist ID</Label>
                    <Input
                      id="spotify"
                      value={profileData.spotify}
                      onChange={(e) => setProfileData({ ...profileData, spotify: e.target.value })}
                      placeholder="artist-id"
                      data-testid="input-spotify"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="soundcloud">SoundCloud</Label>
                    <Input
                      id="soundcloud"
                      value={profileData.soundcloud}
                      onChange={(e) => setProfileData({ ...profileData, soundcloud: e.target.value })}
                      placeholder="username"
                      data-testid="input-soundcloud"
                    />
                  </div>
                  <Button
                    className="w-full bg-neon-blue text-black"
                    onClick={() => {
                      setEditProfileOpen(false);
                      toast({
                        title: "Profile Updated",
                        description: "Your profile has been successfully updated",
                      });
                    }}
                    data-testid="button-save-profile"
                  >
                    Save Changes
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            <Button
              size="icon"
              variant="ghost"
              className="backdrop-blur-sm bg-black/20"
              data-testid="button-settings"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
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
            {profileData.bio}
          </p>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              data-testid="link-website"
            >
              <Globe className="w-4 h-4 text-neon-blue" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              data-testid="link-instagram"
            >
              <Instagram className="w-4 h-4 text-neon-pink" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              data-testid="link-twitter"
            >
              <Twitter className="w-4 h-4 text-neon-blue" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              data-testid="link-youtube"
            >
              <Youtube className="w-4 h-4 text-neon-pink" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              data-testid="link-spotify"
            >
              <SiSpotify className="w-4 h-4 text-neon-green" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              data-testid="link-soundcloud"
            >
              <SiSoundcloud className="w-4 h-4 text-neon-purple" />
            </Button>
          </div>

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
            <Dialog open={workWithMeOpen} onOpenChange={setWorkWithMeOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="border-neon-purple/30 text-neon-purple"
                  data-testid="button-work-with-me"
                >
                  <Briefcase className="w-4 h-4 mr-2" />
                  Work With Me
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Collaboration Request</DialogTitle>
                  <DialogDescription>Share your project details to work with DJ Afro</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="project-type">Project Type</Label>
                    <Select>
                      <SelectTrigger id="project-type" data-testid="select-project-type">
                        <SelectValue placeholder="Select project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="production">Music Production</SelectItem>
                        <SelectItem value="feature">Feature/Collaboration</SelectItem>
                        <SelectItem value="remix">Remix</SelectItem>
                        <SelectItem value="live">Live Performance</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="project-description">Project Description</Label>
                    <Textarea
                      id="project-description"
                      placeholder="Describe your project, vision, and what you need..."
                      rows={4}
                      data-testid="input-project-description"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="budget-range">Budget Range</Label>
                    <Select>
                      <SelectTrigger id="budget-range" data-testid="select-budget-range">
                        <SelectValue placeholder="Select budget" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-500">$0 - $500</SelectItem>
                        <SelectItem value="500-1000">$500 - $1,000</SelectItem>
                        <SelectItem value="1000-2500">$1,000 - $2,500</SelectItem>
                        <SelectItem value="2500-5000">$2,500 - $5,000</SelectItem>
                        <SelectItem value="5000+">$5,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timeline">Timeline</Label>
                    <Select>
                      <SelectTrigger id="timeline" data-testid="select-timeline">
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="urgent">ASAP (1-2 weeks)</SelectItem>
                        <SelectItem value="short">1 month</SelectItem>
                        <SelectItem value="medium">2-3 months</SelectItem>
                        <SelectItem value="flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    className="w-full bg-neon-purple text-white"
                    onClick={() => {
                      setWorkWithMeOpen(false);
                      toast({
                        title: "Request Sent",
                        description: "Your collaboration request has been sent to DJ Afro",
                      });
                    }}
                    data-testid="button-submit-collab"
                  >
                    Send Request
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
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

          <Card className="border-neon-blue/20 bg-neon-blue/5">
            <CardHeader className="gap-1 space-y-0 pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-neon-blue" />
                Detailed Analytics
              </CardTitle>
              <CardDescription>Performance insights across your content</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Top Region</span>
                  <span className="font-semibold">Lagos, Nigeria (42%)</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">2nd Region</span>
                  <span className="font-semibold">Accra, Ghana (18%)</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">3rd Region</span>
                  <span className="font-semibold">London, UK (12%)</span>
                </div>
              </div>
              
              <div className="h-px bg-border" />
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Total Tips Received</span>
                  <span className="font-semibold text-neon-green">$2,847</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Avg. Tip per Track</span>
                  <span className="font-semibold text-neon-green">$24.50</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Top Tipped Track</span>
                  <span className="font-semibold">My Latest Hit</span>
                </div>
              </div>
              
              <div className="h-px bg-border" />
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Fan Retention (30d)</span>
                  <span className="font-semibold text-neon-purple">87%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Returning Listeners</span>
                  <span className="font-semibold text-neon-purple">64%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Avg. Listen Time</span>
                  <span className="font-semibold">3:42</span>
                </div>
              </div>
            </CardContent>
          </Card>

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
              <Card className="border-neon-pink/20 bg-neon-pink/5 mb-4">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Pin className="w-4 h-4 text-neon-pink" />
                      <span className="text-sm font-semibold">Pinned Track</span>
                    </div>
                    <Badge className="bg-neon-pink/20 border-neon-pink/40 text-neon-pink text-xs">
                      Featured
                    </Badge>
                  </div>
                  <div className="mt-3">
                    <TrackCard id="1" title="My Latest Hit" artistName="You" genre="Afrobeat" plays={12400} likes={890} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    This track appears at the top of your profile. Long-press any track to pin it.
                  </p>
                </CardContent>
              </Card>
              
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm">All Tracks</h3>
                <Select defaultValue="all">
                  <SelectTrigger className="h-7 text-xs w-auto" data-testid="select-group-by">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tracks</SelectItem>
                    <SelectItem value="album">Group by Album/EP</SelectItem>
                    <SelectItem value="genre">Group by Genre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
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
                    Fan Club Membership Tiers
                  </CardTitle>
                  <CardDescription>Offer exclusive content at different subscription levels</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-3">
                    <Card className="border-white/10">
                      <CardContent className="p-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold text-sm">Bronze Fan</h4>
                            <p className="text-lg font-bold text-neon-blue">$1.99/mo</p>
                          </div>
                          <Badge variant="outline" className="border-neon-blue/30 text-neon-blue text-xs">
                            89 members
                          </Badge>
                        </div>
                        <ul className="text-xs text-muted-foreground space-y-0.5">
                          <li>• Early access to new releases</li>
                          <li>• Exclusive updates & news</li>
                        </ul>
                      </CardContent>
                    </Card>
                    
                    <Card className="border-neon-purple/20 bg-neon-purple/5">
                      <CardContent className="p-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold text-sm">Silver Fan</h4>
                            <p className="text-lg font-bold text-neon-purple">$4.99/mo</p>
                          </div>
                          <Badge variant="outline" className="border-neon-purple/30 text-neon-purple text-xs">
                            124 members
                          </Badge>
                        </div>
                        <ul className="text-xs text-muted-foreground space-y-0.5">
                          <li>• All Bronze perks</li>
                          <li>• Behind-the-scenes content</li>
                          <li>• Monthly Q&A sessions</li>
                          <li>• Discord channel access</li>
                        </ul>
                      </CardContent>
                    </Card>
                    
                    <Card className="border-neon-pink/20 bg-neon-pink/5">
                      <CardContent className="p-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold text-sm">Gold Fan</h4>
                            <p className="text-lg font-bold text-neon-pink">$9.99/mo</p>
                          </div>
                          <Badge variant="outline" className="border-neon-pink/30 text-neon-pink text-xs">
                            34 members
                          </Badge>
                        </div>
                        <ul className="text-xs text-muted-foreground space-y-0.5">
                          <li>• All Silver perks</li>
                          <li>• Exclusive unreleased tracks</li>
                          <li>• 1-on-1 video calls (quarterly)</li>
                          <li>• Name in song credits</li>
                          <li>• Priority collab requests</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="pt-2 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">Total Members</span>
                      <span className="font-bold text-neon-purple">247</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">Monthly Revenue</span>
                      <span className="font-bold text-neon-green">$1,235</span>
                    </div>
                  </div>
                  
                  <Button className="w-full bg-neon-purple text-white" data-testid="button-manage-fanclub">
                    Manage Tiers & Content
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

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import UploadZone from "@/components/UploadZone";
import {
  Sparkles,
  X,
  Upload as UploadIcon,
  Wand2,
  DollarSign,
  Lock,
  Users,
  Radio,
  TrendingUp,
  ListMusic,
  Shield,
  Lightbulb,
  CheckCircle2,
  Video,
  Image as ImageIcon,
  Music,
} from "lucide-react";

interface AIAnalysis {
  genre: string;
  subGenre: string;
  mood: string;
  bpm: number;
  suggestedTags: string[];
}

export default function Upload() {
  const [uploadMode, setUploadMode] = useState<"manual" | "ai">("manual");
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<string>("");
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [videoGenerated, setVideoGenerated] = useState(false);
  
  // Monetization options
  const [enableTipJar, setEnableTipJar] = useState(true);
  const [isLocked, setIsLocked] = useState(false);
  const [unlockPrice, setUnlockPrice] = useState("2.99");
  const [enableCrowdfunding, setEnableCrowdfunding] = useState(false);
  const [crowdfundingGoal, setCrowdfundingGoal] = useState("");
  const [enableExclusiveAccess, setEnableExclusiveAccess] = useState(false);
  const [exclusivePrice, setExclusivePrice] = useState("4.99");
  const [enableFanClub, setEnableFanClub] = useState(false);
  const [fanClubTier, setFanClubTier] = useState("1.99");
  
  // Submission options
  const [submitToRadio, setSubmitToRadio] = useState(false);
  const [submitToCharts, setSubmitToCharts] = useState(false);
  const [submitToPlaylists, setSubmitToPlaylists] = useState(false);
  
  // IP Compliance
  const [ipCheckPassed, setIpCheckPassed] = useState(false);
  const [registerTrack, setRegisterTrack] = useState(false);
  const [rightsConfirmed, setRightsConfirmed] = useState(false);

  const simulateAIAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setAiAnalysis({
        genre: "Afrobeat",
        subGenre: "Afro-pop",
        mood: "Uplifting",
        bpm: 120,
        suggestedTags: ["Dance", "Party", "Summer Vibes", "Energetic"],
      });
      setIsAnalyzing(false);
      console.log('AI analysis complete');
    }, 2500);
  };

  const simulateIPCheck = () => {
    console.log('Running IP originality check...');
    setTimeout(() => {
      setIpCheckPassed(true);
    }, 2000);
  };

  const generateMusicVideo = () => {
    if (!selectedTheme) return;
    setIsGeneratingVideo(true);
    console.log('Generating music video with theme:', selectedTheme);
    setTimeout(() => {
      setIsGeneratingVideo(false);
      setVideoGenerated(true);
    }, 3000);
  };

  const visualThemes = [
    { name: "Sunset", colors: "from-orange-500 to-pink-500" },
    { name: "Ocean", colors: "from-blue-500 to-cyan-400" },
    { name: "Forest", colors: "from-green-600 to-emerald-400" },
    { name: "Neon", colors: "from-purple-500 to-pink-500" },
    { name: "Urban", colors: "from-gray-700 to-gray-900" },
    { name: "Fire", colors: "from-red-600 to-yellow-500" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md">
        <header className="sticky top-0 z-10 backdrop-blur-xl bg-background/80 border-b border-white/5 p-4">
          <h1 className="text-2xl font-bold">Upload Track</h1>
          <p className="text-sm text-muted-foreground">Share your music with the world</p>
        </header>

        <main className="p-4 space-y-6">
          <Card className="border-white/5">
            <CardHeader className="gap-1 space-y-0 pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-neon-blue" />
                Learn: Upload Tips
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>• <strong>AI analyzes</strong> your track automatically for genre, mood & BPM</p>
              <p>• <strong>Generate videos</strong> to boost engagement by 3x</p>
              <p>• <strong>Enable monetization</strong> to earn from day one</p>
              <p>• <strong>Submit to Radio</strong> for airplay opportunities</p>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button
              variant={uploadMode === "manual" ? "default" : "outline"}
              className="flex-1"
              onClick={() => setUploadMode("manual")}
              data-testid="button-manual-upload"
            >
              <UploadIcon className="w-4 h-4 mr-2" />
              Manual Upload
            </Button>
            <Button
              variant={uploadMode === "ai" ? "default" : "outline"}
              className="flex-1"
              onClick={() => setUploadMode("ai")}
              data-testid="button-ai-upload"
            >
              <Wand2 className="w-4 h-4 mr-2" />
              AI Generate
            </Button>
          </div>

          {uploadMode === "manual" ? (
            <>
              <UploadZone onFileSelect={simulateAIAnalysis} />

              {isAnalyzing && (
                <div className="flex items-center justify-center gap-3 p-4 rounded-lg bg-neon-blue/10 border border-neon-blue/20">
                  <Sparkles className="w-5 h-5 text-neon-blue animate-pulse" />
                  <span className="text-sm text-neon-blue font-medium">AI analyzing your track...</span>
                </div>
              )}

              {aiAnalysis && (
                <Card className="border-neon-purple/20 bg-neon-purple/5">
                  <CardHeader className="gap-1 space-y-0 pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-neon-purple" />
                      AI Detection Results
                    </CardTitle>
                    <CardDescription>Review and edit if needed</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-xs text-muted-foreground">Genre</Label>
                        <p className="font-medium">{aiAnalysis.genre}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Sub-genre</Label>
                        <p className="font-medium">{aiAnalysis.subGenre}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Mood</Label>
                        <p className="font-medium">{aiAnalysis.mood}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">BPM</Label>
                        <p className="font-medium">{aiAnalysis.bpm}</p>
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground mb-2 block">Suggested Tags</Label>
                      <div className="flex flex-wrap gap-2">
                        {aiAnalysis.suggestedTags.map((tag) => (
                          <Badge 
                            key={tag}
                            className="bg-neon-purple/20 border-neon-purple/40 text-neon-purple"
                          >
                            {tag}
                            <button className="ml-1.5 hover:text-white">
                              <X className="w-3 h-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          ) : (
            <Card className="border-neon-blue/20">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Wand2 className="w-4 h-4 text-neon-blue" />
                  AI Music Generation
                </CardTitle>
                <CardDescription>Describe the track you want to create</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="ai-prompt">Track Description</Label>
                  <Textarea
                    id="ai-prompt"
                    placeholder="e.g., 'Uplifting Afrobeat track with energetic drums and vibrant horns, perfect for dancing'"
                    className="bg-card border-white/10 min-h-[100px]"
                    data-testid="input-ai-prompt"
                  />
                </div>
                <Button 
                  className="w-full bg-neon-blue text-black"
                  data-testid="button-generate-track"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Track with AI
                </Button>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            <Label htmlFor="title">Track Title</Label>
            <Input
              id="title"
              placeholder="Enter track title"
              className="bg-card border-white/10"
              data-testid="input-title"
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="collaborators">Tag Collaborators</Label>
            <Input
              id="collaborators"
              placeholder="Featured artists, producers..."
              className="bg-card border-white/10"
              data-testid="input-collaborators"
            />
          </div>

          <Separator className="bg-white/5" />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Cover Art</Label>
              <Button variant="outline" size="sm" data-testid="button-ai-generate-art">
                <Wand2 className="w-3 h-3 mr-1.5" />
                AI Generate
              </Button>
            </div>
            <div className="aspect-square rounded-lg bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-2 hover-elevate cursor-pointer">
              <ImageIcon className="w-8 h-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Upload or generate artwork</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Music Video</Label>
              <Badge variant="outline" className="border-neon-blue/30 text-neon-blue">
                <Sparkles className="w-3 h-3 mr-1" />
                AI-Powered
              </Badge>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {visualThemes.map((theme) => (
                  <button
                    key={theme.name}
                    onClick={() => setSelectedTheme(theme.name)}
                    className={`aspect-square rounded-lg bg-gradient-to-br ${theme.colors} hover-elevate active-elevate-2 relative overflow-hidden ${
                      selectedTheme === theme.name ? 'ring-2 ring-neon-blue' : ''
                    }`}
                    data-testid={`button-theme-${theme.name.toLowerCase()}`}
                  >
                    <span className="absolute inset-0 flex items-end justify-center pb-1.5 text-xs font-medium text-white drop-shadow-lg">
                      {theme.name}
                    </span>
                  </button>
                ))}
              </div>
              {selectedTheme && !videoGenerated && (
                <Button
                  onClick={generateMusicVideo}
                  disabled={isGeneratingVideo}
                  className="w-full bg-neon-purple text-white"
                  data-testid="button-generate-video"
                >
                  {isGeneratingVideo ? (
                    <>
                      <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
                      Generating Video...
                    </>
                  ) : (
                    <>
                      <Video className="w-4 h-4 mr-2" />
                      Generate Music Video
                    </>
                  )}
                </Button>
              )}
              {videoGenerated && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-neon-purple/10 border border-neon-purple/20">
                  <CheckCircle2 className="w-5 h-5 text-neon-purple" />
                  <span className="text-sm text-neon-purple font-medium">Video generated successfully!</span>
                </div>
              )}
            </div>
          </div>

          <Separator className="bg-white/5" />

          <Accordion type="single" collapsible className="border border-white/5 rounded-lg">
            <AccordionItem value="monetization" className="border-0">
              <AccordionTrigger className="px-4 hover:no-underline" data-testid="accordion-monetization">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-neon-green" />
                  <span>Monetization Options</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="tip-jar">Enable Tip Jar</Label>
                    <p className="text-xs text-muted-foreground">Let fans support you directly</p>
                  </div>
                  <Switch
                    id="tip-jar"
                    checked={enableTipJar}
                    onCheckedChange={setEnableTipJar}
                    data-testid="switch-tip-jar"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="unlock-fee">Lock Track (Paid Unlock)</Label>
                      <p className="text-xs text-muted-foreground">Fans pay to unlock full track</p>
                    </div>
                    <Switch
                      id="unlock-fee"
                      checked={isLocked}
                      onCheckedChange={setIsLocked}
                      data-testid="switch-unlock"
                    />
                  </div>
                  {isLocked && (
                    <div className="pl-4 space-y-2">
                      <Label htmlFor="unlock-price" className="text-sm">Unlock Price ($)</Label>
                      <Input
                        id="unlock-price"
                        type="number"
                        step="0.01"
                        value={unlockPrice}
                        onChange={(e) => setUnlockPrice(e.target.value)}
                        className="bg-card border-white/10"
                        data-testid="input-unlock-price"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="crowdfunding">Enable Crowdfunding</Label>
                      <p className="text-xs text-muted-foreground">Fund your next project</p>
                    </div>
                    <Switch
                      id="crowdfunding"
                      checked={enableCrowdfunding}
                      onCheckedChange={setEnableCrowdfunding}
                      data-testid="switch-crowdfunding"
                    />
                  </div>
                  {enableCrowdfunding && (
                    <div className="pl-4 space-y-2">
                      <Label htmlFor="crowdfund-goal" className="text-sm">Funding Goal ($)</Label>
                      <Input
                        id="crowdfund-goal"
                        type="number"
                        value={crowdfundingGoal}
                        onChange={(e) => setCrowdfundingGoal(e.target.value)}
                        placeholder="e.g., 5000"
                        className="bg-card border-white/10"
                        data-testid="input-crowdfund-goal"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="exclusive-access">Exclusive Access</Label>
                      <p className="text-xs text-muted-foreground">One-time purchase for special content</p>
                    </div>
                    <Switch
                      id="exclusive-access"
                      checked={enableExclusiveAccess}
                      onCheckedChange={setEnableExclusiveAccess}
                      data-testid="switch-exclusive-access"
                    />
                  </div>
                  {enableExclusiveAccess && (
                    <div className="pl-4 space-y-2">
                      <Label htmlFor="exclusive-price" className="text-sm">Access Price ($)</Label>
                      <Input
                        id="exclusive-price"
                        type="number"
                        step="0.01"
                        value={exclusivePrice}
                        onChange={(e) => setExclusivePrice(e.target.value)}
                        className="bg-card border-white/10"
                        data-testid="input-exclusive-price"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="fan-club">Fan Club Access</Label>
                      <p className="text-xs text-muted-foreground">Monthly subscription for subscribers</p>
                    </div>
                    <Switch
                      id="fan-club"
                      checked={enableFanClub}
                      onCheckedChange={setEnableFanClub}
                      data-testid="switch-fan-club"
                    />
                  </div>
                  {enableFanClub && (
                    <div className="pl-4 space-y-2">
                      <Label htmlFor="fan-club-tier" className="text-sm">Monthly Price</Label>
                      <Select value={fanClubTier} onValueChange={setFanClubTier}>
                        <SelectTrigger id="fan-club-tier" className="bg-card border-white/10" data-testid="select-fan-club-tier">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1.99">$1.99/month</SelectItem>
                          <SelectItem value="4.99">$4.99/month</SelectItem>
                          <SelectItem value="9.99">$9.99/month</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>

                <div className="p-3 rounded-lg bg-neon-green/10 border border-neon-green/20">
                  <p className="text-xs text-neon-green flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span><strong>24-hour payouts</strong> – Earnings processed within 24 hours</span>
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Accordion type="single" collapsible className="border border-white/5 rounded-lg">
            <AccordionItem value="submit" className="border-0">
              <AccordionTrigger className="px-4 hover:no-underline" data-testid="accordion-submit">
                <div className="flex items-center gap-2">
                  <Radio className="w-4 h-4 text-neon-pink" />
                  <span>Submit for Promotion</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="submit-radio" className="flex items-center gap-2">
                      <Radio className="w-4 h-4" />
                      Afromusic Radio
                    </Label>
                    <p className="text-xs text-muted-foreground">Get airplay on our radio station</p>
                  </div>
                  <Switch
                    id="submit-radio"
                    checked={submitToRadio}
                    onCheckedChange={setSubmitToRadio}
                    data-testid="switch-radio"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="submit-charts" className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" />
                      Charts
                    </Label>
                    <p className="text-xs text-muted-foreground">Compete for top chart positions</p>
                  </div>
                  <Switch
                    id="submit-charts"
                    checked={submitToCharts}
                    onCheckedChange={setSubmitToCharts}
                    data-testid="switch-charts"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="submit-playlists" className="flex items-center gap-2">
                      <ListMusic className="w-4 h-4" />
                      Curated Playlists
                    </Label>
                    <p className="text-xs text-muted-foreground">Feature in editorial playlists</p>
                  </div>
                  <Switch
                    id="submit-playlists"
                    checked={submitToPlaylists}
                    onCheckedChange={setSubmitToPlaylists}
                    data-testid="switch-playlists"
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Accordion type="single" collapsible className="border border-white/5 rounded-lg">
            <AccordionItem value="ip" className="border-0">
              <AccordionTrigger className="px-4 hover:no-underline" data-testid="accordion-ip">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-neon-purple" />
                  <span>IP & Rights Protection</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 space-y-4">
                <Card className="border-white/5">
                  <CardHeader className="gap-1 space-y-0 pb-3">
                    <CardTitle className="text-sm">Originality Check</CardTitle>
                    <CardDescription className="text-xs">
                      Verify your track is original and doesn't infringe on existing works
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {!ipCheckPassed ? (
                      <Button
                        onClick={simulateIPCheck}
                        variant="outline"
                        className="w-full"
                        data-testid="button-ip-check"
                      >
                        <Shield className="w-4 h-4 mr-2" />
                        Run Originality Check
                      </Button>
                    ) : (
                      <div className="flex items-center gap-2 p-3 rounded-lg bg-neon-green/10 border border-neon-green/20">
                        <CheckCircle2 className="w-5 h-5 text-neon-green" />
                        <span className="text-sm text-neon-green font-medium">Originality verified</span>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="register-track">Register Track</Label>
                    <p className="text-xs text-muted-foreground">Official registration for copyright protection</p>
                  </div>
                  <Switch
                    id="register-track"
                    checked={registerTrack}
                    onCheckedChange={setRegisterTrack}
                    data-testid="switch-register"
                  />
                </div>

                <Card className="border-neon-blue/20 bg-neon-blue/5">
                  <CardHeader className="gap-1 space-y-0 pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-neon-blue" />
                      Learn: Protecting Your Music
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1 text-xs text-muted-foreground">
                    <p>• Copyright protects your original work automatically</p>
                    <p>• Registration provides legal proof of ownership</p>
                    <p>• Always credit collaborators and clear samples</p>
                    <p>• You retain all rights when using Afromusic</p>
                  </CardContent>
                </Card>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Card className="border-white/5">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="rights-confirmation"
                  checked={rightsConfirmed}
                  onChange={(e) => setRightsConfirmed(e.target.checked)}
                  className="mt-1"
                  data-testid="checkbox-rights-confirmation"
                />
                <Label htmlFor="rights-confirmation" className="text-sm cursor-pointer">
                  I confirm that I own all rights to this content and that it does not infringe on any existing works. I understand that I retain full ownership of my music when publishing on Afromusic.
                </Label>
              </div>
            </CardContent>
          </Card>

          <Button
            className="w-full bg-neon-blue text-black font-semibold shadow-[0_0_20px_rgba(0,200,255,0.4)]"
            size="lg"
            disabled={!rightsConfirmed}
            data-testid="button-publish"
          >
            <Music className="w-4 h-4 mr-2" />
            Publish Track
          </Button>
        </main>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import UploadZone from "@/components/UploadZone";
import { Sparkles, X } from "lucide-react";

export default function Upload() {
  const [aiTags, setAiTags] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const simulateAIAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setAiTags(["Afrobeat", "Uplifting", "120 BPM", "Dance"]);
      setIsAnalyzing(false);
      console.log('AI analysis complete');
    }, 2000);
  };

  const visualThemes = [
    { name: "Sunset", colors: "from-orange-500 to-pink-500" },
    { name: "Ocean", colors: "from-blue-500 to-cyan-400" },
    { name: "Forest", colors: "from-green-600 to-emerald-400" },
    { name: "Neon", colors: "from-purple-500 to-pink-500" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md">
        <header className="sticky top-0 z-10 backdrop-blur-xl bg-background/80 border-b border-white/5 p-4">
          <h1 className="text-2xl font-bold">Upload Track</h1>
          <p className="text-sm text-muted-foreground">Share your music with the world</p>
        </header>

        <main className="p-4 space-y-6">
          <UploadZone onFileSelect={simulateAIAnalysis} />

          {isAnalyzing && (
            <div className="flex items-center justify-center gap-3 p-4 rounded-lg bg-neon-blue/10 border border-neon-blue/20">
              <Sparkles className="w-5 h-5 text-neon-blue animate-pulse" />
              <span className="text-sm text-neon-blue font-medium">AI analyzing your track...</span>
            </div>
          )}

          {aiTags.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-neon-purple" />
                <Label className="text-sm">AI-Generated Tags</Label>
              </div>
              <div className="flex flex-wrap gap-2">
                {aiTags.map((tag) => (
                  <Badge 
                    key={tag}
                    className="bg-neon-purple/20 border-neon-purple/40 text-neon-purple"
                  >
                    {tag}
                    <button
                      onClick={() => setAiTags(aiTags.filter((t) => t !== tag))}
                      className="ml-1.5 hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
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
            <Label>Visual Theme</Label>
            <div className="grid grid-cols-4 gap-3">
              {visualThemes.map((theme) => (
                <button
                  key={theme.name}
                  className={`aspect-square rounded-lg bg-gradient-to-br ${theme.colors} hover-elevate active-elevate-2 relative overflow-hidden`}
                  data-testid={`button-theme-${theme.name.toLowerCase()}`}
                >
                  <span className="absolute inset-0 flex items-end justify-center pb-2 text-xs font-medium text-white drop-shadow-lg">
                    {theme.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <Button
            className="w-full bg-neon-blue hover:bg-neon-blue text-black font-semibold shadow-[0_0_20px_rgba(0,200,255,0.4)]"
            size="lg"
            data-testid="button-publish"
          >
            Publish Track
          </Button>
        </main>
      </div>
    </div>
  );
}

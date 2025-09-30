import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Music, Users, Headphones, Check } from "lucide-react";
import { useLocation } from "wouter";

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  const roles = [
    { id: "artist", icon: Music, label: "Artist", desc: "Share your music" },
    { id: "fan", icon: Headphones, label: "Fan", desc: "Discover new sounds" },
    { id: "producer", icon: Users, label: "Producer", desc: "Create & collaborate" },
  ];

  const tiers = [
    { id: "free", name: "Free", price: "$0", features: ["5 uploads/month", "Basic analytics", "Community access"] },
    { id: "pro", name: "Pro", price: "$9.99", features: ["Unlimited uploads", "Advanced analytics", "Priority support", "Collaboration tools"] },
    { id: "label", name: "Label", price: "$29.99", features: ["Everything in Pro", "Team management", "White-label options", "Revenue sharing"] },
  ];

  const handleComplete = () => {
    console.log('Onboarding complete:', { role: selectedRole, tier: selectedTier });
    setLocation('/');
  };

  if (step === 1) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
              Welcome to Afromusic
            </h1>
            <p className="text-muted-foreground">Choose your role to get started</p>
          </div>

          <div className="space-y-3">
            {roles.map((role) => {
              const Icon = role.icon;
              const isSelected = selectedRole === role.id;
              
              return (
                <Card
                  key={role.id}
                  className={`p-4 cursor-pointer transition-all border-2 ${
                    isSelected
                      ? "border-neon-blue bg-neon-blue/5 shadow-[0_0_20px_rgba(0,200,255,0.2)]"
                      : "border-white/10 hover-elevate"
                  }`}
                  onClick={() => setSelectedRole(role.id)}
                  data-testid={`card-role-${role.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${
                      isSelected ? "bg-neon-blue/20" : "bg-card"
                    }`}>
                      <Icon className={`w-6 h-6 ${
                        isSelected ? "text-neon-blue" : "text-muted-foreground"
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{role.label}</h3>
                      <p className="text-sm text-muted-foreground">{role.desc}</p>
                    </div>
                    {isSelected && (
                      <Check className="w-5 h-5 text-neon-blue" />
                    )}
                  </div>
                </Card>
              );
            })}
          </div>

          <Button
            className="w-full bg-neon-blue hover:bg-neon-blue text-black font-semibold"
            size="lg"
            disabled={!selectedRole}
            onClick={() => setStep(2)}
            data-testid="button-continue"
          >
            Continue
          </Button>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold">Create Your Account</h1>
            <p className="text-muted-foreground">Set up your profile</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                className="bg-card border-white/10"
                data-testid="input-email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="Your artist name"
                className="bg-card border-white/10"
                data-testid="input-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Create a password"
                className="bg-card border-white/10"
                data-testid="input-password"
              />
            </div>
          </div>

          <Button
            className="w-full bg-neon-blue hover:bg-neon-blue text-black font-semibold"
            size="lg"
            onClick={() => setStep(3)}
            data-testid="button-create-account"
          >
            Create Account
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Choose Your Plan</h1>
          <p className="text-muted-foreground">Select a subscription tier</p>
        </div>

        <div className="space-y-4">
          {tiers.map((tier) => {
            const isSelected = selectedTier === tier.id;
            
            return (
              <Card
                key={tier.id}
                className={`p-6 cursor-pointer transition-all border-2 ${
                  isSelected
                    ? "border-neon-pink bg-neon-pink/5 shadow-[0_0_20px_rgba(255,80,180,0.2)]"
                    : "border-white/10 hover-elevate"
                }`}
                onClick={() => setSelectedTier(tier.id)}
                data-testid={`card-tier-${tier.id}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold">{tier.name}</h3>
                      <p className="text-2xl font-bold text-neon-blue mt-1">
                        {tier.price}
                        <span className="text-sm text-muted-foreground font-normal">/month</span>
                      </p>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-neon-pink flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <ul className="space-y-2">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-neon-green" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>

        <Button
          className="w-full bg-neon-pink hover:bg-neon-pink text-white font-semibold shadow-[0_0_20px_rgba(255,80,180,0.4)]"
          size="lg"
          disabled={!selectedTier}
          onClick={handleComplete}
          data-testid="button-get-started"
        >
          Get Started
        </Button>
      </div>
    </div>
  );
}

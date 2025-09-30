import { Home, Compass, Upload, TrendingUp, User } from "lucide-react";
import { useLocation } from "wouter";

export default function BottomNav() {
  const [location, setLocation] = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Compass, label: "Discover", path: "/discover" },
    { icon: Upload, label: "Upload", path: "/upload" },
    { icon: TrendingUp, label: "Charts", path: "/charts" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-md">
        <div className="backdrop-blur-xl bg-black/40 border-t border-white/10">
          <div className="flex items-center justify-around px-4 py-3">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = location === item.path;
              const isUpload = item.label === "Upload";

              if (isUpload) {
                return (
                  <button
                    key={item.label}
                    onClick={() => setLocation(item.path)}
                    className="flex flex-col items-center gap-1 relative -mt-6"
                    data-testid={`nav-${item.label.toLowerCase()}`}
                  >
                    <div className="bg-neon-blue rounded-full p-4 shadow-[0_0_20px_rgba(0,200,255,0.5)]">
                      <Icon className="w-6 h-6 text-black" />
                    </div>
                  </button>
                );
              }

              return (
                <button
                  key={item.label}
                  onClick={() => setLocation(item.path)}
                  className="flex flex-col items-center gap-1 min-w-[60px]"
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  <Icon
                    className={`w-6 h-6 transition-colors ${
                      isActive
                        ? "text-neon-blue drop-shadow-[0_0_8px_currentColor]"
                        : "text-muted-foreground"
                    }`}
                  />
                  {isActive && (
                    <div className="w-1 h-1 rounded-full bg-neon-blue shadow-[0_0_6px_currentColor]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect, useState } from "react";
import BottomNav from "@/components/BottomNav";
import Home from "@/pages/Home";
import Discover from "@/pages/Discover";
import Upload from "@/pages/Upload";
import Charts from "@/pages/Charts";
import Profile from "@/pages/Profile";
import Onboarding from "@/pages/Onboarding";
import Collaborate from "@/pages/Collaborate";
import Player from "@/pages/Player";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <>
      <Switch>
        <Route path="/onboarding" component={Onboarding} />
        <Route path="/player/:id" component={Player} />
        <Route path="/" component={Home} />
        <Route path="/discover" component={Discover} />
        <Route path="/upload" component={Upload} />
        <Route path="/charts" component={Charts} />
        <Route path="/profile" component={Profile} />
        <Route path="/collaborate" component={Collaborate} />
        <Route component={NotFound} />
      </Switch>
      
      <Switch>
        <Route path="/onboarding">
          {() => null}
        </Route>
        <Route path="/player/:id">
          {() => null}
        </Route>
        <Route path="*">
          {() => <BottomNav />}
        </Route>
      </Switch>
    </>
  );
}

function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

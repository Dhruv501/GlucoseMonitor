import { useState } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import welcomeImage from "@assets/generated_images/maternal_care_welcome_illustration_40085454.png";
import { localStorage } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";

export default function Welcome() {
  const [, setLocation] = useLocation();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const profile = localStorage.getUserProfile();
    
    if (profile && profile.email === email && profile.password === password) {
      localStorage.setLoggedIn(true);
      setLocation("/dashboard");
      toast({ title: "Welcome back!", description: `Good to see you, ${profile.firstName}!` });
    } else {
      toast({ title: "Login failed", description: "Invalid email or password", variant: "destructive" });
    }
  };

  const handleGoToRegister = () => {
    setLocation("/register");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-purple/10 via-brand-blue/10 to-brand-pink/10 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 rounded-2xl shadow-lg">
        <div className="flex flex-col items-center mb-8">
          <img src={welcomeImage} alt="Welcome" className="w-48 h-auto mb-6" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Welcome to GlucoseMama</h2>
          <p className="text-sm text-text-muted text-center">
            Track, monitor, and manage your gestational diabetes journey
          </p>
        </div>

        {isLogin ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                required
                data-testid="input-email"
                className="h-12 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                data-testid="input-password"
                className="h-12 rounded-xl"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 rounded-xl font-semibold mt-6"
              data-testid="button-login"
            >
              Login
            </Button>

            <div className="text-center mt-4">
              <button
                type="button"
                onClick={handleGoToRegister}
                className="text-sm text-brand-purple hover:underline"
                data-testid="link-register"
              >
                New user? Create an account
              </button>
            </div>
          </form>
        ) : null}
      </Card>
    </div>
  );
}

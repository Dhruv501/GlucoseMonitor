import { useState } from "react";
import { User, Target, LogOut, ChevronRight, History as HistoryIcon, StickyNote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import TopBanner from "@/components/TopBanner";
import BottomNav from "@/components/BottomNav";
import { localStorage, GlucoseTargets } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

export default function Menu() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const profile = localStorage.getUserProfile();
  const [targets, setTargets] = useState<GlucoseTargets>(localStorage.getGlucoseTargets());
  const [isTargetsOpen, setIsTargetsOpen] = useState(false);

  const handleSaveTargets = () => {
    localStorage.setGlucoseTargets(targets);
    toast({ title: "Saved!", description: "Glucose targets updated successfully" });
    setIsTargetsOpen(false);
  };

  const handleLogout = () => {
    localStorage.logout();
    toast({ title: "Logged out", description: "See you next time!" });
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-background pb-24 pt-44">
      <TopBanner />

      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-2xl font-bold mb-6">Settings & Menu</h1>

        {profile && (
          <Card className="p-6 rounded-2xl mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-brand-purple flex items-center justify-center text-white text-2xl font-bold">
                {profile.firstName?.[0]}{profile.lastName?.[0]}
              </div>
              <div className="flex-1">
                <h2 className="font-semibold text-lg">
                  {profile.firstName} {profile.lastName}
                </h2>
                <p className="text-sm text-text-muted">{profile.email}</p>
                <p className="text-xs text-text-muted mt-1">
                  Due: {profile.dueDate ? new Date(profile.dueDate).toLocaleDateString() : "Not set"}
                </p>
              </div>
            </div>
          </Card>
        )}

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-text-muted mb-3 px-2">TRACKING</h3>
            <Card className="rounded-2xl divide-y divide-border">
              <button 
                className="w-full p-4 flex items-center justify-between hover-elevate" 
                onClick={() => setLocation("/history")}
                data-testid="button-history"
              >
                <div className="flex items-center gap-3">
                  <HistoryIcon className="w-5 h-5 text-brand-purple" />
                  <span className="font-medium">View History</span>
                </div>
                <ChevronRight className="w-5 h-5 text-text-muted" />
              </button>

              <button 
                className="w-full p-4 flex items-center justify-between hover-elevate" 
                onClick={() => setLocation("/notes")}
                data-testid="button-notes"
              >
                <div className="flex items-center gap-3">
                  <StickyNote className="w-5 h-5 text-brand-purple" />
                  <span className="font-medium">Daily Notes</span>
                </div>
                <ChevronRight className="w-5 h-5 text-text-muted" />
              </button>
            </Card>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-text-muted mb-3 px-2">ACCOUNT</h3>
            <Card className="rounded-2xl divide-y divide-border">
              <button className="w-full p-4 flex items-center justify-between hover-elevate" data-testid="button-profile">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-brand-purple" />
                  <span className="font-medium">Profile Information</span>
                </div>
                <ChevronRight className="w-5 h-5 text-text-muted" />
              </button>

              <Dialog open={isTargetsOpen} onOpenChange={setIsTargetsOpen}>
                <DialogTrigger asChild>
                  <button className="w-full p-4 flex items-center justify-between hover-elevate" data-testid="button-targets">
                    <div className="flex items-center gap-3">
                      <Target className="w-5 h-5 text-brand-purple" />
                      <span className="font-medium">Glucose Target Ranges</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-text-muted" />
                  </button>
                </DialogTrigger>
                <DialogContent className="rounded-2xl">
                  <DialogHeader>
                    <DialogTitle>Glucose Target Ranges</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div>
                      <Label className="text-sm font-semibold mb-3 block">Fasting BGC (mmol/L)</Label>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label htmlFor="fasting-min" className="text-xs text-text-muted">Min</Label>
                          <Input
                            id="fasting-min"
                            type="number"
                            step="0.1"
                            value={targets.fasting.min}
                            onChange={(e) => setTargets({
                              ...targets,
                              fasting: { ...targets.fasting, min: parseFloat(e.target.value) }
                            })}
                            className="h-10 rounded-xl"
                            data-testid="input-fasting-min"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="fasting-max" className="text-xs text-text-muted">Max</Label>
                          <Input
                            id="fasting-max"
                            type="number"
                            step="0.1"
                            value={targets.fasting.max}
                            onChange={(e) => setTargets({
                              ...targets,
                              fasting: { ...targets.fasting, max: parseFloat(e.target.value) }
                            })}
                            className="h-10 rounded-xl"
                            data-testid="input-fasting-max"
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <Label className="text-sm font-semibold mb-3 block">1 Hour Post-Meal BGC (mmol/L)</Label>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label htmlFor="one-hour-min" className="text-xs text-text-muted">Min</Label>
                          <Input
                            id="one-hour-min"
                            type="number"
                            step="0.1"
                            value={targets.oneHourPostMeal.min}
                            onChange={(e) => setTargets({
                              ...targets,
                              oneHourPostMeal: { ...targets.oneHourPostMeal, min: parseFloat(e.target.value) }
                            })}
                            className="h-10 rounded-xl"
                            data-testid="input-onehour-min"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="one-hour-max" className="text-xs text-text-muted">Max</Label>
                          <Input
                            id="one-hour-max"
                            type="number"
                            step="0.1"
                            value={targets.oneHourPostMeal.max}
                            onChange={(e) => setTargets({
                              ...targets,
                              oneHourPostMeal: { ...targets.oneHourPostMeal, max: parseFloat(e.target.value) }
                            })}
                            className="h-10 rounded-xl"
                            data-testid="input-onehour-max"
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <Label className="text-sm font-semibold mb-3 block">2 Hour Post-Meal BGC (mmol/L)</Label>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label htmlFor="two-hour-min" className="text-xs text-text-muted">Min</Label>
                          <Input
                            id="two-hour-min"
                            type="number"
                            step="0.1"
                            value={targets.twoHourPostMeal.min}
                            onChange={(e) => setTargets({
                              ...targets,
                              twoHourPostMeal: { ...targets.twoHourPostMeal, min: parseFloat(e.target.value) }
                            })}
                            className="h-10 rounded-xl"
                            data-testid="input-twohour-min"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="two-hour-max" className="text-xs text-text-muted">Max</Label>
                          <Input
                            id="two-hour-max"
                            type="number"
                            step="0.1"
                            value={targets.twoHourPostMeal.max}
                            onChange={(e) => setTargets({
                              ...targets,
                              twoHourPostMeal: { ...targets.twoHourPostMeal, max: parseFloat(e.target.value) }
                            })}
                            className="h-10 rounded-xl"
                            data-testid="input-twohour-max"
                          />
                        </div>
                      </div>
                    </div>

                    <Button onClick={handleSaveTargets} className="w-full h-10 rounded-xl" data-testid="button-save-targets">
                      Save Targets
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </Card>
          </div>

          <div className="pt-4">
            <Button
              variant="destructive"
              onClick={handleLogout}
              className="w-full h-12 rounded-xl"
              data-testid="button-logout"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-text-muted">
            GlucoseMama v1.0.0
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

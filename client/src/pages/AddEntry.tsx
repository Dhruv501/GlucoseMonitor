import { useState } from "react";
import { useLocation } from "wouter";
import { ChevronLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { localStorage } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";
import BottomNav from "@/components/BottomNav";

export default function AddEntry() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const params = new URLSearchParams(location.split('?')[1]);
  const initialTab = params.get('type') || 'glucose';
  const [activeTab, setActiveTab] = useState(initialTab);

  const today = new Date().toISOString().split('T')[0];
  const now = new Date().toTimeString().slice(0, 5);

  const [glucoseData, setGlucoseData] = useState({
    date: today,
    time: now,
    value: "",
    tag: "",
    notes: "",
  });

  const [mealData, setMealData] = useState({
    date: today,
    time: now,
    description: "",
    glucoseRange: "Medium" as "High" | "Medium" | "Low",
    specificGlucose: "",
    notes: "",
  });

  const [exerciseData, setExerciseData] = useState({
    date: today,
    time: now,
    description: "",
    duration: "",
    intensity: "Medium" as "High" | "Medium" | "Low",
    notes: "",
  });

  const handleGlucoseSubmit = () => {
    if (!glucoseData.value) {
      toast({ title: "Missing fields", description: "Please enter glucose value", variant: "destructive" });
      return;
    }
    localStorage.addGlucoseEntry({
      date: glucoseData.date,
      time: glucoseData.time,
      value: parseFloat(glucoseData.value),
      tag: glucoseData.tag,
      notes: glucoseData.notes,
    });
    toast({ title: "Success!", description: "Blood glucose entry saved" });
    setLocation("/dashboard");
  };

  const handleMealSubmit = () => {
    if (!mealData.description) {
      toast({ title: "Missing fields", description: "Please enter meal description", variant: "destructive" });
      return;
    }
    localStorage.addMealEntry({
      date: mealData.date,
      time: mealData.time,
      description: mealData.description,
      glucoseRange: mealData.glucoseRange,
      specificGlucose: mealData.specificGlucose ? parseFloat(mealData.specificGlucose) : undefined,
      notes: mealData.notes,
    });
    toast({ title: "Success!", description: "Meal entry saved" });
    setLocation("/dashboard");
  };

  const handleExerciseSubmit = () => {
    if (!exerciseData.description || !exerciseData.duration) {
      toast({ title: "Missing fields", description: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    localStorage.addExerciseEntry({
      date: exerciseData.date,
      time: exerciseData.time,
      description: exerciseData.description,
      duration: exerciseData.duration,
      intensity: exerciseData.intensity,
      notes: exerciseData.notes,
    });
    toast({ title: "Success!", description: "Exercise entry saved" });
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background pb-24 pt-4">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/dashboard")}
            data-testid="button-back"
            className="rounded-xl"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold">Add Entry</h1>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="glucose" data-testid="tab-glucose">Glucose</TabsTrigger>
            <TabsTrigger value="meal" data-testid="tab-meal">Meal</TabsTrigger>
            <TabsTrigger value="exercise" data-testid="tab-exercise">Exercise</TabsTrigger>
          </TabsList>

          <TabsContent value="glucose">
            <Card className="p-6 rounded-2xl">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="glucose-date">Date<span className="text-brand-pink ml-1">*</span></Label>
                    <Input
                      id="glucose-date"
                      type="date"
                      value={glucoseData.date}
                      onChange={(e) => setGlucoseData({ ...glucoseData, date: e.target.value })}
                      className="h-12 rounded-xl"
                      data-testid="input-glucose-date"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="glucose-time">Time<span className="text-brand-pink ml-1">*</span></Label>
                    <Input
                      id="glucose-time"
                      type="time"
                      value={glucoseData.time}
                      onChange={(e) => setGlucoseData({ ...glucoseData, time: e.target.value })}
                      className="h-12 rounded-xl"
                      data-testid="input-glucose-time"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="glucose-value">Blood Glucose (mmol/L)<span className="text-brand-pink ml-1">*</span></Label>
                  <Input
                    id="glucose-value"
                    type="number"
                    step="0.1"
                    value={glucoseData.value}
                    onChange={(e) => setGlucoseData({ ...glucoseData, value: e.target.value })}
                    placeholder="e.g., 5.3"
                    className="h-12 rounded-xl"
                    data-testid="input-glucose-value"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="glucose-tag">Tag (optional)</Label>
                  <Select value={glucoseData.tag} onValueChange={(value) => setGlucoseData({ ...glucoseData, tag: value })}>
                    <SelectTrigger className="h-12 rounded-xl" data-testid="select-glucose-tag">
                      <SelectValue placeholder="Select a tag" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Fasting">Fasting</SelectItem>
                      <SelectItem value="Pre-Meal">Pre-Meal</SelectItem>
                      <SelectItem value="Post-Meal">Post-Meal</SelectItem>
                      <SelectItem value="Pre-Exercise">Pre-Exercise</SelectItem>
                      <SelectItem value="Post-Exercise">Post-Exercise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="glucose-notes">Notes (optional)</Label>
                  <Textarea
                    id="glucose-notes"
                    value={glucoseData.notes}
                    onChange={(e) => setGlucoseData({ ...glucoseData, notes: e.target.value })}
                    placeholder="Any additional notes..."
                    className="rounded-xl resize-none"
                    rows={3}
                    data-testid="input-glucose-notes"
                  />
                </div>

                <Button onClick={handleGlucoseSubmit} className="w-full h-12 rounded-xl font-semibold mt-6" data-testid="button-save-glucose">
                  Save Glucose Entry
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="meal">
            <Card className="p-6 rounded-2xl">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="meal-date">Date<span className="text-brand-pink ml-1">*</span></Label>
                    <Input
                      id="meal-date"
                      type="date"
                      value={mealData.date}
                      onChange={(e) => setMealData({ ...mealData, date: e.target.value })}
                      className="h-12 rounded-xl"
                      data-testid="input-meal-date"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="meal-time">Time<span className="text-brand-pink ml-1">*</span></Label>
                    <Input
                      id="meal-time"
                      type="time"
                      value={mealData.time}
                      onChange={(e) => setMealData({ ...mealData, time: e.target.value })}
                      className="h-12 rounded-xl"
                      data-testid="input-meal-time"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="meal-description">Meal Description<span className="text-brand-pink ml-1">*</span></Label>
                  <Input
                    id="meal-description"
                    value={mealData.description}
                    onChange={(e) => setMealData({ ...mealData, description: e.target.value })}
                    placeholder="e.g., Grilled chicken with vegetables"
                    className="h-12 rounded-xl"
                    data-testid="input-meal-description"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="meal-range">Estimated Glucose Impact<span className="text-brand-pink ml-1">*</span></Label>
                  <Select value={mealData.glucoseRange} onValueChange={(value: any) => setMealData({ ...mealData, glucoseRange: value })}>
                    <SelectTrigger className="h-12 rounded-xl" data-testid="select-meal-range">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="meal-glucose">Specific Glucose (optional)</Label>
                  <Input
                    id="meal-glucose"
                    type="number"
                    step="0.1"
                    value={mealData.specificGlucose}
                    onChange={(e) => setMealData({ ...mealData, specificGlucose: e.target.value })}
                    placeholder="e.g., 6.2"
                    className="h-12 rounded-xl"
                    data-testid="input-meal-glucose"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="meal-notes">Notes (optional)</Label>
                  <Textarea
                    id="meal-notes"
                    value={mealData.notes}
                    onChange={(e) => setMealData({ ...mealData, notes: e.target.value })}
                    placeholder="Any additional notes..."
                    className="rounded-xl resize-none"
                    rows={3}
                    data-testid="input-meal-notes"
                  />
                </div>

                <Button onClick={handleMealSubmit} className="w-full h-12 rounded-xl font-semibold mt-6" data-testid="button-save-meal">
                  Save Meal Entry
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="exercise">
            <Card className="p-6 rounded-2xl">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="exercise-date">Date<span className="text-brand-pink ml-1">*</span></Label>
                    <Input
                      id="exercise-date"
                      type="date"
                      value={exerciseData.date}
                      onChange={(e) => setExerciseData({ ...exerciseData, date: e.target.value })}
                      className="h-12 rounded-xl"
                      data-testid="input-exercise-date"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="exercise-time">Time<span className="text-brand-pink ml-1">*</span></Label>
                    <Input
                      id="exercise-time"
                      type="time"
                      value={exerciseData.time}
                      onChange={(e) => setExerciseData({ ...exerciseData, time: e.target.value })}
                      className="h-12 rounded-xl"
                      data-testid="input-exercise-time"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="exercise-description">Activity Description<span className="text-brand-pink ml-1">*</span></Label>
                  <Input
                    id="exercise-description"
                    value={exerciseData.description}
                    onChange={(e) => setExerciseData({ ...exerciseData, description: e.target.value })}
                    placeholder="e.g., 30-minute walk"
                    className="h-12 rounded-xl"
                    data-testid="input-exercise-description"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="exercise-duration">Duration (minutes)<span className="text-brand-pink ml-1">*</span></Label>
                  <Input
                    id="exercise-duration"
                    type="number"
                    value={exerciseData.duration}
                    onChange={(e) => setExerciseData({ ...exerciseData, duration: e.target.value })}
                    placeholder="e.g., 30"
                    className="h-12 rounded-xl"
                    data-testid="input-exercise-duration"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="exercise-intensity">Intensity Level<span className="text-brand-pink ml-1">*</span></Label>
                  <Select value={exerciseData.intensity} onValueChange={(value: any) => setExerciseData({ ...exerciseData, intensity: value })}>
                    <SelectTrigger className="h-12 rounded-xl" data-testid="select-exercise-intensity">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="exercise-notes">Notes (optional)</Label>
                  <Textarea
                    id="exercise-notes"
                    value={exerciseData.notes}
                    onChange={(e) => setExerciseData({ ...exerciseData, notes: e.target.value })}
                    placeholder="Any additional notes..."
                    className="rounded-xl resize-none"
                    rows={3}
                    data-testid="input-exercise-notes"
                  />
                </div>

                <Button onClick={handleExerciseSubmit} className="w-full h-12 rounded-xl font-semibold mt-6" data-testid="button-save-exercise">
                  Save Exercise Entry
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  );
}

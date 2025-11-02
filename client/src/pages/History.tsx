import { useState } from "react";
import { ChevronLeft, Edit2, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocation } from "wouter";
import { localStorage, GlucoseEntry, MealEntry, ExerciseEntry } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import StatusPill from "@/components/StatusPill";

export default function History() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("glucose");
  const [editingGlucose, setEditingGlucose] = useState<GlucoseEntry | null>(null);
  const [editingMeal, setEditingMeal] = useState<MealEntry | null>(null);
  const [editingExercise, setEditingExercise] = useState<ExerciseEntry | null>(null);

  const glucoseEntries = localStorage.getGlucoseEntries().sort((a, b) => 
    new Date(`${b.date} ${b.time}`).getTime() - new Date(`${a.date} ${a.time}`).getTime()
  );
  const mealEntries = localStorage.getMealEntries().sort((a, b) => 
    new Date(`${b.date} ${b.time}`).getTime() - new Date(`${a.date} ${a.time}`).getTime()
  );
  const exerciseEntries = localStorage.getExerciseEntries().sort((a, b) => 
    new Date(`${b.date} ${b.time}`).getTime() - new Date(`${a.date} ${a.time}`).getTime()
  );

  const handleSaveGlucose = () => {
    if (editingGlucose) {
      localStorage.updateGlucoseEntry(editingGlucose.id, editingGlucose);
      toast({ title: "Updated!", description: "Glucose entry updated successfully" });
      setEditingGlucose(null);
    }
  };

  const handleDeleteGlucose = (id: string) => {
    localStorage.deleteGlucoseEntry(id);
    toast({ title: "Deleted", description: "Entry removed" });
  };

  const handleSaveMeal = () => {
    if (editingMeal) {
      localStorage.updateMealEntry(editingMeal.id, editingMeal);
      toast({ title: "Updated!", description: "Meal entry updated successfully" });
      setEditingMeal(null);
    }
  };

  const handleDeleteMeal = (id: string) => {
    localStorage.deleteMealEntry(id);
    toast({ title: "Deleted", description: "Entry removed" });
  };

  const handleSaveExercise = () => {
    if (editingExercise) {
      localStorage.updateExerciseEntry(editingExercise.id, editingExercise);
      toast({ title: "Updated!", description: "Exercise entry updated successfully" });
      setEditingExercise(null);
    }
  };

  const handleDeleteExercise = (id: string) => {
    localStorage.deleteExerciseEntry(id);
    toast({ title: "Deleted", description: "Entry removed" });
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
          <h1 className="text-2xl font-bold">History</h1>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="glucose" data-testid="tab-glucose">Glucose</TabsTrigger>
            <TabsTrigger value="meal" data-testid="tab-meal">Meals</TabsTrigger>
            <TabsTrigger value="exercise" data-testid="tab-exercise">Exercise</TabsTrigger>
          </TabsList>

          <TabsContent value="glucose" className="space-y-3">
            {glucoseEntries.length === 0 ? (
              <Card className="p-6 rounded-2xl text-center">
                <p className="text-text-muted">No glucose entries yet</p>
              </Card>
            ) : (
              glucoseEntries.map((entry) => (
                <Card key={entry.id} className="p-4 rounded-2xl border-l-4" style={{ borderLeftColor: entry.value > 5.5 ? '#E67E22' : entry.value < 3.9 ? '#1976D2' : '#339844' }}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <StatusPill value={entry.value} />
                        {entry.tag && (
                          <span className="text-xs px-2 py-1 bg-accent rounded-full">{entry.tag}</span>
                        )}
                      </div>
                      <p className="text-xs text-text-muted">
                        {format(new Date(`${entry.date} ${entry.time}`), 'EEEE, MMM d, yyyy · h:mm a')}
                      </p>
                      {entry.notes && (
                        <p className="text-sm mt-2 text-text-muted">{entry.notes}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setEditingGlucose(entry)}
                        data-testid={`button-edit-${entry.id}`}
                        className="rounded-xl h-9 w-9"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteGlucose(entry.id)}
                        data-testid={`button-delete-${entry.id}`}
                        className="rounded-xl h-9 w-9 text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="meal" className="space-y-3">
            {mealEntries.length === 0 ? (
              <Card className="p-6 rounded-2xl text-center">
                <p className="text-text-muted">No meal entries yet</p>
              </Card>
            ) : (
              mealEntries.map((entry) => (
                <Card key={entry.id} className="p-4 rounded-2xl border-l-4 border-l-brand-blue">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{entry.description}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs px-2 py-1 bg-accent rounded-full">
                          {entry.glucoseRange} Impact
                        </span>
                        {entry.specificGlucose && (
                          <span className="text-xs text-text-muted">
                            {entry.specificGlucose} mmol/L
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-text-muted">
                        {format(new Date(`${entry.date} ${entry.time}`), 'EEEE, MMM d, yyyy · h:mm a')}
                      </p>
                      {entry.notes && (
                        <p className="text-sm mt-2 text-text-muted">{entry.notes}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setEditingMeal(entry)}
                        data-testid={`button-edit-meal-${entry.id}`}
                        className="rounded-xl h-9 w-9"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteMeal(entry.id)}
                        data-testid={`button-delete-meal-${entry.id}`}
                        className="rounded-xl h-9 w-9 text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="exercise" className="space-y-3">
            {exerciseEntries.length === 0 ? (
              <Card className="p-6 rounded-2xl text-center">
                <p className="text-text-muted">No exercise entries yet</p>
              </Card>
            ) : (
              exerciseEntries.map((entry) => (
                <Card key={entry.id} className="p-4 rounded-2xl border-l-4 border-l-status-green">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{entry.description}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs px-2 py-1 bg-accent rounded-full">
                          {entry.duration} minutes
                        </span>
                        <span className="text-xs px-2 py-1 bg-accent rounded-full">
                          {entry.intensity} Intensity
                        </span>
                      </div>
                      <p className="text-xs text-text-muted">
                        {format(new Date(`${entry.date} ${entry.time}`), 'EEEE, MMM d, yyyy · h:mm a')}
                      </p>
                      {entry.notes && (
                        <p className="text-sm mt-2 text-text-muted">{entry.notes}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setEditingExercise(entry)}
                        data-testid={`button-edit-exercise-${entry.id}`}
                        className="rounded-xl h-9 w-9"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteExercise(entry.id)}
                        data-testid={`button-delete-exercise-${entry.id}`}
                        className="rounded-xl h-9 w-9 text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Edit Glucose Dialog */}
      <Dialog open={!!editingGlucose} onOpenChange={(open) => !open && setEditingGlucose(null)}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle>Edit Glucose Entry</DialogTitle>
          </DialogHeader>
          {editingGlucose && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={editingGlucose.date}
                    onChange={(e) => setEditingGlucose({ ...editingGlucose, date: e.target.value })}
                    className="h-10 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input
                    type="time"
                    value={editingGlucose.time}
                    onChange={(e) => setEditingGlucose({ ...editingGlucose, time: e.target.value })}
                    className="h-10 rounded-xl"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Blood Glucose (mmol/L)</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={editingGlucose.value}
                  onChange={(e) => setEditingGlucose({ ...editingGlucose, value: parseFloat(e.target.value) })}
                  className="h-10 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label>Tag</Label>
                <Select value={editingGlucose.tag} onValueChange={(value) => setEditingGlucose({ ...editingGlucose, tag: value })}>
                  <SelectTrigger className="h-10 rounded-xl">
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
                <Label>Notes</Label>
                <Textarea
                  value={editingGlucose.notes}
                  onChange={(e) => setEditingGlucose({ ...editingGlucose, notes: e.target.value })}
                  className="rounded-xl resize-none"
                  rows={3}
                />
              </div>
              <Button onClick={handleSaveGlucose} className="w-full h-10 rounded-xl" data-testid="button-save-edit">
                Save Changes
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Meal Dialog */}
      <Dialog open={!!editingMeal} onOpenChange={(open) => !open && setEditingMeal(null)}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle>Edit Meal Entry</DialogTitle>
          </DialogHeader>
          {editingMeal && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={editingMeal.date}
                    onChange={(e) => setEditingMeal({ ...editingMeal, date: e.target.value })}
                    className="h-10 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input
                    type="time"
                    value={editingMeal.time}
                    onChange={(e) => setEditingMeal({ ...editingMeal, time: e.target.value })}
                    className="h-10 rounded-xl"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input
                  value={editingMeal.description}
                  onChange={(e) => setEditingMeal({ ...editingMeal, description: e.target.value })}
                  className="h-10 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label>Glucose Impact</Label>
                <Select value={editingMeal.glucoseRange} onValueChange={(value: any) => setEditingMeal({ ...editingMeal, glucoseRange: value })}>
                  <SelectTrigger className="h-10 rounded-xl">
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
                <Label>Notes</Label>
                <Textarea
                  value={editingMeal.notes}
                  onChange={(e) => setEditingMeal({ ...editingMeal, notes: e.target.value })}
                  className="rounded-xl resize-none"
                  rows={3}
                />
              </div>
              <Button onClick={handleSaveMeal} className="w-full h-10 rounded-xl">
                Save Changes
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Exercise Dialog */}
      <Dialog open={!!editingExercise} onOpenChange={(open) => !open && setEditingExercise(null)}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle>Edit Exercise Entry</DialogTitle>
          </DialogHeader>
          {editingExercise && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={editingExercise.date}
                    onChange={(e) => setEditingExercise({ ...editingExercise, date: e.target.value })}
                    className="h-10 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input
                    type="time"
                    value={editingExercise.time}
                    onChange={(e) => setEditingExercise({ ...editingExercise, time: e.target.value })}
                    className="h-10 rounded-xl"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input
                  value={editingExercise.description}
                  onChange={(e) => setEditingExercise({ ...editingExercise, description: e.target.value })}
                  className="h-10 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label>Duration (minutes)</Label>
                <Input
                  type="number"
                  value={editingExercise.duration}
                  onChange={(e) => setEditingExercise({ ...editingExercise, duration: e.target.value })}
                  className="h-10 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label>Intensity</Label>
                <Select value={editingExercise.intensity} onValueChange={(value: any) => setEditingExercise({ ...editingExercise, intensity: value })}>
                  <SelectTrigger className="h-10 rounded-xl">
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
                <Label>Notes</Label>
                <Textarea
                  value={editingExercise.notes}
                  onChange={(e) => setEditingExercise({ ...editingExercise, notes: e.target.value })}
                  className="rounded-xl resize-none"
                  rows={3}
                />
              </div>
              <Button onClick={handleSaveExercise} className="w-full h-10 rounded-xl">
                Save Changes
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

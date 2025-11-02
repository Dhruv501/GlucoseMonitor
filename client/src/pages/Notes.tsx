import { useState, useEffect } from "react";
import { ChevronLeft, Save } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { localStorage } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

export default function Notes() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState("");

  useEffect(() => {
    const dailyNotes = localStorage.getDailyNotes();
    const existingNote = dailyNotes.find(n => n.date === selectedDate);
    setNote(existingNote?.note || "");
  }, [selectedDate]);

  const handleSave = () => {
    localStorage.addDailyNote({ date: selectedDate, note });
    toast({ title: "Saved!", description: "Your note has been saved" });
  };

  const allNotes = localStorage.getDailyNotes().sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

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
          <h1 className="text-2xl font-bold">Daily Notes</h1>
        </div>

        <Card className="p-6 rounded-2xl mb-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="note-date">Select Date</Label>
              <Input
                id="note-date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="h-12 rounded-xl"
                data-testid="input-note-date"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="note-content">
                Notes for {format(new Date(selectedDate), 'EEEE, MMMM d, yyyy')}
              </Label>
              <Textarea
                id="note-content"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Write your thoughts, observations, or reflections for the day..."
                className="rounded-xl resize-none min-h-[200px]"
                data-testid="input-note-content"
              />
              <p className="text-xs text-text-muted">
                Track how you're feeling, what worked well, challenges you faced, or anything else you'd like to remember.
              </p>
            </div>

            <Button onClick={handleSave} className="w-full h-12 rounded-xl font-semibold" data-testid="button-save-note">
              <Save className="w-5 h-5 mr-2" />
              Save Note
            </Button>
          </div>
        </Card>

        {allNotes.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-4">Previous Notes</h2>
            <div className="space-y-3">
              {allNotes.slice(0, 10).map((noteItem) => (
                <Card
                  key={noteItem.date}
                  className="p-4 rounded-2xl hover-elevate cursor-pointer"
                  onClick={() => setSelectedDate(noteItem.date)}
                  data-testid={`note-card-${noteItem.date}`}
                >
                  <p className="font-semibold text-sm mb-2">
                    {format(new Date(noteItem.date), 'EEEE, MMMM d, yyyy')}
                  </p>
                  <p className="text-sm text-text-muted line-clamp-2">
                    {noteItem.note || "No notes for this day"}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

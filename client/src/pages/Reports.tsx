import { useState } from "react";
import { ChevronLeft, ChevronRight, Copy, Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import TopBanner from "@/components/TopBanner";
import BottomNav from "@/components/BottomNav";
import { localStorage } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";
import { format, startOfWeek, endOfWeek, eachDayOfInterval, addWeeks, subWeeks, addDays, subDays } from "date-fns";

export default function Reports() {
  const [view, setView] = useState<"daily" | "weekly" | "monthly">("daily");
  const [currentDate, setCurrentDate] = useState(new Date());
  const { toast } = useToast();

  const glucoseEntries = localStorage.getGlucoseEntries();
  const mealEntries = localStorage.getMealEntries();
  const exerciseEntries = localStorage.getExerciseEntries();
  const dailyNotes = localStorage.getDailyNotes();

  const timeSlots = ["6:00", "8:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];

  const getDataForDate = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return {
      glucose: glucoseEntries.filter(e => e.date === dateStr),
      meals: mealEntries.filter(e => e.date === dateStr),
      exercise: exerciseEntries.filter(e => e.date === dateStr),
      note: dailyNotes.find(n => n.date === dateStr)?.note || "",
    };
  };

  const getValueForTimeSlot = (entries: any[], time: string) => {
    const hour = parseInt(time.split(':')[0]);
    return entries.find(e => {
      const entryHour = parseInt(e.time.split(':')[0]);
      return Math.abs(entryHour - hour) <= 1;
    });
  };

  const getGlucoseStatusClass = (value: number) => {
    if (value < 3.9) return "bg-status-blue text-white";
    if (value > 5.5) return "bg-status-orange text-white";
    return "bg-status-green text-white";
  };

  const handleCopyReport = () => {
    const reportText = generateReportText();
    navigator.clipboard.writeText(reportText).then(() => {
      toast({ title: "Copied!", description: "Report text copied to clipboard" });
    }).catch(() => {
      toast({ title: "Error", description: "Failed to copy report", variant: "destructive" });
    });
  };

  const generateReportText = () => {
    if (view === "daily") {
      const data = getDataForDate(currentDate);
      const dateStr = format(currentDate, 'EEEE, MMMM d, yyyy');
      let text = `GlucoseMama Report - ${dateStr}\n\n`;
      
      text += "Blood Glucose Readings:\n";
      if (data.glucose.length === 0) {
        text += "  No readings\n";
      } else {
        data.glucose.forEach(entry => {
          text += `  ${entry.time} - ${entry.value.toFixed(1)} mmol/L`;
          if (entry.tag) text += ` (${entry.tag})`;
          text += "\n";
        });
      }
      
      text += "\nMeals:\n";
      if (data.meals.length === 0) {
        text += "  No meals logged\n";
      } else {
        data.meals.forEach(entry => {
          text += `  ${entry.time} - ${entry.description} (${entry.glucoseRange} impact)\n`;
        });
      }
      
      text += "\nExercise:\n";
      if (data.exercise.length === 0) {
        text += "  No exercise logged\n";
      } else {
        data.exercise.forEach(entry => {
          text += `  ${entry.time} - ${entry.description} (${entry.duration} min, ${entry.intensity} intensity)\n`;
        });
      }
      
      if (data.note) {
        text += `\nNotes:\n${data.note}\n`;
      }
      
      return text;
    }
    return "Report generated";
  };

  const handleExportPDF = () => {
    toast({ title: "Export", description: "PDF export functionality coming soon" });
  };

  const handlePrevious = () => {
    if (view === "daily") setCurrentDate(subDays(currentDate, 1));
    else if (view === "weekly") setCurrentDate(subWeeks(currentDate, 1));
  };

  const handleNext = () => {
    if (view === "daily") setCurrentDate(addDays(currentDate, 1));
    else if (view === "weekly") setCurrentDate(addWeeks(currentDate, 1));
  };

  const renderDailyView = () => {
    const data = getDataForDate(currentDate);
    const dateStr = format(currentDate, 'yyyy-MM-dd');

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" size="icon" onClick={handlePrevious} data-testid="button-prev">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <h3 className="font-semibold">{format(currentDate, 'EEEE, MMMM d, yyyy')}</h3>
          <Button variant="ghost" size="icon" onClick={handleNext} data-testid="button-next">
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        <Card className="p-4 rounded-2xl overflow-x-auto">
          <table className="w-full border-collapse min-w-[600px]">
            <thead>
              <tr>
                <th className="border border-border p-2 text-left bg-muted font-semibold text-sm w-24">Time</th>
                {timeSlots.map(time => (
                  <th key={time} className="border border-border p-2 text-center bg-muted font-semibold text-sm w-20">
                    {time}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-border p-2 font-medium text-sm bg-muted">Blood Sugar</td>
                {timeSlots.map(time => {
                  const entry = getValueForTimeSlot(data.glucose, time);
                  return (
                    <td key={time} className="border border-border p-2 text-center">
                      {entry ? (
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getGlucoseStatusClass(entry.value)}`}>
                          {entry.value.toFixed(1)}
                        </span>
                      ) : (
                        <span className="text-text-muted text-xs">-</span>
                      )}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="border border-border p-2 font-medium text-sm bg-muted">Meal</td>
                {timeSlots.map(time => {
                  const entry = getValueForTimeSlot(data.meals, time);
                  return (
                    <td key={time} className="border border-border p-2 text-center">
                      {entry ? (
                        <span className="text-xs truncate block" title={entry.description}>
                          {entry.description.slice(0, 10)}
                        </span>
                      ) : (
                        <span className="text-text-muted text-xs">-</span>
                      )}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="border border-border p-2 font-medium text-sm bg-muted">Exercise</td>
                {timeSlots.map(time => {
                  const entry = getValueForTimeSlot(data.exercise, time);
                  return (
                    <td key={time} className="border border-border p-2 text-center">
                      {entry ? (
                        <span className="text-xs truncate block" title={entry.description}>
                          {entry.duration}m
                        </span>
                      ) : (
                        <span className="text-text-muted text-xs">-</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </Card>

        <Card className="p-4 rounded-2xl">
          <Label htmlFor="daily-note" className="text-sm font-semibold mb-2 block">Daily Notes</Label>
          <Textarea
            id="daily-note"
            value={data.note}
            onChange={(e) => {
              localStorage.addDailyNote({ date: dateStr, note: e.target.value });
            }}
            placeholder="Add notes about your day..."
            className="rounded-xl resize-none text-sm"
            rows={3}
            data-testid="input-daily-note"
          />
        </Card>
      </div>
    );
  };

  const renderWeeklyView = () => {
    const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
    const days = eachDayOfInterval({ start: weekStart, end: weekEnd });

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" size="icon" onClick={handlePrevious} data-testid="button-prev-week">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <h3 className="font-semibold">
            {format(weekStart, 'MMM d')} - {format(weekEnd, 'MMM d, yyyy')}
          </h3>
          <Button variant="ghost" size="icon" onClick={handleNext} data-testid="button-next-week">
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        <div className="space-y-3">
          {days.map(day => {
            const data = getDataForDate(day);
            const avgGlucose = data.glucose.length > 0
              ? (data.glucose.reduce((sum, e) => sum + e.value, 0) / data.glucose.length).toFixed(1)
              : "-";

            return (
              <Card key={day.toISOString()} className="p-4 rounded-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{format(day, 'EEEE, MMM d')}</p>
                    <p className="text-xs text-text-muted mt-1">
                      {data.glucose.length} readings · {data.meals.length} meals · {data.exercise.length} workouts
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-text-muted">Avg. Glucose</p>
                    <p className="text-lg font-bold text-brand-purple">{avgGlucose}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background pb-24 pt-44">
      <TopBanner />

      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Reports</h1>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={handleCopyReport} data-testid="button-copy" className="rounded-xl">
              <Copy className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleExportPDF} data-testid="button-export" className="rounded-xl">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <Tabs value={view} onValueChange={(v: any) => setView(v)} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="daily" data-testid="tab-daily">Daily</TabsTrigger>
            <TabsTrigger value="weekly" data-testid="tab-weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly" data-testid="tab-monthly">Monthly</TabsTrigger>
          </TabsList>

          <TabsContent value="daily">
            {renderDailyView()}
          </TabsContent>

          <TabsContent value="weekly">
            {renderWeeklyView()}
          </TabsContent>

          <TabsContent value="monthly">
            <Card className="p-6 rounded-2xl text-center">
              <p className="text-text-muted">Monthly view coming soon</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  );
}

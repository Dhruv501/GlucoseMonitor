import { Activity, TrendingUp, Utensils, Dumbbell, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import TopBanner from "@/components/TopBanner";
import BottomNav from "@/components/BottomNav";
import StatCard from "@/components/StatCard";
import { localStorage } from "@/lib/localStorage";
import { useLocation } from "wouter";
import { format } from "date-fns";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const profile = localStorage.getUserProfile();
  const glucoseEntries = localStorage.getGlucoseEntries();
  const mealEntries = localStorage.getMealEntries();
  const exerciseEntries = localStorage.getExerciseEntries();

  const firstName = profile?.firstName || "User";
  
  const avgGlucose = glucoseEntries.length > 0
    ? (glucoseEntries.reduce((sum, e) => sum + e.value, 0) / glucoseEntries.length).toFixed(1)
    : "0.0";

  const highReadings = glucoseEntries.filter(e => e.value > 5.5).length;
  
  const recentActivities = [
    ...glucoseEntries.map(e => ({ type: 'glucose', ...e, icon: Activity })),
    ...mealEntries.map(e => ({ type: 'meal', ...e, icon: Utensils })),
    ...exerciseEntries.map(e => ({ type: 'exercise', ...e, icon: Dumbbell })),
  ]
    .sort((a, b) => new Date(`${b.date} ${b.time}`).getTime() - new Date(`${a.date} ${a.time}`).getTime())
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-background pb-24 pt-44">
      <TopBanner />
      
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-1">Good day, {firstName}</h2>
          <p className="text-sm text-text-muted">Here's your health summary for today</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <StatCard title="Avg. Glucose" value={avgGlucose} icon={Activity} statusColor="status-green" />
          <StatCard title="High Readings" value={highReadings.toString()} icon={TrendingUp} statusColor="status-orange" />
          <StatCard title="Meals Logged" value={mealEntries.length.toString()} icon={Utensils} statusColor="status-blue" />
          <StatCard title="Workouts" value={exerciseEntries.length.toString()} icon={Dumbbell} statusColor="status-green" />
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Button
              onClick={() => setLocation("/add?type=glucose")}
              variant="outline"
              className="h-20 flex flex-col gap-2 rounded-xl"
              data-testid="button-add-glucose"
            >
              <Activity className="w-5 h-5" />
              <span className="text-xs">Log Glucose</span>
            </Button>
            <Button
              onClick={() => setLocation("/add?type=meal")}
              variant="outline"
              className="h-20 flex flex-col gap-2 rounded-xl"
              data-testid="button-add-meal"
            >
              <Utensils className="w-5 h-5" />
              <span className="text-xs">Log Meal</span>
            </Button>
            <Button
              onClick={() => setLocation("/add?type=exercise")}
              variant="outline"
              className="h-20 flex flex-col gap-2 rounded-xl"
              data-testid="button-add-exercise"
            >
              <Dumbbell className="w-5 h-5" />
              <span className="text-xs">Log Exercise</span>
            </Button>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Activity</h3>
            <Button variant="ghost" size="sm" onClick={() => setLocation("/history")} data-testid="button-view-all">
              View All
            </Button>
          </div>
          {recentActivities.length === 0 ? (
            <Card className="p-6 rounded-2xl text-center">
              <Plus className="w-12 h-12 mx-auto mb-3 text-text-muted" />
              <p className="text-text-muted">No activities yet. Start tracking today!</p>
            </Card>
          ) : (
            <div className="space-y-3">
              {recentActivities.map((activity, idx) => {
                const Icon = activity.icon;
                return (
                  <Card
                    key={idx}
                    className="p-4 rounded-2xl hover-elevate cursor-pointer"
                    data-testid={`activity-${activity.type}-${idx}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                        <Icon className="w-5 h-5 text-brand-purple" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">
                          {activity.type === 'glucose' && `Blood Glucose: ${(activity as any).value} mmol/L`}
                          {activity.type === 'meal' && `Meal: ${(activity as any).description}`}
                          {activity.type === 'exercise' && `Exercise: ${(activity as any).description}`}
                        </p>
                        <p className="text-xs text-text-muted">
                          {format(new Date(`${activity.date} ${activity.time}`), 'MMM d, h:mm a')}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

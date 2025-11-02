import StatCard from '../StatCard';
import { Activity, TrendingUp, Utensils } from "lucide-react";

export default function StatCardExample() {
  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      <StatCard title="Avg. Glucose" value="5.4" icon={Activity} statusColor="status-green" />
      <StatCard title="High Readings" value="3" icon={TrendingUp} statusColor="status-orange" />
      <StatCard title="Meals Logged" value="21" icon={Utensils} statusColor="status-blue" />
    </div>
  );
}

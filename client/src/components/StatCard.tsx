import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  statusColor?: "status-green" | "status-orange" | "status-blue";
}

export default function StatCard({ title, value, icon: Icon, statusColor = "status-green" }: StatCardProps) {
  return (
    <Card className="p-4 rounded-2xl hover-elevate cursor-pointer" data-testid={`card-${title.toLowerCase()}`}>
      <div className="flex flex-col h-full">
        <Icon className={`w-5 h-5 text-${statusColor} mb-2`} />
        <div className={`text-3xl font-bold text-${statusColor} mb-1`}>
          {value}
        </div>
        <div className="text-sm font-medium text-text-muted">
          {title}
        </div>
      </div>
    </Card>
  );
}

import { Home, Plus, BarChart3, BookOpen, Menu } from "lucide-react";
import { useLocation } from "wouter";

interface BottomNavProps {
  onNavigate?: (path: string) => void;
}

export default function BottomNav({ onNavigate }: BottomNavProps) {
  const [location, setLocation] = useLocation();

  const handleNav = (path: string) => {
    setLocation(path);
    onNavigate?.(path);
  };

  const navItems = [
    { icon: Home, label: "Dashboard", path: "/dashboard" },
    { icon: Plus, label: "Add", path: "/add" },
    { icon: BarChart3, label: "Reports", path: "/reports" },
    { icon: BookOpen, label: "Education", path: "/education" },
    { icon: Menu, label: "Menu", path: "/menu" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border" style={{ height: '68px' }}>
      <div className="flex items-center justify-around h-full px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          return (
            <button
              key={item.path}
              onClick={() => handleNav(item.path)}
              className="flex flex-col items-center justify-center gap-1 flex-1 h-full hover-elevate active-elevate-2 rounded-md transition-colors"
              data-testid={`nav-${item.label.toLowerCase()}`}
            >
              <Icon
                className={`w-6 h-6 ${isActive ? "text-brand-purple" : "text-text-muted"}`}
              />
              <span
                className={`text-[11px] font-medium ${isActive ? "text-brand-purple" : "text-text-muted"}`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

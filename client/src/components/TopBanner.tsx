import { Heart } from "lucide-react";

export default function TopBanner() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-br from-brand-purple to-brand-purple-contrast text-white shadow-md" style={{ height: '140px' }}>
      <div className="flex flex-col items-center justify-center h-full px-4">
        <div className="flex items-center gap-2 mb-2">
          <Heart className="w-6 h-6 fill-current" />
          <h1 className="text-2xl font-bold tracking-tight">GlucoseMama</h1>
        </div>
        <p className="text-sm opacity-90 text-center mb-3">
          Gestational Diabetes Tracking, Monitoring and Educational App
        </p>
        <div className="bg-brand-pink px-4 py-1 rounded-full">
          <span className="text-xs font-semibold uppercase tracking-wider text-white">
            Revolutionizing GDM Management
          </span>
        </div>
      </div>
    </div>
  );
}

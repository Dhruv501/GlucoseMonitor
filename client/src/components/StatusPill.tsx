interface StatusPillProps {
  value: number;
  targetMin?: number;
  targetMax?: number;
}

export default function StatusPill({ value, targetMin = 3.9, targetMax = 5.5 }: StatusPillProps) {
  const getStatus = () => {
    if (value < targetMin) return { color: "status-blue", label: "Low", bgClass: "bg-status-blue" };
    if (value > targetMax) return { color: "status-orange", label: "High", bgClass: "bg-status-orange" };
    return { color: "status-green", label: "Normal", bgClass: "bg-status-green" };
  };

  const status = getStatus();

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white ${status.bgClass}`}>
      {value.toFixed(1)} mmol/L
    </span>
  );
}

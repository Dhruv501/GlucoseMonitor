import StatusPill from '../StatusPill';

export default function StatusPillExample() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <StatusPill value={5.3} />
      <StatusPill value={10.0} />
      <StatusPill value={3.2} />
    </div>
  );
}

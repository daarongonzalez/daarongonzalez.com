interface StatTileProps {
  value: string;
  label: string;
}

export default function StatTile({ value, label }: StatTileProps) {
  return (
    <div className="flex items-baseline gap-2.5">
      <span className="hd text-4xl text-brand-base">{value}</span>
      <span className="text-base">{label}</span>
    </div>
  );
}

interface ApproachCardProps {
  title: string;
  description: string;
}

export default function ApproachCard({ title, description }: ApproachCardProps) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="hd m-0 text-2xl leading-tight">{title}</h3>
      <p className="m-0 max-w-[620px] text-lg leading-relaxed text-ink-dark">{description}</p>
    </div>
  );
}

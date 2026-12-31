interface TimelineCardProps {
  number: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export default function TimelineCard({ number, title, description, highlight }: TimelineCardProps) {
  return (
    <div className={`bento flex flex-col gap-3 p-7 ${highlight ? "border-sun-base bg-sun-base" : "bg-white"}`}>
      <div className="hd text-4xl text-brand-base">{number}</div>
      <h3 className="hd m-0 mt-4 text-lg leading-tight">{title}</h3>
      <p className={`m-0 text-base leading-relaxed ${highlight ? "text-ink-darker" : "text-ink-dark"}`}>
        {description}
      </p>
    </div>
  );
}

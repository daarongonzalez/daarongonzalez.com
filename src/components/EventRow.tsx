import Button from "./Button";

interface EventRowProps {
  slug: string;
  title: string;
  date: string;
  variant?: "upcoming" | "past";
}

export default function EventRow({ slug, title, date, variant = "upcoming" }: EventRowProps) {
  const isPast = variant === "past";
  return (
    <div
      className="flex flex-wrap items-center justify-between gap-5 border-t border-ink-lighter py-7"
    >
      <div>
        <h3 className="hd m-0 text-lg leading-tight">{title}</h3>
        <div className="mt-1 text-sm text-ink-dark">{date}</div>
      </div>
      {isPast ? (
        <a href={`/events/${slug}`} className="text-base font-bold">
          View recap →
        </a>
      ) : (
        <Button href={`/events/${slug}`} variant="secondary">
          Register
        </Button>
      )}
    </div>
  );
}

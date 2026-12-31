import Button from "./Button";

interface CTAPanelProps {
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}

/** Closing invitation. Open on white, so the gold button is the only thing to land on. */
export default function CTAPanel({ title, description, buttonLabel, buttonHref }: CTAPanelProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-8">
      <div className="flex max-w-[820px] flex-col gap-4">
        <h2 className="hd hd-display m-0 text-brand-base">{title}</h2>
        <p className="m-0 max-w-[480px] text-lg leading-relaxed text-ink-dark">{description}</p>
      </div>
      <Button href={buttonHref} variant="accent" className="px-9 py-4">
        {buttonLabel}
      </Button>
    </div>
  );
}

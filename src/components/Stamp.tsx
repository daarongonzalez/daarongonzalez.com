import { stamps, type StampKind } from "@/data/stamps";

/** A small ink stamp. Sits beside a title, never on or over a photo of a person. */
export default function Stamp({ kind, className = "w-[60px]" }: { kind: StampKind; className?: string }) {
  const { image, label } = stamps[kind];
  return (
    <img
      src={image.src}
      width={image.width}
      height={image.height}
      alt={label}
      className={`h-auto flex-none ${className}`}
    />
  );
}

interface ServiceCardProps {
  title: string;
  description: string;
  art: { src: string; width: number; height: number };
}

export default function ServiceCard({ title, description, art }: ServiceCardProps) {
  return (
    <div className="bento flex flex-col overflow-hidden bg-white">
      <div className="flex h-[264px] items-center justify-center bg-sun-base p-6">
        {/* Decorative: the title below says the same thing. */}
        <img src={art.src} width={art.width} height={art.height} alt="" className="h-full max-h-[214px] w-auto" />
      </div>
      <div className="flex flex-col gap-2 px-6 pb-8 pt-6">
        <h2 className="hd m-0 text-2xl leading-tight">{title}</h2>
        <p className="m-0 text-base leading-relaxed text-ink-dark">{description}</p>
      </div>
    </div>
  );
}

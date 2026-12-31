import type { ReactNode } from "react";
import ImagePlaceholder from "./ImagePlaceholder";
import Stamp from "./Stamp";
import { stampsForTags, type StampKind } from "@/data/stamps";
import type { WorkItem } from "@/data/work";

/** Shape of the Stack session thumbnails; used for title panels and images of unknown size. */
const DEFAULT_THUMBNAIL_RATIO = 1024 / 366;

const imageClass = "block w-full rounded-2xl object-cover";

/** One item in the mixed Work feed: a clean image, then its stamps and title underneath. */
export default function WorkFeedCard({ item }: { item: WorkItem }) {
  if (item.kind === "project") {
    const { project } = item;
    return (
      <Entry
        href={`/work/${project.slug}`}
        stamps={stampsForTags(project.tags)}
        title={project.title}
        text={project.shortDescription}
      >
        {project.image ? (
          <img src={project.image} alt={project.imageLabel} loading="lazy" className={`${imageClass} aspect-video border border-ink-lighter`} />
        ) : (
          <ImagePlaceholder label={project.imageLabel} className="aspect-video rounded-2xl" />
        )}
      </Entry>
    );
  }

  if (item.kind === "workshop") {
    const { workshop } = item;
    // The frame takes each thumbnail's own proportions so none of it is cropped.
    const style = { aspectRatio: workshop.aspectRatio ?? DEFAULT_THUMBNAIL_RATIO };
    return (
      <Entry
        href={workshop.url}
        external
        stamps={["workshop"]}
        title={workshop.title}
        meta={workshop.eyebrow}
        text={workshop.description}
      >
        {workshop.image ? (
          <img src={workshop.image} alt="" loading="lazy" className={imageClass} style={style} />
        ) : (
          <div className="flex items-center rounded-2xl bg-sun-base px-8" style={style} aria-hidden="true">
            <span className="hd text-2xl leading-tight text-brand-base">{workshop.title}</span>
          </div>
        )}
      </Entry>
    );
  }

  const { photo } = item;
  return (
    <Entry stamps={["talk"]} title={photo.caption}>
      <img
        src={photo.image}
        alt={photo.alt}
        loading="lazy"
        className={`${imageClass} ${photo.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"}`}
      />
    </Entry>
  );
}

interface EntryProps {
  href?: string;
  external?: boolean;
  stamps: StampKind[];
  title: string;
  meta?: string;
  text?: string;
  children: ReactNode;
}

function Entry({ href, external, stamps, title, meta, text, children }: EntryProps) {
  const body = (
    <>
      {children}
      <div className="mt-5 flex items-start gap-4 pl-1">
        <div className="flex flex-none gap-3">
          {stamps.map((kind) => (
            <Stamp key={kind} kind={kind} className="w-[52px] sm:w-[60px]" />
          ))}
        </div>
        <div className="flex min-w-0 flex-col gap-1.5 pt-1">
          <h3 className="hd m-0 text-lg leading-tight">{title}</h3>
          {meta && <div className="text-sm font-bold text-ink-dark">{meta}</div>}
          {text && <p className="m-0 text-base leading-relaxed text-ink-dark">{text}</p>}
        </div>
      </div>
    </>
  );
  if (!href) return <article>{body}</article>;
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group block text-inherit no-underline [&_h3]:hover:text-brand-base"
    >
      {body}
    </a>
  );
}

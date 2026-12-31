import ImagePlaceholder from "./ImagePlaceholder";
import Stamp from "./Stamp";
import { urlFor, type SanityPost } from "@/lib/sanity";
import { formatDate, estimateReadTime } from "@/lib/format";

/** "featured" gives the lead post on /blog the full width, with the image beside the title. */
export default function BlogCard({ post, featured = false }: { post: SanityPost; featured?: boolean }) {
  const details = [post.category, formatDate(post.publishedAt), estimateReadTime(post.body as never)];
  return (
    <a
      href={`/blog/${post.slug}`}
      className={`text-inherit no-underline [&_h2]:hover:text-brand-base ${
        featured ? "grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16" : "flex flex-col gap-5"
      }`}
    >
      {post.coverImage ? (
        <img
          src={urlFor(post.coverImage).width(1000).height(562).url()}
          alt=""
          loading="lazy"
          className="aspect-video w-full rounded-2xl object-cover"
        />
      ) : (
        <ImagePlaceholder label={post.title} className="aspect-video rounded-2xl" />
      )}
      <div className={`flex gap-4 pl-1 ${featured ? "flex-col" : "items-start"}`}>
        <Stamp kind="writing" />
        <div className="flex min-w-0 flex-col gap-1.5 pt-1">
          <h2 className={`hd m-0 leading-tight ${featured ? "text-2xl" : "text-lg"}`}>{post.title}</h2>
          <div className="text-sm text-ink-dark">{details.filter(Boolean).join(" · ")}</div>
        </div>
      </div>
    </a>
  );
}

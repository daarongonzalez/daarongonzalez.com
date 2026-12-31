import { useState } from "react";
import type { Review, ReviewPair } from "@/data/site";

function Name({ review }: { review: Review }) {
  return (
    <p className="m-0 text-base">
      <span className="font-bold">{review.name}</span>
      {review.role && `, ${review.role}`}
    </p>
  );
}

/** Gold behind the photo, navy behind the words. The photo itself stays untouched. */
export default function ReviewBand({ sets }: { sets: ReviewPair[] }) {
  const [index, setIndex] = useState(0);
  const hasMultiple = sets.length > 1;
  const { primary, secondary } = sets[index % sets.length];

  return (
    <section className="mt-section" aria-label="Reviews">
      <div aria-live="polite">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl lg:grid-cols-[3fr_7fr]">
          <div className="flex items-center justify-center bg-sun-base p-9">
            {primary.avatar ? (
              <img
                src={primary.avatar}
                alt={primary.name}
                width={150}
                height={150}
                className="h-[150px] w-[150px] rounded-full object-cover"
              />
            ) : (
              <div aria-hidden="true" className="hd h-[84px] text-[180px] leading-none text-brand-base">
                &ldquo;
              </div>
            )}
          </div>
          <div className="flex flex-col gap-6 bg-brand-base px-7 py-10 text-white sm:p-16">
            <h2 className="hd hd-section m-0">{primary.lead ?? primary.body}</h2>
            {primary.lead && (
              <p className="m-0 max-w-[620px] text-base leading-relaxed text-brand-lighter">{primary.body}</p>
            )}
            <Name review={primary} />
          </div>
        </div>

        {secondary && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-[3fr_7fr]">
            <div className="flex flex-col gap-4 px-7 sm:px-16 lg:col-start-2">
              <p className="m-0 max-w-[620px] text-lg leading-relaxed">&ldquo;{secondary.body}&rdquo;</p>
              <div className="flex items-center gap-3">
                {secondary.avatar && (
                  <img src={secondary.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />
                )}
                <Name review={secondary} />
              </div>
            </div>
          </div>
        )}
      </div>

      {hasMultiple && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[3fr_7fr]">
          <div className="flex flex-wrap items-center gap-5 px-7 sm:px-16 lg:col-start-2">
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev + 1) % sets.length)}
              className="pill-btn border-2 border-ink-darker bg-white text-ink-darker"
            >
              More reviews →
            </button>
            <span className="text-sm text-ink-dark">
              {index + 1} of {sets.length}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

import type { ProjectTag } from "@/data/projects";
import workshop from "@/assets/images/stamps/workshop.webp";
import talk from "@/assets/images/stamps/talk.webp";
import event from "@/assets/images/stamps/event.webp";
import strategy from "@/assets/images/stamps/strategy.webp";
import build from "@/assets/images/stamps/build.webp";
import writing from "@/assets/images/stamps/writing.webp";
import teachArt from "@/assets/images/stamps/illustrated-teach.webp";
import planArt from "@/assets/images/stamps/illustrated-plan.webp";
import buildArt from "@/assets/images/stamps/illustrated-build.webp";

/**
 * Small stamps that label a kind of work. Circles are time with people, the arch
 * is planning, squares are things made. Drawn by scripts/build-stamps.cjs.
 */
export const stamps = {
  workshop: { image: workshop, label: "Workshop" },
  talk: { image: talk, label: "Talk" },
  event: { image: event, label: "Event" },
  strategy: { image: strategy, label: "Strategy and design" },
  build: { image: build, label: "Build" },
  writing: { image: writing, label: "Writing" },
};

export type StampKind = keyof typeof stamps;

/** Large illustrated stamps for the service tiles, in the order the services are listed. */
export const serviceArt = [teachArt, planArt, buildArt];

const tagStamps: Record<string, StampKind> = {
  workshop: "workshop",
  talk: "talk",
  design: "strategy",
  strategy: "strategy",
  development: "build",
};

/** The stamps a project earns from its tags. Anything without a match counts as a build. */
export function stampsForTags(tags: ProjectTag[]): StampKind[] {
  const kinds = tags.map((tag) => tagStamps[tag.label.trim().toLowerCase()]).filter(Boolean);
  return kinds.length ? [...new Set(kinds)] : ["build"];
}

"use client";

import { homepage } from "@/data/company";

export default function FeaturedMarquee() {
  // Double the items for seamless infinite loop
  const items = [...homepage.featuredProjects, ...homepage.featuredProjects];

  return (
    <section
      id="featured"
      aria-label="Featured Projects"
      className="relative overflow-hidden border-y border-gold-500/10 bg-navy-900 py-5"
    >
      {/* Gradient Fades */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-32 bg-gradient-to-r from-navy-900 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-32 bg-gradient-to-l from-navy-900 to-transparent" />

      {/* Marquee Track */}
      <div className="marquee-track flex w-max items-center gap-12">
        {items.map((project, i) => (
          <div key={`${project}-${i}`} className="flex items-center gap-12">
            <span className="whitespace-nowrap text-sm font-medium tracking-wide text-warm-300/50 uppercase">
              {project}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500/40" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Tag, Wrench } from "lucide-react";
import { projects, projectCategories } from "@/data/company";
import { fadeInUp, staggerContainer, viewportSettings } from "@/lib/animations";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const displayed = showAll ? filtered : filtered.slice(0, 6);

  // Category color mapping
  const categoryColor: Record<string, string> = {
    "Theme Parks and Amusement": "from-purple-500 to-pink-500",
    Exhibitions: "from-blue-500 to-cyan-500",
    "Healthcare and Education": "from-emerald-500 to-teal-500",
    "Hotels and Residential": "from-amber-500 to-orange-500",
    Museums: "from-rose-500 to-red-500",
    "Special Projects": "from-indigo-500 to-violet-500",
    Airports: "from-sky-500 to-blue-500",
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-warm-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="text-center"
        >
          <motion.span
            variants={fadeInUp}
            className="text-sm font-semibold tracking-widest uppercase text-gold-600"
          >
            Our Portfolio
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            id="projects-heading"
            className="mt-3 font-heading text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl"
          >
            Landmark <span className="text-gradient-gold">Projects</span>
          </motion.h2>
          <motion.div variants={fadeInUp} className="mx-auto mt-4">
            <div className="section-divider mx-auto" />
          </motion.div>
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-5 max-w-2xl text-navy-700/70"
          >
            Explore our portfolio of iconic projects delivered across the UAE
            and the Middle East — from theme parks to airports.
          </motion.p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mt-12 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => {
                setActiveCategory(cat);
                setShowAll(false);
              }}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-gold-500 to-copper-500 text-white shadow-lg shadow-gold-500/20"
                  : "bg-white text-navy-700 border border-warm-300 hover:border-gold-500/30 hover:text-gold-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {displayed.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-card-light group relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/8 hover:-translate-y-1"
              >
                {/* Category gradient bar */}
                <div
                  className={`h-1.5 w-full bg-gradient-to-r ${
                    categoryColor[project.category] || "from-gold-500 to-copper-500"
                  }`}
                />

                <div className="flex flex-1 flex-col p-6">
                  {/* Category Badge */}
                  <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-navy-900/5 px-3 py-1 text-xs font-medium text-navy-700">
                    <Tag size={10} />
                    {project.category}
                  </span>

                  {/* Project Name */}
                  <h3 className="text-lg font-bold text-navy-900 leading-tight">
                    {project.name}
                  </h3>

                  {/* Location */}
                  <div className="mt-2 flex items-center gap-1.5 text-sm text-navy-600/60">
                    <MapPin size={13} />
                    {project.location}
                  </div>

                  {/* Description */}
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-700/70">
                    {project.description}
                  </p>

                  {/* Notable Facts */}
                  {project.notableFacts && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.notableFacts.map((fact) => (
                        <span
                          key={fact}
                          className="rounded-full bg-gold-500/10 px-3 py-1 text-xs font-medium text-gold-700"
                        >
                          ✦ {fact}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Certifications */}
                  {project.certification && (
                    <div className="mt-3">
                      <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700">
                        {project.certification}
                      </span>
                    </div>
                  )}

                  {/* Scope */}
                  <div className="mt-4 pt-4 border-t border-warm-200">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-navy-600/50 mb-2">
                      <Wrench size={11} />
                      Scope of Work
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.scope.slice(0, 4).map((s) => (
                        <span
                          key={s}
                          className="rounded-md bg-navy-900/5 px-2 py-0.5 text-xs text-navy-700/70"
                        >
                          {s}
                        </span>
                      ))}
                      {project.scope.length > 4 && (
                        <span className="rounded-md bg-navy-900/5 px-2 py-0.5 text-xs text-navy-700/70">
                          +{project.scope.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show More */}
        {filtered.length > 6 && !showAll && (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            className="mt-12 text-center"
          >
            <button
              onClick={() => setShowAll(true)}
              className="rounded-full border-2 border-gold-500/30 bg-transparent px-8 py-3 text-sm font-semibold text-gold-600 transition-all hover:bg-gold-500 hover:text-white hover:border-gold-500 hover:shadow-lg hover:shadow-gold-500/20"
            >
              View All {filtered.length} Projects
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

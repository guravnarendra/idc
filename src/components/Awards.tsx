"use client";

import { motion } from "framer-motion";
import { Trophy, MapPin, Calendar } from "lucide-react";
import { awards } from "@/data/company";
import { fadeInUp, staggerContainer, viewportSettings } from "@/lib/animations";

export default function Awards() {
  return (
    <section
      aria-labelledby="awards-heading"
      className="relative overflow-hidden bg-warm-100 py-24 lg:py-32"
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
            Recognition
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            id="awards-heading"
            className="mt-3 font-heading text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl"
          >
            Awards &{" "}
            <span className="text-gradient-gold">Achievements</span>
          </motion.h2>
          <motion.div variants={fadeInUp} className="mx-auto mt-4">
            <div className="section-divider mx-auto" />
          </motion.div>
        </motion.div>

        {/* Awards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mt-16 grid gap-8 md:grid-cols-2"
        >
          {awards.map((award, i) => (
            <motion.div
              key={award.award}
              variants={fadeInUp}
              className="group relative rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/10 hover:-translate-y-1 overflow-hidden"
            >
              {/* Background glow */}
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-gold-500/10 to-copper-500/10 blur-2xl transition-all group-hover:scale-150 group-hover:opacity-80" />

              <div className="relative">
                {/* Trophy Icon */}
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-500 to-copper-500 text-white shadow-xl shadow-gold-500/25">
                  <Trophy size={28} />
                </div>

                {/* Award Name */}
                <h3 className="text-xl font-bold text-navy-900">
                  {award.award}
                </h3>
                {award.edition && (
                  <span className="mt-1 inline-block text-sm font-medium text-gold-600">
                    {award.edition} Edition
                  </span>
                )}

                {/* Achievement */}
                <p className="mt-3 text-base leading-relaxed text-navy-700/70">
                  {award.achievement}
                </p>

                {/* Meta */}
                <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-navy-600/60">
                  {award.year && (
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} />
                      {award.year}
                    </div>
                  )}
                  <div className="flex items-center gap-1.5">
                    <MapPin size={14} />
                    {award.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Eye, Target, CheckCircle2, Building2 } from "lucide-react";
import { about, company } from "@/data/company";
import { fadeInUp, staggerContainer, slideInLeft, slideInRight, viewportSettings } from "@/lib/animations";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-warm-50 py-24 lg:py-32"
    >
      {/* Decorative */}
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-gold-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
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
            Our Story
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            id="about-heading"
            className="mt-3 font-heading text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl"
          >
            Four Decades of{" "}
            <span className="text-gradient-gold">Excellence</span>
          </motion.h2>
          <motion.div variants={fadeInUp} className="mx-auto mt-4">
            <div className="section-divider mx-auto" />
          </motion.div>
        </motion.div>

        {/* History */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mt-16 grid items-center gap-12 lg:grid-cols-2"
        >
          <motion.div variants={slideInLeft}>
            <p className="text-lg leading-relaxed text-navy-700/80">
              {about.history}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {about.sectorsServed.map((sector) => (
                <span
                  key={sector}
                  className="inline-flex items-center rounded-full border border-gold-500/20 bg-gold-500/5 px-4 py-1.5 text-sm font-medium text-navy-800"
                >
                  {sector}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={slideInRight}
            className="grid gap-6 sm:grid-cols-2"
          >
            {/* Vision Card */}
            <div className="glass-card-light group rounded-2xl p-6 transition-all hover:shadow-lg hover:shadow-gold-500/5 hover:-translate-y-1">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-gold-500 to-copper-500 text-white shadow-lg shadow-gold-500/20">
                <Eye size={22} />
              </div>
              <h3 className="text-lg font-bold text-navy-900">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-700/70">
                {about.vision}
              </p>
            </div>

            {/* Mission Card */}
            <div className="glass-card-light group rounded-2xl p-6 transition-all hover:shadow-lg hover:shadow-gold-500/5 hover:-translate-y-1">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-navy-700 to-navy-900 text-gold-400 shadow-lg shadow-navy-900/20">
                <Target size={22} />
              </div>
              <h3 className="text-lg font-bold text-navy-900">Our Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-700/70">
                To ensure achieving the highest quality service through internal
                coordination, pleasant working environment and a productive
                workforce.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Mission Points */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mt-16 rounded-2xl bg-navy-900 p-8 lg:p-12"
        >
          <motion.div variants={fadeInUp} className="mb-8 flex items-center gap-3">
            <Building2 className="text-gold-400" size={24} />
            <h3 className="font-heading text-xl font-bold text-white">
              Our Commitment
            </h3>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {about.missionPoints.map((point, i) => (
              <motion.div
                key={point}
                variants={fadeInUp}
                className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 p-4 transition-all hover:bg-white/10 hover:border-gold-500/20"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-gold-400"
                />
                <span className="text-sm leading-relaxed text-warm-300">
                  {point}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

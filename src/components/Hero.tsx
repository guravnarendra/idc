"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { company, homepage, statistics } from "@/data/company";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy-950"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-bg.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/30" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 h-96 w-96 rounded-full bg-gold-500/5 blur-3xl" />
      <div className="absolute bottom-1/4 left-0 h-72 w-72 rounded-full bg-copper-500/5 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32 lg:px-8 lg:py-40">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-sm font-medium text-gold-400">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-pulse" />
              Established {company.founded} &middot; {company.headquarters}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            className="font-heading text-4xl font-bold leading-[1.1] text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {homepage.heroHeadline.split(" ").slice(0, 2).join(" ")}{" "}
            <span className="text-gradient-gold">
              {homepage.heroHeadline.split(" ").slice(2).join(" ")}
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeInUp}
            className="mt-6 max-w-xl text-lg leading-relaxed text-warm-300/80 md:text-xl"
          >
            {homepage.heroSubtext}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-copper-500 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-gold-500/20 transition-all hover:shadow-2xl hover:shadow-gold-500/30 hover:scale-[1.02] active:scale-[0.98]"
            >
              Explore Our Projects
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-warm-300/20 bg-white/5 px-8 py-3.5 text-base font-semibold text-warm-200 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-gold-500/30 hover:text-gold-400"
            >
              Contact Us
            </a>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={fadeInUp}
            className="mt-16 flex flex-wrap gap-8 border-t border-white/10 pt-8"
          >
            {statistics.slice(0, 3).map((stat) => (
              <div key={stat.label} className="text-left">
                <div className="text-2xl font-bold text-gold-400 md:text-3xl">
                  {stat.value}{stat.suffix}
                </div>
                <div className="mt-1 text-sm text-warm-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a
          href="#featured"
          aria-label="Scroll to next section"
          className="flex flex-col items-center gap-2 text-warm-400/60 transition-colors hover:text-gold-400"
        >
          <span className="text-xs font-medium tracking-widest uppercase">
            Scroll
          </span>
          <ChevronDown size={18} className="animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}

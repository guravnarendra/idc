"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Paintbrush, Layers3, ArrowUpFromDot, Hammer, ChevronDown, ArrowRight } from "lucide-react";
import { services } from "@/data/company";
import { fadeInUp, staggerContainer, viewportSettings } from "@/lib/animations";

const iconMap = [
  <Paintbrush key="pb" size={26} />,
  <Layers3 key="l3" size={26} />,
  <ArrowUpFromDot key="au" size={26} />,
  <Hammer key="hm" size={26} />,
];

export default function Services() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-navy-900 py-24 lg:py-32"
    >
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-gold-500/3 blur-3xl" />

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
            className="text-sm font-semibold tracking-widest uppercase text-gold-400"
          >
            What We Do
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            id="services-heading"
            className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
          >
            Our <span className="text-gradient-gold">Services</span>
          </motion.h2>
          <motion.div variants={fadeInUp} className="mx-auto mt-4">
            <div className="section-divider mx-auto" />
          </motion.div>
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-5 max-w-2xl text-warm-300/70"
          >
            From concept to completion, we deliver comprehensive interior
            construction solutions across every sector.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mt-16 grid gap-6 sm:grid-cols-2"
        >
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              variants={fadeInUp}
              className="glass-card group relative rounded-2xl p-8 transition-all duration-300 hover:bg-white/[0.08] hover:border-gold-500/20"
            >
              {/* Icon */}
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-500 to-copper-500 text-white shadow-xl shadow-gold-500/20 transition-transform group-hover:scale-110">
                {iconMap[i]}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white">{service.name}</h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-relaxed text-warm-300/70">
                {service.description}
              </p>

              {/* Sub-services Toggle */}
              {service.subServices.length > 0 && (
                <div className="mt-6">
                  <button
                    onClick={() =>
                      setExpanded(expanded === service.id ? null : service.id)
                    }
                    aria-expanded={expanded === service.id}
                    className="flex items-center gap-2 text-sm font-medium text-gold-400 transition-colors hover:text-gold-300"
                  >
                    {expanded === service.id ? "Hide" : "View"} Specializations
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        expanded === service.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {expanded === service.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {service.subServices.map((sub) => (
                            <li
                              key={sub}
                              className="rounded-full border border-gold-500/20 bg-gold-500/5 px-3 py-1 text-xs font-medium text-gold-400"
                            >
                              {sub}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* CTA */}
              <div className="mt-6 pt-4 border-t border-white/5">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-medium text-warm-300/50 transition-colors hover:text-gold-400 group/link"
                >
                  Inquire About This Service
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover/link:translate-x-1"
                  />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

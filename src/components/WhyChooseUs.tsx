"use client";

import { motion } from "framer-motion";
import { Shield, Award, Lightbulb, BadgeCheck, DollarSign } from "lucide-react";
import { about } from "@/data/company";
import { fadeInUp, staggerContainer, viewportSettings } from "@/lib/animations";

const iconMap = [
  <Shield key="shield" size={24} />,
  <Award key="award" size={24} />,
  <Lightbulb key="lightbulb" size={24} />,
  <BadgeCheck key="badge" size={24} />,
  <DollarSign key="dollar" size={24} />,
];

export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative overflow-hidden bg-warm-100 py-24 lg:py-32"
    >
      <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-gold-500/3 blur-3xl" />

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
            Why IDC
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            id="why-heading"
            className="mt-3 font-heading text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl"
          >
            Why Choose{" "}
            <span className="text-gradient-gold">IDécorCo</span>
          </motion.h2>
          <motion.div variants={fadeInUp} className="mx-auto mt-4">
            <div className="section-divider mx-auto" />
          </motion.div>
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-5 max-w-2xl text-navy-700/70"
          >
            Discover the competitive advantages that have made us a trusted
            partner across the Middle East for over four decades.
          </motion.p>
        </motion.div>

        {/* Advantages Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {about.competitiveAdvantages.map((adv, i) => (
            <motion.div
              key={adv.title}
              variants={fadeInUp}
              className={`glass-card-light group relative rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/8 hover:-translate-y-2 ${
                i === 0
                  ? "sm:col-span-2 lg:col-span-1"
                  : ""
              }`}
            >
              {/* Gold accent line */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-500/10 to-copper-500/10 text-gold-600 transition-all group-hover:from-gold-500 group-hover:to-copper-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-gold-500/25">
                {iconMap[i]}
              </div>

              <h3 className="text-lg font-bold text-navy-900">{adv.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-700/70">
                {adv.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

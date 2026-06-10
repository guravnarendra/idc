"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportSettings } from "@/lib/animations";

// Partner logos — served locally from /public/images/partners/
const partners = [
  { name: "Expo 2020 Dubai", logo: "/images/partners/expo-2020.jpg" },
  { name: "Emaar", logo: "/images/partners/emaar.jpg" },
  { name: "Six Construct", logo: "/images/partners/six-construct.jpg" },
  { name: "Arabtec Holding", logo: "/images/partners/arabtec.jpg" },
  { name: "Miral", logo: "/images/partners/miral.jpg" },
  { name: "Abu Dhabi Airports", logo: "/images/partners/abu-dhabi-airport.jpg" },
  { name: "Multiplex", logo: "/images/partners/multiplex.jpg" },
  { name: "ALEC", logo: "/images/partners/alec.jpg" },
  { name: "TeamLab Phenomena", logo: "/images/partners/teamlab.png" },
  { name: "TAV Construction", logo: "/images/partners/tav.png" },
  { name: "Musanada", logo: "/images/partners/musanada.png" },
  { name: "Mubadala", logo: "/images/partners/mubadala.png" },
  { name: "Miral Group", logo: "/images/partners/miral-group.jpg" },
  { name: "Meraas", logo: "/images/partners/meraas.jpg" },
  { name: "Aldar Properties", logo: "/images/partners/aldar.jpg" },
  { name: "Al Ain ESGC", logo: "/images/partners/al-ain-esgc.jpg" },
  { name: "AECOM", logo: "/images/partners/aecom.jpg" },
  { name: "ADNOC", logo: "/images/partners/adnoc.jpg" },
  { name: "ADNEC", logo: "/images/partners/adnec.jpg" },
  { name: "Municipality of Abu Dhabi", logo: "/images/partners/municipality-abu-dhabi.jpg" },
];

// Split into two rows for dual-direction marquee
const row1 = partners.slice(0, 10);
const row2 = partners.slice(10, 20);

export default function Clients() {
  return (
    <section
      aria-labelledby="clients-heading"
      className="relative overflow-hidden bg-warm-50 py-20 lg:py-28"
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
            Trusted By Industry Leaders
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            id="clients-heading"
            className="mt-3 font-heading text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl"
          >
            Our <span className="text-gradient-gold">Partners & Clients</span>
          </motion.h2>
          <motion.div variants={fadeInUp} className="mx-auto mt-4">
            <div className="section-divider mx-auto" />
          </motion.div>
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-5 max-w-2xl text-navy-700/70"
          >
            We are proud to have worked alongside some of the most respected
            names in construction, development, and government across the UAE
            and the Middle East.
          </motion.p>
        </motion.div>
      </div>

      {/* Marquee Row 1 — scrolls left */}
      <div className="relative mt-14">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-r from-warm-50 to-transparent sm:w-40" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-l from-warm-50 to-transparent sm:w-40" />

        <div className="clients-marquee-left flex w-max items-center gap-10">
          {[...row1, ...row1].map((partner, i) => (
            <div
              key={`r1-${partner.name}-${i}`}
              className="group flex h-20 w-44 shrink-0 items-center justify-center rounded-xl border border-warm-200/80 bg-white px-5 py-3 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-gold-500/30 hover:-translate-y-1"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                loading="lazy"
                className="h-full w-full object-contain transition-all duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2 — scrolls right */}
      <div className="relative mt-6">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-r from-warm-50 to-transparent sm:w-40" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-l from-warm-50 to-transparent sm:w-40" />

        <div className="clients-marquee-right flex w-max items-center gap-10">
          {[...row2, ...row2].map((partner, i) => (
            <div
              key={`r2-${partner.name}-${i}`}
              className="group flex h-20 w-44 shrink-0 items-center justify-center rounded-xl border border-warm-200/80 bg-white px-5 py-3 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-gold-500/30 hover:-translate-y-1"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                loading="lazy"
                className="h-full w-full object-contain transition-all duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

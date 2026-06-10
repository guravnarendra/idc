"use client";

import { company, contact } from "@/data/company";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Our Services", href: "#services" },
      { label: "Projects", href: "#projects" },
      { label: "Awards", href: "#awards" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Interior Construction", href: "#services" },
      { label: "Drylining & Partitioning", href: "#services" },
      { label: "Suspended Ceilings", href: "#services" },
      { label: "Fit Outs", href: "#services" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="relative bg-navy-950 pt-20 pb-8"
    >
      {/* Gold Top Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="group inline-block">
              <img
                src="/images/logo.webp"
                alt={`${company.tradingName} — ${company.legalName}`}
                className="h-10 w-auto brightness-0 invert transition-opacity group-hover:opacity-90"
              />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-warm-400/70">
              {company.tagline}. Over {company.experienceYears} years of
              excellence in interior construction across the UAE and the Middle
              East.
            </p>

            {/* Contact Quick */}
            <div className="mt-6 space-y-3">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2 text-sm text-warm-400/60 transition-colors hover:text-gold-400"
              >
                <Mail size={14} />
                {contact.email}
              </a>
              <a
                href={`tel:${contact.telephone}`}
                className="flex items-center gap-2 text-sm text-warm-400/60 transition-colors hover:text-gold-400"
              >
                <Phone size={14} />
                {contact.telephone}
              </a>
              <div className="flex items-center gap-2 text-sm text-warm-400/60">
                <MapPin size={14} />
                {company.headquarters}
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold tracking-wider uppercase text-warm-300">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-warm-400/60 transition-colors hover:text-gold-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CTA Column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider uppercase text-warm-300">
              Start Your Project
            </h3>
            <p className="text-sm text-warm-400/60">
              Have a project in mind? Let&apos;s discuss how we can bring your
              vision to life.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-copper-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-gold-500/20 transition-all hover:shadow-xl hover:scale-[1.02]"
            >
              Contact Us
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-warm-400/40">
            © {new Date().getFullYear()} {company.legalName}. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-warm-400/40 transition-colors hover:text-gold-400"
            >
              {company.website.replace("https://", "")}
              <ArrowUpRight size={10} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

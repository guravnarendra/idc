"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { contact, company } from "@/data/company";
import { fadeInUp, staggerContainer, slideInLeft, slideInRight, viewportSettings } from "@/lib/animations";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      // In production, wire this to your backend/email API
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-warm-50 py-24 lg:py-32"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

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
            Get In Touch
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            id="contact-heading"
            className="mt-3 font-heading text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl"
          >
            Contact <span className="text-gradient-gold">Us</span>
          </motion.h2>
          <motion.div variants={fadeInUp} className="mx-auto mt-4">
            <div className="section-divider mx-auto" />
          </motion.div>
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-5 max-w-2xl text-navy-700/70"
          >
            Ready to transform your space? Reach out to us — we&apos;d love to
            discuss your next project.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mt-16 grid gap-12 lg:grid-cols-5"
        >
          {/* Contact Form */}
          <motion.div variants={slideInLeft} className="lg:col-span-3">
            {submitted ? (
              <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-12 shadow-sm text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10">
                  <CheckCircle2 size={32} className="text-emerald-500" />
                </div>
                <h3 className="text-xl font-bold text-navy-900">
                  Message Sent!
                </h3>
                <p className="mt-2 text-navy-700/70">
                  Thank you for reaching out. Our team will get back to you
                  within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl bg-white p-8 shadow-sm lg:p-10"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-medium text-navy-900"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className={`w-full rounded-xl border bg-warm-50 px-4 py-3 text-sm text-navy-900 outline-none transition-all focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 ${
                        errors.name ? "border-red-400" : "border-warm-300"
                      }`}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-500" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-medium text-navy-900"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className={`w-full rounded-xl border bg-warm-50 px-4 py-3 text-sm text-navy-900 outline-none transition-all focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 ${
                        errors.email ? "border-red-400" : "border-warm-300"
                      }`}
                      placeholder="you@company.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block text-sm font-medium text-navy-900"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-warm-300 bg-warm-50 px-4 py-3 text-sm text-navy-900 outline-none transition-all focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
                      placeholder="+971 XX XXX XXXX"
                    />
                  </div>

                  {/* Message */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-sm font-medium text-navy-900"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className={`w-full resize-none rounded-xl border bg-warm-50 px-4 py-3 text-sm text-navy-900 outline-none transition-all focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 ${
                        errors.message ? "border-red-400" : "border-warm-300"
                      }`}
                      placeholder="Tell us about your project..."
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-500" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-copper-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-gold-500/20 transition-all hover:shadow-xl hover:shadow-gold-500/30 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Send Message
                  <Send size={16} />
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            variants={slideInRight}
            className="flex flex-col gap-6 lg:col-span-2"
          >
            {/* Quick Contact */}
            <div className="rounded-2xl bg-navy-900 p-8 text-white">
              <h3 className="mb-6 font-heading text-lg font-bold">
                Quick Contact
              </h3>

              <div className="space-y-5">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 text-warm-300 transition-colors hover:text-gold-400"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-warm-400">Email</div>
                    <div className="text-sm font-medium">{contact.email}</div>
                  </div>
                </a>

                <a
                  href={`tel:${contact.telephone}`}
                  className="flex items-center gap-3 text-warm-300 transition-colors hover:text-gold-400"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-warm-400">Telephone</div>
                    <div className="text-sm font-medium">
                      {contact.telephone}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3 text-warm-300">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Clock size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-warm-400">Working Hours</div>
                    <div className="text-sm font-medium">
                      {contact.workingHours.days}
                    </div>
                    <div className="text-xs text-warm-400">
                      {contact.workingHours.hours}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Locations */}
            {contact.offices.map((office) => (
              <div
                key={office.city}
                className="rounded-2xl border border-warm-200 bg-white p-6 transition-all hover:shadow-md hover:border-gold-500/20"
              >
                <div className="mb-3 flex items-center gap-2">
                  <Building2 size={16} className="text-gold-600" />
                  <h4 className="text-sm font-bold text-navy-900">
                    {office.city} — {office.type}
                  </h4>
                </div>
                <div className="flex items-start gap-2 text-sm text-navy-700/70">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-gold-500" />
                  <div>
                    <div>{office.addressLine1}</div>
                    <div>{office.addressLine2}</div>
                    <div>
                      {office.street}, {office.cityCountry}
                    </div>
                    <div className="mt-1 text-xs text-navy-600/50">
                      P.O. Box: {office.poBox}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

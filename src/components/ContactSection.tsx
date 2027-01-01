"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeader } from "@/components/SectionHeader";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_AR } from "@/data/translations";

export function ContactSection() {
  const { isRtl } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setNotice(`Email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setNotice(
      isRtl
        ? UI_AR.contact.sentNotice
        : "Opening your default email client with your message pre-filled. You can also copy my email address directly."
    );
  };

  return (
    <section id="contact" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={isRtl ? UI_AR.contact.eyebrow : "Get In Touch"}
          titleLead={isRtl ? UI_AR.contact.titleLead : "Let's"}
          titleAccent={isRtl ? UI_AR.contact.titleAccent : "Connect"}
          subtitle={
            isRtl
              ? UI_AR.contact.subtitle
              : "Open to full-stack, backend, desktop, and mobile software engineering roles as well as technical collaborations."
          }
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Verified Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="surface-card surface-card-hover flex items-center justify-between gap-3 rounded-2xl p-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex min-w-0 items-center gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0d6e57]/70 bg-[#00392C]/65 text-[#45bfa0]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-400">
                    {isRtl ? UI_AR.contact.emailLabel : "Email"}
                  </div>
                  <div dir="ltr" className="truncate text-sm font-semibold text-white">
                    {PROFILE.email}
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-[#0f755d] hover:text-[#67d4b7]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#45bfa0]" />
                    {isRtl ? UI_AR.contact.copiedBtn : "Copied"}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {isRtl ? UI_AR.contact.copyBtn : "Copy"}
                  </>
                )}
              </button>
            </div>

            {/* GitHub Card */}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card surface-card-hover flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0d6e57]/70 bg-[#00392C]/65 text-[#45bfa0]">
                <Github className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-400">GitHub</div>
                <div dir="ltr" className="truncate text-sm font-semibold text-white">
                  {PROFILE.githubHandle}
                </div>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card surface-card-hover flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0d6e57]/70 bg-[#00392C]/65 text-[#45bfa0]">
                <Linkedin className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-400">
                  {isRtl ? UI_AR.contact.linkedinLabel : "LinkedIn"}
                </div>
                <div dir="ltr" className="truncate text-sm font-semibold text-white">
                  {PROFILE.linkedinHandle}
                </div>
              </div>
            </a>

            {/* Phone Card */}
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="surface-card surface-card-hover flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0d6e57]/70 bg-[#00392C]/65 text-[#45bfa0]">
                <Phone className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-400">
                  {isRtl ? UI_AR.contact.phoneLabel : "Phone"}
                </div>
                <div
                  dir="ltr"
                  className="font-mono-num truncate text-sm font-semibold text-white"
                >
                  {PROFILE.phone}
                </div>
              </div>
            </a>

            {/* Location & Availability Card */}
            <div className="surface-card rounded-2xl p-5">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200">
                  <MapPin className="h-5 w-5 text-[#45bfa0]" />
                </span>
                <div>
                  <div className="text-xs font-medium text-slate-400">
                    {isRtl ? UI_AR.contact.locationLabel : "Location & Status"}
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {isRtl ? UI_AR.contact.locationValue : PROFILE.location}
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <Clock className="h-3.5 w-3.5 text-[#2ea384]" />
                    <span>{isRtl ? UI_AR.contact.timezone : PROFILE.timezone}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {isRtl
                      ? UI_AR.contact.availabilityNote
                      : "Available for on-site, hybrid (Amman), and remote software engineering opportunities."}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Direct Email Composer Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-white">
              {isRtl ? UI_AR.contact.formHeading : "Send a Message"}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {isRtl
                ? UI_AR.contact.formSubtitle
                : "Fill out the quick form below to compose a pre-addressed email directly to"}{" "}
              <span dir="ltr" className="font-mono text-slate-200">
                {PROFILE.email}
              </span>
              .
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    {isRtl ? UI_AR.contact.nameLabel : "Your Name"}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isRtl ? UI_AR.contact.namePlaceholder : "Alex Morgan"}
                    className="w-full rounded-xl border border-white/10 bg-[#090a0d] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#0f755d]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    {isRtl ? UI_AR.contact.emailInputLabel : "Your Email"}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={
                      isRtl ? UI_AR.contact.emailPlaceholder : "alex@company.com"
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#090a0d] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#0f755d]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  {isRtl ? UI_AR.contact.subjectLabel : "Subject"}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={
                    isRtl
                      ? UI_AR.contact.subjectPlaceholder
                      : "Full-Stack Engineering Opportunity / Project Discussion"
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#090a0d] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#0f755d]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  {isRtl ? UI_AR.contact.messageLabel : "Message"}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isRtl
                      ? UI_AR.contact.messagePlaceholder
                      : "Tell me about the role, team, or technical problem you're working on..."
                  }
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#090a0d] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#0f755d]"
                />
              </div>

              {notice && (
                <div className="rounded-xl border border-[#0f755d]/70 bg-[#00392C]/55 px-4 py-3 text-xs text-[#7ee2c6]">
                  {notice}
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0f755d]/75 bg-[#00392C] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#1c997a] hover:bg-[#004d3b] hover:shadow-[0_0_28px_rgba(0,57,44,0.85)]"
              >
                <Send className="h-4 w-4" />
                {isRtl ? UI_AR.contact.submitBtn : "Compose Email"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

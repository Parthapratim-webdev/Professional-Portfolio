import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

function LeetCodeBadgeIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

const CONTACT_ICONS = {
  github: Github,
  linkedin: Linkedin,
  leetcode: LeetCodeBadgeIcon,
  email: Mail,
};

export default function Contact({ onPlaceholderClick }) {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const emailEntry = SOCIAL_LINKS.find((s) => s.id === 'email');

  const handleCopyEmail = () => {
    const emailText = emailEntry?.url?.replace(/^mailto:/, '') || emailEntry?.handle || '';
    if (navigator.clipboard && emailText) {
      navigator.clipboard.writeText(emailText).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleChannelClick = (e, item) => {
    if (!item.url) {
      e.preventDefault();
      onPlaceholderClick({
        title: `${item.label} Connection`,
        message: `Your ${item.label} card is styled and ready. Add your real ${item.label} link to connect visitors directly.`,
        hint: item.placeholderHint,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;

    if (emailEntry?.url) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
      );
      window.location.href = `${emailEntry.url}?subject=${subject}&body=${body}`;
    }

    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="GitHub & Professional Connect"
          title="Let's Build Something"
          highlight="Extraordinary."
          description={PERSONAL_INFO.ctaQuote}
          align="center"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Professional Connect Cards */}
          <div className="space-y-4 lg:col-span-6">
            <div className="glass-panel rounded-3xl border border-[#FF5A1F]/25 p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-[#FF5A1F]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Direct Channels
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold italic uppercase tracking-wide text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0D0705] px-4 py-2 text-xs font-medium text-[#FAF5F2] transition-colors hover:border-[#FF5A1F]/60 hover:text-[#FDBA74]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = CONTACT_ICONS[item.id] || Code2;
                  return (
                    <a
                      key={item.id}
                      href={item.url || '#contact'}
                      target={item.url ? '_blank' : undefined}
                      rel={item.url ? 'noopener noreferrer' : undefined}
                      onClick={(e) => handleChannelClick(e, item)}
                      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0D0705]/80 p-4 transition-all hover:-translate-y-0.5 hover:border-[#FF5A1F]/55 hover:shadow-[0_12px_30px_-14px_rgba(255,90,31,0.45)]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#1B0E08] text-[#FF5A1F] transition-transform group-hover:scale-105">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold text-white">
                            {item.label}
                          </p>
                          <p className="truncate font-mono-code text-[11px] text-[#B8A398]">
                            {item.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8F7A70] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5A1F]" />
                    </a>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-[#0D0705]/70 p-4">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[#FDBA74]">
                  Availability Status
                </p>
                <p className="mt-1 text-sm font-medium text-[#E5D8D1]">
                  {PERSONAL_INFO.availabilityBadge} — Open to Full Stack, SDE Internships, and
                  collaborative engineering builds.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Message Composer */}
          <div className="lg:col-span-6">
            <TiltCard
              maxTilt={4}
              className="glass-panel rounded-3xl border border-white/10 p-6 sm:p-8"
            >
              <h3 className="font-display text-2xl font-bold text-white">
                Start a Conversation
              </h3>
              <p className="mt-1.5 text-sm text-[#B8A398]">
                Drop a quick note regarding internships, projects, or engineering collaborations.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono-code text-xs uppercase tracking-wider text-[#E5D8D1]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Enter your name"
                    className="w-full rounded-2xl border border-white/10 bg-[#0D0705]/90 px-4 py-3 text-sm text-white placeholder-[#78655C] transition-colors focus:border-[#FF5A1F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono-code text-xs uppercase tracking-wider text-[#E5D8D1]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-white/10 bg-[#0D0705]/90 px-4 py-3 text-sm text-white placeholder-[#78655C] transition-colors focus:border-[#FF5A1F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono-code text-xs uppercase tracking-wider text-[#E5D8D1]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    placeholder="Tell me about your idea, role, or project..."
                    className="w-full resize-none rounded-2xl border border-white/10 bg-[#0D0705]/90 px-4 py-3 text-sm text-white placeholder-[#78655C] transition-colors focus:border-[#FF5A1F] focus:outline-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#EA580C] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-10px_rgba(255,90,31,0.75)] transition-all hover:shadow-[0_16px_40px_-10px_rgba(251,146,60,0.65)]"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </motion.button>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300"
                  >
                    {emailEntry?.url ? (
                      <>
                        Message prepared! Launching your mail client to reach{' '}
                        <span className="font-semibold text-emerald-200">
                          {emailEntry.handle}
                        </span>
                        .
                      </>
                    ) : (
                      <>
                        Message prepared! Configure your live <code>mailto:</code> address in{' '}
                        <code>src/data/portfolioData.js</code> to launch your mail client
                        automatically.
                      </>
                    )}
                  </motion.div>
                )}
              </form>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}

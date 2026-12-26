"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Video,
  Wand2,
  Download,
  Play,
  Share2,
  CheckCircle2,
  ArrowRight,
  Zap,
  Shield,
  Globe,
} from "lucide-react";
import YearSpan from "@/components/YearSpan";

const PLANS = [
  {
    name: "Starter",
    price: "$0",
    period: "/month",
    features: ["3 videos / month", "720p export", "Watermarked"],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    features: ["20 videos / month", "1080p export", "No watermark", "Priority support"],
    cta: "Get Pro",
    highlighted: true,
  },
  {
    name: "Business",
    price: "$99",
    period: "/month",
    features: ["Unlimited videos", "4K export", "API access", "Custom branding", "Team seats"],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const STATS = [
  { label: "Short drama downloads", value: "2.3B", period: "2025" },
  { label: "Downloads", value: "850M", period: "Q1 2026" },
];

const FEATURES = [
  { icon: Wand2, title: "AI-powered clipping", desc: "Automatically finds the most engaging moments in any long-form video." },
  { icon: Globe, title: "Multi-platform export", desc: "Format and resize for TikTok, Reels, and Shorts in one click." },
  { icon: Shield, title: "Brand-safe captions", desc: "Auto-generated captions, titles, and hashtags that match your voice." },
  { icon: Zap, title: "Lightning fast", desc: "Process hours of video in minutes with our optimized AI pipeline." },
];

function MotionDiv({ children, className = "", ...props }: { children: React.ReactNode; className?: string; [key: string]: any }) {
  return (
    <motion.div className={className} {...props}>
      {children}
    </motion.div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-fuchsia">
              <Video className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-zinc-900 dark:text-white">Repostr</span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            {[
              { label: "Features", href: "/#how-it-works" },
              { label: "Pricing", href: "/pricing" },
              { label: "Dashboard", href: "/dashboard" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-zinc-600 transition hover:text-fuchsia-600 dark:text-zinc-300"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <Link href="/login" className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
              Sign in
            </Link>
            <Link
              href="/signup"
              className="rounded-xl gradient-fuchsia px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/25"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
        <div className="blob-bg bg-fuchsia-300/50 w-96 h-96 -top-20 left-10" />
        <div className="blob-bg bg-pink-400/40 w-72 h-72 top-40 right-0" />
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mx-auto max-w-3xl text-center"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-fuchsia-100 px-3 py-1 text-xs font-semibold text-fuchsia-700 dark:bg-fuchsia-950/60 dark:text-fuchsia-300"
          >
            <Wand2 className="h-3.5 w-3.5" />
            AI Content Creation
          </motion.span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
            One long-form video → a week of short-form clips,{" "}
            <span className="bg-gradient-to-r from-fuchsia-600 to-pink-600 bg-clip-text text-transparent">
              in your voice
            </span>
            , ready to post
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-300">
            Repostr turns your podcasts, webinars, and long videos into scroll-stopping
            TikTok, Reel, and Short clips — complete with captions, titles, and hashtags.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl gradient-fuchsia px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-fuchsia-500/25 hover:shadow-2xl hover:shadow-fuchsia-500/35 transition"
            >
              <Wand2 className="h-5 w-5" />
              Start Repurposing
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-8 py-3.5 text-base font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
              <Play className="h-5 w-5" />
              Watch Demo
            </button>
          </div>
        </MotionDiv>

        {/* Demo box */}
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="relative z-10 mx-auto mt-16 max-w-4xl"
        >
          <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl sm:p-8">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-yellow-500" />
              <span className="h-3 w-3 rounded-full bg-green-500" />
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Input
                </p>
                <div className="mt-2 flex items-center gap-3 rounded-xl bg-zinc-800/60 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-fuchsia">
                    <Play className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-100">YouTube Podcast</p>
                    <p className="text-xs text-zinc-400">45 min</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Output
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 rounded-xl bg-zinc-800/60 px-3 py-2"
                    >
                      <div className="flex h-8 w-10 items-center justify-center rounded-lg gradient-fuchsia-soft">
                        <Play className="h-3 w-3 text-fuchsia-600" />
                      </div>
                      <span className="text-xs font-medium text-zinc-300">15s-90s</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Share2 className="h-3.5 w-3.5" /> Captions
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Share2 className="h-3.5 w-3.5" /> Titles
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Wand2 className="h-3.5 w-3.5" /> Hashtags
              </span>
            </div>
          </div>
        </MotionDiv>
      </section>

      {/* Supported platforms */}
      <section className="border-y border-zinc-100 bg-fuchsia-50/60 dark:border-zinc-800 dark:bg-fuchsia-950/20">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-zinc-500 dark:text-zinc-400">Export directly to</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-8 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            {["TikTok", "Instagram Reels", "YouTube Shorts"].map((p) => (
              <span key={p} className="flex items-center gap-2">
                <Share2 className="h-4 w-4 text-fuchsia-500" /> {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-white dark:bg-zinc-950 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-8">
            Loved by creators on
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-50 dark:opacity-70">
            {['YouTube', 'TikTok', 'Instagram', 'Twitter', 'LinkedIn', 'Snapchat'].map((brand) => (
              <span key={brand} className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
                {brand}
              </span>
            ))}
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {[
              {
                quote: 'Repostr saves me 10+ hours a week. I upload one video and get a full week of content for all platforms.',
                author: 'Emma Rodriguez',
                role: 'YouTube Creator, 250K subs',
              },
              {
                quote: 'The AI clips are surprisingly good. It finds the most viral moments better than I could editing manually.',
                author: 'James Chen',
                role: 'TikTok Creator, 1.2M followers',
              },
              {
                quote: 'Game changer for our agency. We repurpose client content across 5 platforms in minutes, not hours.',
                author: 'Sarah Miller',
                role: 'Social Media Agency Owner',
              },
            ].map((t, i) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-3xl border border-zinc-200 bg-white p-6 transition hover:border-fuchsia-300 hover:shadow-xl hover:shadow-fuchsia-500/5 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-fuchsia-700"
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="h-4 w-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">"{t.quote}"</p>
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-white">{t.author}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-2">
              850M+ <span className="text-fuchsia-600 dark:text-fuchsia-400">clips downloaded</span>
            </p>
            <p className="text-zinc-600 dark:text-zinc-300">Trusted by creators and brands worldwide</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">Why creators choose Repostr</h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">
            Everything you need to turn long-form into short-form, without the editing headache.
          </p>
        </MotionDiv>
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group rounded-3xl border border-zinc-200 bg-white p-8 transition hover:border-fuchsia-300 hover:shadow-xl hover:shadow-fuchsia-500/5 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-fuchsia-700"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl gradient-fuchsia">
                <Icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-zinc-900 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">How it works</h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">Three steps. Zero video editing skills required.</p>
        </MotionDiv>
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {[
            { step: "1", title: "Paste URL or upload", desc: "Drop a YouTube or Vimeo link, or upload your video file directly.", icon: Share2 },
            { step: "2", title: "AI finds best moments", desc: "Our model watches every frame and identifies the most engaging segments.", icon: Wand2 },
            { step: "3", title: "Export ready-to-post clips", desc: "Get captions, titles, and hashtags — formatted for each platform.", icon: Download },
          ].map(({ step, title, desc, icon: Icon }, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative flex flex-col items-center rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-sm transition hover:shadow-lg hover:border-fuchsia-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-fuchsia-700"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-fuchsia text-white text-lg font-bold">
                {step}
              </div>
              <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-xl gradient-fuchsia-soft">
                <Icon className="h-5 w-5 text-fuchsia-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-bold text-white">Short-form is booming</h2>
            <p className="mt-4 text-lg text-zinc-400">The data backs the shift. Creators and brands are doubling down on short-form.</p>
          </MotionDiv>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {STATS.map(({ label, value, period }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-3xl border border-zinc-800 bg-zinc-800/50 p-8 text-center"
              >
                <p className="text-4xl font-bold bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent">{value}</p>
                <p className="mt-1 text-sm text-zinc-400">{label}</p>
                <p className="text-xs text-zinc-500">{period}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">Simple pricing</h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">Start free. Upgrade when you&apos;re ready.</p>
        </MotionDiv>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`rounded-3xl border p-8 transition ${
                plan.highlighted
                  ? "border-fuchsia-500 bg-white shadow-2xl shadow-fuchsia-500/10 dark:border-fuchsia-600 dark:bg-zinc-900"
                  : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
              }`}
            >
              {plan.highlighted && (
                <div className="mb-4 inline-block rounded-full gradient-fuchsia px-3 py-0.5 text-xs font-semibold text-white shadow-lg">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-zinc-900 dark:text-white">{plan.price}</span>
                <span className="text-sm text-zinc-500">{plan.period}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-fuchsia-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.highlighted ? "/signup" : "/pricing"}
                className={`mt-8 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  plan.highlighted
                    ? "gradient-fuchsia text-white shadow-lg shadow-fuchsia-500/25"
                    : "border border-zinc-300 text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-800"
                }`}
              >
                {plan.highlighted && <Zap className="h-4 w-4" />}
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/pricing"
            className="text-sm font-semibold text-fuchsia-600 hover:text-fuchsia-500"
          >
            View all plans →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-3xl gradient-fuchsia p-12 text-center shadow-2xl shadow-fuchsia-500/20"
        >
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready to repurpose your content?</h2>
          <p className="mt-4 text-lg text-white/80">Start free. No credit card required.</p>
          <Link
            href="/signup"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-fuchsia-700 shadow-lg hover:shadow-xl transition"
          >
            <Wand2 className="h-5 w-5" />
            Get Started Free
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 dark:border-zinc-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md gradient-fuchsia">
              <Video className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold text-zinc-900 dark:text-white">Repostr</span>
          </div>
          <p className="text-sm text-zinc-400">
            <YearSpan />
          </p>
          <div className="flex items-center gap-6 text-sm text-zinc-500">
            <Link href="#" className="hover:text-fuchsia-600 dark:hover:text-fuchsia-400">Privacy</Link>
            <Link href="#" className="hover:text-fuchsia-600 dark:hover:text-fuchsia-400">Terms</Link>
            <Link href="#" className="hover:text-fuchsia-600 dark:hover:text-fuchsia-400">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

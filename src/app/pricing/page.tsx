"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, Video, Wand2 } from "lucide-react";

const PLANS = [
  {
    name: "Starter",
    price: "$0",
    period: "/month",
    description: "For casual creators getting started.",
    features: ["3 videos / month", "720p export", "Watermarked clips", "Basic support"],
    cta: "Start Free",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For creators who post regularly.",
    features: ["20 videos / month", "1080p export", "No watermark", "Priority support", "Custom titles & hashtags"],
    cta: "Start Pro",
    href: "/signup",
    highlighted: true,
  },
  {
    name: "Business",
    price: "$99",
    period: "/month",
    description: "For teams and agencies at scale.",
    features: ["Unlimited videos", "4K export", "API access", "Custom branding", "Team seats", "Dedicated support"],
    cta: "Start Business",
    href: "/signup",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-fuchsia-50/50 to-white dark:from-fuchsia-950/30 dark:to-zinc-950">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 pt-28 pb-12 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            Simple, transparent{" "}
            <span className="bg-gradient-to-r from-fuchsia-600 to-pink-600 bg-clip-text text-transparent">
              pricing
            </span>
          </h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">
            Start free. Upgrade when you&apos;re ready. No surprises.
          </p>
        </motion.div>
      </section>

      {/* Cards */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className={`relative flex flex-col rounded-3xl p-8 transition ${
                plan.highlighted
                  ? "border-2 border-fuchsia-500 bg-white shadow-2xl shadow-fuchsia-500/10 dark:border-fuchsia-600 dark:bg-zinc-900"
                  : "border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full gradient-fuchsia px-3 py-0.5 text-xs font-semibold text-white shadow-lg">
                  MOST POPULAR
                </div>
              )}
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {plan.description}
                </p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-zinc-900 dark:text-white">
                  {plan.price}
                </span>
                <span className="text-sm text-zinc-500">{plan.period}</span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-fuchsia-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.href}
                className={`mt-8 flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${
                  plan.highlighted
                    ? "gradient-fuchsia text-white shadow-lg shadow-fuchsia-500/25 hover:shadow-xl"
                    : "border border-zinc-300 text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-800"
                }`}
              >
                {plan.highlighted && <Wand2 className="h-4 w-4" />}
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 max-w-2xl rounded-3xl glass-card p-8 text-center"
        >
          <Video className="mx-auto mb-3 h-10 w-10 text-fuchsia-500" />
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Questions?
          </h3>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            We&apos;re here to help you pick the right plan. Reach out anytime.
          </p>
          <Link
            href="#"
            className="mt-4 inline-block rounded-xl gradient-fuchsia px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-fuchsia-500/20"
          >
            Contact Sales
          </Link>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 bg-white dark:bg-zinc-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              Frequently asked questions
            </h2>
            <p className="text-zinc-600 dark:text-zinc-300">
              Everything you need to know about Repostr pricing and plans.
            </p>
          </div>
          <div className="space-y-4">
            {[
              { q: 'Can I switch plans later?', a: 'Yes, upgrade or downgrade anytime. Changes take effect immediately and we prorate the difference automatically.' },
              { q: 'What video formats do you support?', a: 'We support MP4, MOV, AVI, and direct links from YouTube, Vimeo, and most major platforms.' },
              { q: 'Is there a free trial?', a: 'Yes — the Starter plan is free forever with 3 videos per month. No credit card required.' },
              { q: 'Can I cancel anytime?', a: 'Absolutely. Cancel with one click from your account settings. No penalties, no hoops.' },
              { q: 'Do you offer refunds?', a: '30-day money-back guarantee. No questions asked.' },
            ].map((item) => (
              <div key={item.q} className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="font-semibold text-zinc-900 dark:text-white mb-2">{item.q}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

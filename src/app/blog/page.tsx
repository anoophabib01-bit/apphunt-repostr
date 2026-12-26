'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, ArrowRight, Wand2 } from 'lucide-react'

const posts = [
  {
    title: 'How to repurpose one video into a week of social content',
    excerpt: 'The complete workflow for turning a single 45-minute podcast into 7 days of TikTok, Reels, and Shorts content.',
    date: 'Dec 14, 2025',
    readTime: '6 min read',
    tag: 'Tutorials',
  },
  {
    title: 'Short-form video trends to watch in 2026',
    excerpt: 'From AI captions to vertical-first storytelling — the formats and styles that will dominate next year.',
    date: 'Dec 6, 2025',
    readTime: '5 min read',
    tag: 'Trends',
  },
  {
    title: 'How Repostr\'s AI finds the most viral moments',
    excerpt: 'We break down our clip-selection model: how it watches every frame, scores engagement, and surfaces the best moments.',
    date: 'Nov 24, 2025',
    readTime: '7 min read',
    tag: 'Engineering',
  },
  {
    title: 'Repostr is now in public beta — here\'s what\'s new',
    excerpt: 'We added multi-platform export, improved clip accuracy, and launched our new Business plan with API access.',
    date: 'Nov 12, 2025',
    readTime: '3 min read',
    tag: 'Changelog',
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 overflow-hidden">
      {/* Header */}
      <section className="relative pt-32 pb-16 sm:pb-24">
        <div className="blob-bg bg-fuchsia-300/50 w-96 h-96 -top-20 left-10" />
        <div className="blob-bg bg-pink-400/40 w-72 h-72 top-40 right-0" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-fuchsia-100 px-3 py-1 text-xs font-semibold text-fuchsia-700 dark:bg-fuchsia-950/60 dark:text-fuchsia-300">
              <Wand2 className="h-3.5 w-3.5" />
              Blog & Updates
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
              The latest from <span className="bg-gradient-to-r from-fuchsia-600 to-pink-600 bg-clip-text text-transparent">Repostr</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-300">
              Creator tips, product updates, and stories from the team building the future of video repurposing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Posts */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {posts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-3xl border border-zinc-200 bg-white p-6 transition hover:border-fuchsia-300 hover:shadow-xl hover:shadow-fuchsia-500/5 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-fuchsia-700 cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-semibold text-fuchsia-700 dark:text-fuchsia-400 uppercase tracking-wider bg-fuchsia-50 dark:bg-fuchsia-950/60 px-3 py-1 rounded-full">
                    {post.tag}
                  </span>
                  <span className="text-xs text-zinc-400 flex items-center gap-1">
                    <Calendar size={12} />
                    {post.date}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3 group-hover:text-fuchsia-600 transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 text-sm font-medium text-fuchsia-600 dark:text-fuchsia-400">
                  Read more <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

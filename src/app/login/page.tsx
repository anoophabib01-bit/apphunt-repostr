"use client";

"use client";

import { Suspense } from "react";
import { createClient } from "@supabase/supabase-js";
import { motion } from "framer-motion";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      {/* Left panel — brand */}
      <div className="hidden lg:flex lg:w-1/2 gradient-fuchsia flex-col items-center justify-center p-12 text-white relative overflow-hidden">
        <div className="blob-bg bg-white/40 w-72 h-72 -top-10 -left-10" />
        <div className="blob-bg bg-pink-400/40 w-56 h-56 bottom-10 right-10" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-md text-center"
        >
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
            <svg
              className="h-8 w-8 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold">Welcome back</h1>
          <p className="mt-3 text-white/80">
            Sign in to Repostr and keep creating scroll-stopping clips.
          </p>
        </motion.div>
      </div>

      {/* Right panel — form */}
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-12">
        <div className="mx-auto w-full max-w-sm">
          <div className="lg:hidden mb-8 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-fuchsia">
              <svg
                className="h-5 w-5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </div>
            <span className="text-xl font-bold text-fuchsia-700 dark:text-fuchsia-300">
              Repostr
            </span>
          </div>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Or{" "}
            <a
              href="/signup"
              className="font-semibold text-fuchsia-600 hover:text-fuchsia-500"
            >
              start a free trial
            </a>
          </p>

          <Suspense fallback={<div className="mt-8" />}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

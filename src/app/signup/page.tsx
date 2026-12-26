"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import SignupForm from "./SignupForm";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen">
      {/* Left — brand */}
      <div className="hidden lg:flex lg:w-1/2 gradient-fuchsia flex-col items-center justify-center p-12 text-white relative overflow-hidden">
        <div className="blob-bg bg-white/30 w-80 h-80 -bottom-10 -left-10" />
        <div className="blob-bg bg-pink-400/40 w-64 h-64 top-20 right-10" />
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
          <h1 className="text-3xl font-bold">Start creating for free</h1>
          <p className="mt-3 text-white/80">
            Join thousands of creators turning long-form into short-form clips.
          </p>
        </motion.div>
      </div>

      {/* Right — form */}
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
            Create your account
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Already have an account?{" "}
            <a
              href="/login"
              className="font-semibold text-fuchsia-600 hover:text-fuchsia-500"
            >
              Sign in
            </a>
          </p>

          <Suspense fallback={<div className="mt-8" />}>
            <SignupForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

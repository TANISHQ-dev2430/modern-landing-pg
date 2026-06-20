"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => {
      setEmail("");
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section className="py-24 relative overflow-hidden bg-black/20">
      {/* Huge central glowing circle mask */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-indigo-650/10 bg-indigo-650 bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none -z-10 animate-pulse-slow" />

      <div className="container mx-auto px-4 max-w-5xl">
        <div className="glass-panel-glow rounded-3xl p-8 sm:p-12 md:p-16 flex flex-col items-center text-center relative overflow-hidden shadow-2xl">
          {/* Decorative side mesh */}
          <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-cyan-500/5 rounded-full blur-[60px]" />
          <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-purple-500/5 rounded-full blur-[60px]" />

          {/* Heading Icon */}
          <motion.div
            animate={{ rotate: [0, 10, 0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6 border border-indigo-500/20"
          >
            <Sparkles className="w-6 h-6 text-indigo-400" />
          </motion.div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-gradient mb-4">
            Unlock ambient design layouts
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mb-10">
            Join thousands of modern frontend engineers and UI designers creating developer-ready workspaces automatically. No card required.
          </p>

          {/* Submit form */}
          <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col sm:flex-row gap-3 items-stretch">
            <input
              type="email"
              placeholder="Enter your work email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-5 py-3.5 rounded-xl bg-black/40 border border-white/10 text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all"
              required
            />
            <button
              type="submit"
              disabled={submitted}
              className={`px-6 py-3.5 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                submitted
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-950 hover:-translate-y-0.5"
              }`}
            >
              {submitted ? (
                "Access Granted"
              ) : (
                <>
                  Get Started Free
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
          
          <div className="mt-4 text-[10px] text-slate-500 font-mono">
            Free forever tier includes 3 active workspaces. Cancel anytime.
          </div>
        </div>
      </div>
    </section>
  );
}

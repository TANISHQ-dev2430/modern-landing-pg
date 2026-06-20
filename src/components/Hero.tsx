"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Play, Sparkles, Layout, Layers, Shield } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse tilt variables for mockup card
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-24 overflow-hidden ambient-grid">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none -z-10" />

      {/* Decorative Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[90px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 max-w-7xl flex flex-col items-center text-center">
        {/* Intro Pill Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
          <span className="font-medium text-slate-200">Introducing Aether Canvas v2.0</span>
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
        </motion.div>

        {/* Hero Headings */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight max-w-4xl text-gradient leading-[1.1] mb-6"
        >
          Ambient design workflows <br className="hidden sm:inline" />
          <span className="text-gradient-purple">for modern product teams</span>
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-10"
        >
          An intelligence-driven collaboration canvas. Generate layout assets instantly, organize design tokens visually, and export production-ready React code.
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mb-20"
        >
          <a
            href="#playground"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-950 font-medium px-8 py-3.5 rounded-full transition-all duration-200 shadow-xl shadow-white/5 hover:-translate-y-0.5"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#playground"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full glass-panel hover:bg-white/5 text-slate-200 font-medium px-8 py-3.5 transition-all duration-200 border border-white/10 hover:border-white/20"
          >
            <Play className="w-4 h-4 fill-current text-indigo-400" />
            Watch Demo
          </a>
        </motion.div>

        {/* 3D Dashboard Mockup Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            perspective: 2000,
          }}
          className="relative w-full max-w-5xl aspect-[16/10] sm:aspect-[16/9] rounded-2xl cursor-pointer pointer-events-auto"
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            className="w-full h-full rounded-2xl glass-panel-glow p-3 sm:p-4 md:p-6 overflow-hidden transition-shadow duration-300 hover:shadow-indigo-500/10"
          >
            {/* Inner Dashboard Layout Mockup */}
            <div className="w-full h-full rounded-xl bg-zinc-950/70 border border-white/5 overflow-hidden flex flex-col relative">
              {/* Dashboard Topbar */}
              <div className="h-12 border-b border-white/5 px-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  <span className="text-xs text-slate-500 font-mono ml-4">aether-workspace-v2.ae</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-6 w-16 bg-white/5 rounded-md" />
                  <span className="h-6 w-20 bg-indigo-600/30 border border-indigo-500/30 rounded-md" />
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <div className="w-16 sm:w-44 border-r border-white/5 p-3 flex flex-col gap-2">
                  <div className="h-8 bg-white/5 rounded-md flex items-center gap-2 px-2">
                    <Layout className="w-4 h-4 text-indigo-400" />
                    <span className="hidden sm:inline text-xs text-slate-300">Canvas</span>
                  </div>
                  <div className="h-8 hover:bg-white/5 rounded-md flex items-center gap-2 px-2 transition-colors">
                    <Layers className="w-4 h-4 text-slate-500" />
                    <span className="hidden sm:inline text-xs text-slate-400">Assets</span>
                  </div>
                  <div className="h-8 hover:bg-white/5 rounded-md flex items-center gap-2 px-2 transition-colors">
                    <Shield className="w-4 h-4 text-slate-500" />
                    <span className="hidden sm:inline text-xs text-slate-400">Settings</span>
                  </div>
                </div>

                {/* Workspace Canvas (Center Preview) */}
                <div className="flex-1 bg-black/40 p-4 sm:p-6 flex flex-col gap-6 relative">
                  {/* Floating Animated UI Layers */}
                  <div className="absolute top-10 right-10 w-44 h-32 glass-panel rounded-lg p-3 shadow-2xl border border-white/10 hidden md:block animate-float">
                    <div className="text-[10px] text-slate-400 font-mono mb-2">PROPERTIES</div>
                    <div className="space-y-2">
                      <div className="h-1.5 w-full bg-white/5 rounded" />
                      <div className="h-1.5 w-4/5 bg-white/5 rounded" />
                      <div className="h-3 w-1/2 bg-indigo-600/50 rounded mt-2 border border-indigo-500/30" />
                    </div>
                  </div>

                  {/* Canvas Main Item */}
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-white/5 rounded-xl">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4 border border-indigo-500/20">
                      <Sparkles className="w-6 h-6 text-indigo-400" />
                    </div>
                    <h3 className="text-slate-200 text-sm font-semibold mb-1">Canvas is ready for design input</h3>
                    <p className="text-slate-400 text-xs max-w-sm">Press CMD + K to start generating components or drag asset libraries.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

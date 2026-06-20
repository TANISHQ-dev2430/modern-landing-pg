"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout, Palette, Sparkles, Check, Play } from "lucide-react";

type LayoutType = "hero" | "grid" | "pricing";
type AccentColor = "indigo" | "cyan" | "pink";

export default function InteractivePlayground() {
  const [activeLayout, setActiveLayout] = useState<LayoutType>("hero");
  const [accent, setAccent] = useState<AccentColor>("indigo");

  const colors = {
    indigo: { bg: "bg-indigo-500", text: "text-indigo-400", border: "border-indigo-500/30", textBg: "bg-indigo-500/10" },
    cyan: { bg: "bg-cyan-500", text: "text-cyan-400", border: "border-cyan-500/30", textBg: "bg-cyan-500/10" },
    pink: { bg: "bg-pink-500", text: "text-pink-400", border: "border-pink-500/30", textBg: "bg-pink-500/10" },
  };

  return (
    <section id="playground" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-900/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient mb-4">
            Try Aether Editor in real-time
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Configure layout templates and toggle design theme tokens. See how the ambient layout canvas transitions between states smoothly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Panel (Left) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Control Group 1: Layout Selection */}
            <div className="glass-panel rounded-2xl p-6 flex flex-col gap-4">
              <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                <Layout className="w-4 h-4 text-indigo-400" />
                Select Template
              </h3>
              <div className="flex flex-col gap-2">
                {(["hero", "grid", "pricing"] as LayoutType[]).map((layout) => (
                  <button
                    key={layout}
                    onClick={() => setActiveLayout(layout)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200 capitalize text-left ${
                      activeLayout === layout
                        ? "bg-white/5 border-white/10 text-slate-100 shadow-md"
                        : "bg-transparent border-transparent hover:border-white/5 text-slate-450 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {layout === "hero" && "Hero Section"}
                    {layout === "grid" && "Bento Features"}
                    {layout === "pricing" && "Pricing Matrix"}
                    {activeLayout === layout && (
                      <motion.div layoutId="active-indicator" className="w-1.5 h-1.5 rounded-full bg-indigo-450 bg-indigo-500" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Control Group 2: Accent Selection */}
            <div className="glass-panel rounded-2xl p-6 flex flex-col gap-4">
              <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                <Palette className="w-4 h-4 text-indigo-400" />
                Color Accent Theme
              </h3>
              <div className="flex items-center gap-3">
                {(["indigo", "cyan", "pink"] as AccentColor[]).map((col) => (
                  <button
                    key={col}
                    onClick={() => setAccent(col)}
                    className="relative w-8 h-8 rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
                    style={{
                      backgroundColor: col === "indigo" ? "#6366f1" : col === "cyan" ? "#06b6d4" : "#ec4899",
                    }}
                  >
                    {accent === col && (
                      <motion.div
                        layoutId="active-accent"
                        className="absolute inset-0 rounded-full ring-2 ring-white ring-offset-2 ring-offset-zinc-950 flex items-center justify-center"
                      >
                        <Check className="w-4 h-4 text-white" />
                      </motion.div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Preview Panel (Right) */}
          <div className="lg:col-span-8 glass-panel rounded-3xl p-1 overflow-hidden relative min-h-[400px] flex flex-col shadow-2xl">
            {/* Header bar */}
            <div className="h-10 border-b border-white/5 px-6 flex items-center justify-between text-xs text-slate-500 bg-white/[0.01]">
              <span className="font-mono">preview-canvas.js</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Live Preview</span>
              </div>
            </div>

            {/* Preview Area */}
            <div className="flex-1 bg-zinc-950/40 p-6 sm:p-10 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLayout + accent}
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="w-full max-w-md bg-zinc-900/90 border border-white/5 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-xl"
                >
                  {/* Hero Preview Template */}
                  {activeLayout === "hero" && (
                    <>
                      <div className="flex flex-col gap-3 items-center text-center">
                        <div className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase ${colors[accent].textBg} ${colors[accent].text} border ${colors[accent].border}`}>
                          Live Dashboard
                        </div>
                        <h4 className="text-xl sm:text-2xl font-bold text-slate-100 leading-tight">
                          Modern layouts in seconds
                        </h4>
                        <p className="text-slate-400 text-xs max-w-xs">
                          Launch your design workflows without leaving the comfort of your source code editor.
                        </p>
                      </div>
                      <div className="flex gap-3 justify-center">
                        <button className={`px-4 py-2 text-xs font-semibold text-white rounded-lg transition-transform hover:scale-105 cursor-pointer ${colors[accent].bg}`}>
                          Start Project
                        </button>
                        <button className="px-4 py-2 text-xs font-semibold text-slate-300 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 cursor-pointer">
                          View Code
                        </button>
                      </div>
                    </>
                  )}

                  {/* Bento Grid Preview Template */}
                  {activeLayout === "grid" && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 glass-panel p-4 rounded-xl flex items-center justify-between border border-white/5">
                          <div>
                            <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Total Builds</div>
                            <div className="text-lg font-bold text-slate-100">12,482</div>
                          </div>
                          <Sparkles className={`w-6 h-6 ${colors[accent].text}`} />
                        </div>
                        <div className="glass-panel p-4 rounded-xl border border-white/5">
                          <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Efficiency</div>
                          <div className={`text-base font-bold ${colors[accent].text}`}>+48%</div>
                        </div>
                        <div className="glass-panel p-4 rounded-xl border border-white/5">
                          <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Latency</div>
                          <div className="text-base font-bold text-slate-150 text-slate-200">1.2ms</div>
                        </div>
                      </div>
                      <p className="text-slate-400 text-xs text-center">
                        Bento grids arrange stats and data models automatically.
                      </p>
                    </>
                  )}

                  {/* Pricing Matrix Preview Template */}
                  {activeLayout === "pricing" && (
                    <>
                      <div className={`glass-panel p-6 rounded-xl border flex flex-col gap-4 relative overflow-hidden ${colors[accent].border}`}>
                        <div className={`absolute top-0 right-0 px-3 py-1 rounded-bl-lg text-[9px] font-bold text-white uppercase ${colors[accent].bg}`}>
                          Popular
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-slate-400">Pro Developer</div>
                          <div className="text-3xl font-bold text-slate-100 mt-2">$29<span className="text-xs text-slate-500 font-normal">/mo</span></div>
                        </div>
                        <ul className="space-y-2.5">
                          {["Unlimited Generative Blocks", "Self-hosting Capabilities", "Collaborative Versioning"].map((feat, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-xs text-slate-350 text-slate-300">
                              <Check className={`w-3.5 h-3.5 ${colors[accent].text}`} />
                              {feat}
                            </li>
                          ))}
                        </ul>
                        <button className={`w-full py-2.5 rounded-lg text-xs font-semibold text-white cursor-pointer ${colors[accent].bg}`}>
                          Upgrade to Pro
                        </button>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Palette, Terminal, Zap, Code, RefreshCw } from "lucide-react";

// Types for components
interface ColorPalette {
  name: string;
  colors: string[];
}

const colorPalettes: ColorPalette[] = [
  { name: "Neon Nebula", colors: ["bg-indigo-500", "bg-purple-500", "bg-pink-500", "bg-cyan-500"] },
  { name: "Solar Flare", colors: ["bg-amber-500", "bg-orange-600", "bg-red-500", "bg-yellow-400"] },
  { name: "Emerald Glade", colors: ["bg-emerald-500", "bg-teal-500", "bg-cyan-500", "bg-green-400"] },
];

export default function BentoFeatures() {
  const [selectedPalette, setSelectedPalette] = useState<number>(0);
  const [typedPrompt, setTypedPrompt] = useState("Generate a modern hero layout...");
  const [codeCopied, setCodeCopied] = useState(false);

  const rotatePalette = () => {
    setSelectedPalette((prev) => (prev + 1) % colorPalettes.length);
  };

  const copySnippet = () => {
    setCodeCopied(true);
    navigator.clipboard.writeText(`export default function Card() {\n  return (\n    <div className="glass-panel p-6">\n      <h3 className="text-white">Aether Design</h3>\n    </div>\n  );\n}`);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-black/30">
      {/* Mesh Glow Background */}
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient mb-4">
            Engineered for high fidelity
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Powerful tools packed into a clean, minimal workspace. Speed up your development workflow from canvas to production.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: AI Prompt (Double Width) */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="md:col-span-2 glow-card glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[320px] overflow-hidden group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-6 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                <Zap className="w-5 h-5 text-indigo-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100 mb-2">Prompt-to-Component AI</h3>
              <p className="text-slate-400 text-sm max-w-md mb-6">
                Type an interface description and watch Aether build layouts, style palettes, and wireframes automatically.
              </p>
            </div>

            {/* Micro Interaction: Pseudo-interactive Terminal Input */}
            <div className="bg-black/60 border border-white/5 rounded-xl p-4 font-mono text-xs text-indigo-300 relative shadow-inner">
              <div className="flex items-center gap-1.5 mb-2.5">
                <div className="w-2 h-2 rounded-full bg-slate-700" />
                <div className="w-2 h-2 rounded-full bg-slate-700" />
                <div className="w-2 h-2 rounded-full bg-slate-700" />
                <span className="text-[10px] text-slate-500 ml-2">ai-prompt.sh</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500">$</span>
                <input
                  type="text"
                  value={typedPrompt}
                  onChange={(e) => setTypedPrompt(e.target.value)}
                  className="bg-transparent border-none outline-none text-slate-200 w-full focus:ring-0"
                />
              </div>
              <div className="mt-2 text-slate-500 text-[10px]">
                Try typing: &quot;Create a sleek user profile grid&quot;
              </div>
            </div>
          </motion.div>

          {/* Card 2: Interactive Color Palette (Single Width) */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="glow-card glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[320px] group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-6 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                <Palette className="w-5 h-5 text-indigo-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100 mb-2">Smart Palette Generator</h3>
              <p className="text-slate-400 text-sm mb-6">
                Curate custom HSL color systems that sync automatically with your CSS themes.
              </p>
            </div>

            {/* Micro Interaction: Clickable palette generator */}
            <div className="space-y-4">
              <div className="flex gap-2">
                {colorPalettes[selectedPalette].colors.map((color, idx) => (
                  <motion.div
                    key={idx}
                    layoutId={`palette-color-${idx}`}
                    className={`h-12 flex-1 rounded-lg ${color} shadow-lg shadow-black/30 border border-white/5 cursor-pointer`}
                    title="Click to copy color code"
                  />
                ))}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400 font-medium">Palette: {colorPalettes[selectedPalette].name}</span>
                <button
                  onClick={rotatePalette}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Code Export (Single Width) */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="glow-card glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[320px] group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-6 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                <Code className="w-5 h-5 text-indigo-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100 mb-2">Export Pure Code</h3>
              <p className="text-slate-400 text-sm mb-6">
                Instant access to production code in React, Tailwind, HTML, or CSS classes.
              </p>
            </div>

            {/* Micro Interaction: Code snippet copy */}
            <div className="bg-black/60 border border-white/5 rounded-xl p-3 font-mono text-[10px] text-slate-400 relative">
              <button
                onClick={copySnippet}
                className="absolute top-2 right-2 px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
              >
                {codeCopied ? "Copied!" : "Copy"}
              </button>
              <pre className="overflow-x-auto">
                <code>
                  {`export default function Card() {
  return (
    <div className="glass-panel p-6">
      <h3 className="text-white">Aether</h3>
    </div>
  );
}`}
                </code>
              </pre>
            </div>
          </motion.div>

          {/* Card 4: Collaborative Engine (Double Width) */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="md:col-span-2 glow-card glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[320px] group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-6 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                <Terminal className="w-5 h-5 text-indigo-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100 mb-2">Real-time Sync & Versioning</h3>
              <p className="text-slate-400 text-sm max-w-md mb-6">
                Collaborate with developers and design peers live. Manage iterations and changes with deep version control.
              </p>
            </div>

            {/* Micro Interaction: Simulated Live Users */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3 overflow-hidden">
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-zinc-950 bg-indigo-600 flex items-center justify-center text-xs font-semibold text-white">JD</div>
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-zinc-950 bg-cyan-600 flex items-center justify-center text-xs font-semibold text-white">AM</div>
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-zinc-950 bg-purple-600 flex items-center justify-center text-xs font-semibold text-white">SK</div>
              </div>
              <div className="text-xs text-indigo-300 font-medium">3 team members actively generating layouts</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

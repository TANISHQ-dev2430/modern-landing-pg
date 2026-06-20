"use client";

import React from "react";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah Jenkins",
    role: "Lead Frontend Engineer",
    company: "Linear Corp",
    content: "Aether has completely changed how our team coordinates UI styling. Exporting pure React code directly from our collaborative drafts is a superpower.",
    avatar: "SJ",
  },
  {
    name: "Alex Rivera",
    role: "Product Designer",
    company: "Vercel Inc",
    content: "The ambient canvas is gorgeous, responsive, and incredibly fast. It bridges the gap between design drafts and production-ready components seamlessly.",
    avatar: "AR",
  },
  {
    name: "Elena Rostova",
    role: "CTO",
    company: "Supabase",
    content: "We use Aether to build our dashboard layouts. Toggling themes, verifying responsiveness, and generating code takes seconds instead of hours.",
    avatar: "ER",
  },
  {
    name: "Marcus Vance",
    role: "Design System Lead",
    company: "Stripe",
    content: "I love the minimal dark aesthetic. It feels premium and focused. The Framer Motion transitions are extremely smooth and feel high-fidelity.",
    avatar: "MV",
  },
];

// Double list for infinite loop
const doubleTestimonials = [...testimonials, ...testimonials];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden bg-black/10">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[80px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 max-w-7xl mb-12">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient mb-4">
            Loved by product builders
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            See how engineering and design teams are speeding up layouts using Aether.
          </p>
        </div>
      </div>

      {/* Infinite Scroll Marquee Container */}
      <div className="flex overflow-hidden select-none w-full relative py-4">
        {/* Shadow Overlays for fade effect */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* Marquee Row */}
        <div className="flex gap-6 animate-scroll whitespace-nowrap min-w-full">
          {doubleTestimonials.map((item, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 w-[320px] sm:w-[380px] glass-panel rounded-2xl p-6 flex flex-col justify-between whitespace-normal shadow-lg shadow-black/20"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-indigo-400 text-indigo-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 italic">
                  &ldquo;{item.content}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-600/20 border border-indigo-500/20 flex items-center justify-center font-bold text-slate-100 text-sm">
                  {item.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">{item.name}</h4>
                  <p className="text-[11px] text-slate-500">
                    {item.role} &bull; <span className="text-slate-400">{item.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, HelpCircle } from "lucide-react";

interface PricingTier {
  name: string;
  priceMonthly: number | string;
  priceAnnually: number | string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    priceMonthly: 0,
    priceAnnually: 0,
    description: "Essential toolsets for individuals looking to speed up component mocks.",
    features: [
      "3 active design canvases",
      "Standard exports (HTML/CSS)",
      "Standard community templates",
      "Individual workspace files",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Pro Developer",
    priceMonthly: 29,
    priceAnnually: 19,
    description: "Advanced generative controls, syncing options, and priority speeds.",
    features: [
      "Unlimited active canvases",
      "High-fidelity exporting (React/Tailwind)",
      "Sync color systems & themes",
      "Collaborative multiplayer (up to 5 users)",
      "Priority AI queue speeds",
    ],
    cta: "Upgrade to Pro",
    popular: true,
  },
  {
    name: "Team Enterprise",
    priceMonthly: "Custom",
    priceAnnually: "Custom",
    description: "Robust solutions tailored for high-scaling organization and design systems.",
    features: [
      "Custom generative model training",
      "Dedicated developer environments",
      "Enterprise SSO & security",
      "Unlimited team seats",
      "24/7 Dedicated account manager",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annually">("annually");

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] bg-indigo-550/5 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 max-w-7xl">
        {/* Headings */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient mb-4">
            Simple, developer-friendly pricing
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Choose the plan that suits your team. Switch billing cycles anytime.
          </p>
        </div>

        {/* Toggle Controls */}
        <div className="flex justify-center items-center gap-3 mb-16">
          <span className={`text-xs font-semibold uppercase tracking-wider ${billingPeriod === "monthly" ? "text-slate-100" : "text-slate-500"}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingPeriod(billingPeriod === "monthly" ? "annually" : "monthly")}
            className="w-12 h-6 rounded-full bg-white/5 border border-white/10 p-0.5 relative transition-colors duration-250 cursor-pointer"
          >
            <motion.div
              layout
              className="w-5 h-5 rounded-full bg-indigo-500 shadow-md"
              animate={{ x: billingPeriod === "monthly" ? 0 : 22 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
          <span className={`text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 ${billingPeriod === "annually" ? "text-slate-100" : "text-slate-500"}`}>
            Annually
            <span className="px-2 py-0.5 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 rounded-full border border-emerald-500/20">
              Save 35%
            </span>
          </span>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {pricingTiers.map((tier) => {
            const isCustom = typeof tier.priceMonthly === "string";
            const price = billingPeriod === "monthly" ? tier.priceMonthly : tier.priceAnnually;

            return (
              <motion.div
                key={tier.name}
                whileHover={{ y: -5 }}
                className={`glass-panel rounded-3xl p-8 flex flex-col justify-between border relative overflow-hidden ${
                  tier.popular ? "border-indigo-500/30 bg-indigo-950/5 shadow-indigo-500/5 shadow-2xl" : "border-white/5"
                }`}
              >
                {/* Popular Glow Overlay */}
                {tier.popular && (
                  <div className="absolute top-0 right-0 px-4 py-1.5 rounded-bl-2xl bg-indigo-600 text-white text-[10px] font-bold tracking-wider uppercase flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Popular Selection
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-bold text-slate-200 mb-2">{tier.name}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-6 min-h-[40px]">
                    {tier.description}
                  </p>

                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-4xl font-extrabold text-slate-100">
                      {isCustom ? price : `$${price}`}
                    </span>
                    {!isCustom && (
                      <span className="text-xs text-slate-500 font-medium">/month</span>
                    )}
                  </div>

                  <ul className="space-y-4 mb-8">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs text-slate-300 leading-normal">
                        <Check className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  className={`w-full py-3.5 rounded-xl text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-lg cursor-pointer ${
                    tier.popular
                      ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/10 hover:shadow-indigo-600/25"
                      : "bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/5 hover:border-white/10"
                  }`}
                >
                  {tier.cta}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Help footer */}
        <div className="text-center mt-12">
          <p className="text-slate-500 text-xs flex items-center justify-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" />
            Have questions about custom plans or enterprise contracts?{" "}
            <a href="#playground" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors ml-1">
              Talk to design sales
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

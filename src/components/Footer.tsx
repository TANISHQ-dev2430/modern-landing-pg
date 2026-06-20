"use client";

import React from "react";
import { Github, Twitter, Disc, Linkedin, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-black/40 py-16">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          {/* Logo & Info column */}
          <div className="col-span-2 flex flex-col gap-4">
            <a href="#" className="flex items-center gap-2 group self-start">
              <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-background"></div>
              </div>
              <span className="font-semibold text-lg tracking-tight bg-gradient-to-r from-slate-100 to-indigo-200 bg-clip-text text-transparent">
                Aether
              </span>
            </a>
            <p className="text-slate-400 text-xs leading-relaxed max-w-xs">
              Next-generation ambient design layout platform for intelligence-driven coding environments.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3 mt-2">
              {[
                { icon: <Twitter className="w-4 h-4" />, href: "#" },
                { icon: <Github className="w-4 h-4" />, href: "#" },
                { icon: <Disc className="w-4 h-4" />, href: "#" },
                { icon: <Linkedin className="w-4 h-4" />, href: "#" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 border border-white/5 transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav column 1: Product */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-slate-350 uppercase tracking-wider text-slate-300">Product</h4>
            <a href="#features" className="text-xs text-slate-450 hover:text-slate-200 transition-colors text-slate-400">Features</a>
            <a href="#playground" className="text-xs text-slate-450 hover:text-slate-200 transition-colors text-slate-400">Playground</a>
            <a href="#pricing" className="text-xs text-slate-450 hover:text-slate-200 transition-colors text-slate-400">Pricing</a>
            <a href="#" className="text-xs text-slate-450 hover:text-slate-200 transition-colors text-slate-400">Changelog</a>
          </div>

          {/* Nav column 2: Resources */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-slate-350 uppercase tracking-wider text-slate-300">Resources</h4>
            <a href="#" className="text-xs text-slate-450 hover:text-slate-200 transition-colors text-slate-400">Documentation</a>
            <a href="#" className="text-xs text-slate-450 hover:text-slate-200 transition-colors text-slate-400">Guides</a>
            <a href="#" className="text-xs text-slate-450 hover:text-slate-200 transition-colors text-slate-400">Support API</a>
            <a href="#" className="text-xs text-slate-450 hover:text-slate-200 transition-colors text-slate-400">Status Check</a>
          </div>

          {/* Nav column 3: Legal */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-slate-350 uppercase tracking-wider text-slate-300">Legal</h4>
            <a href="#" className="text-xs text-slate-450 hover:text-slate-200 transition-colors text-slate-400">Privacy Policy</a>
            <a href="#" className="text-xs text-slate-450 hover:text-slate-200 transition-colors text-slate-400">Terms of Service</a>
            <a href="#" className="text-xs text-slate-450 hover:text-slate-200 transition-colors text-slate-400">Security Vault</a>
            <a href="#" className="text-xs text-slate-450 hover:text-slate-200 transition-colors text-slate-400">GDPR Compliance</a>
          </div>

        </div>

        {/* Footer bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-500 font-mono">
            &copy; {currentYear} Aether Labs, Inc. All rights reserved.
          </p>
          <p className="text-[11px] text-slate-500 flex items-center gap-1 font-mono">
            Designed with <Heart className="w-3 h-3 text-red-500 fill-current" /> for the modern web.
          </p>
        </div>
      </div>
    </footer>
  );
}

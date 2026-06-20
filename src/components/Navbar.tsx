"use client";

import React, { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Features", href: "#features" },
  { name: "Playground", href: "#playground" },
  { name: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-8">
      <nav className="mx-auto max-w-7xl rounded-full glass-panel px-6 py-3 flex items-center justify-between transition-all duration-300">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-indigo-400 animate-ping opacity-25 group-hover:opacity-40 transition-opacity"></span>
            <div className="w-2.5 h-2.5 rounded-full bg-background"></div>
          </div>
          <span className="font-semibold text-lg tracking-tight bg-gradient-to-r from-slate-100 to-indigo-200 bg-clip-text text-transparent">
            Aether
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              className="relative px-4 py-1.5 text-sm text-slate-300 hover:text-slate-100 transition-colors rounded-full"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {hoveredIndex === idx && (
                <motion.span
                  layoutId="nav-hover"
                  className="absolute inset-0 bg-white/5 rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#playground" className="text-sm font-medium text-slate-300 hover:text-slate-100 transition-colors">
            Sign In
          </a>
          <a
            href="#playground"
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/35 hover:-translate-y-0.5"
          >
            Launch Editor
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-300 hover:text-slate-100 p-1 transition-colors"
          aria-label={isOpen ? "Close Menu" : "Open Menu"}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-4 right-4 z-40 md:hidden rounded-2xl glass-panel-glow p-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-slate-300 hover:text-slate-100 border-b border-white/5 pb-2 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#playground"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-slate-300 hover:text-slate-100 border-b border-white/5 pb-2 transition-colors"
            >
              Sign In
            </a>
            <a
              href="#playground"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-base font-semibold px-4 py-3 rounded-xl transition-all duration-200 mt-2"
            >
              Launch Editor
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

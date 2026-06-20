import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BentoFeatures from "@/components/BentoFeatures";
import InteractivePlayground from "@/components/InteractivePlayground";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#030014] text-slate-100 font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Dynamic Sticky Header */}
      <Navbar />

      {/* Main content scroll container */}
      <main className="flex-1 flex flex-col">
        {/* Intro Hero Section */}
        <Hero />

        {/* Bento Features Grid */}
        <BentoFeatures />

        {/* Live Playground Workspace Editor */}
        <InteractivePlayground />

        {/* Interactive feedback carousel */}
        <Testimonials />

        {/* Flexible Subscription Tier comparison */}
        <Pricing />

        {/* Interactive Form Subscription CTA */}
        <CTA />
      </main>

      {/* Styled Footer and directory maps */}
      <Footer />
    </div>
  );
}

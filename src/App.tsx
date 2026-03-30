/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Shield, 
  Map, 
  HardHat, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  BarChart3, 
  Globe, 
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { CONTENT, IMAGES } from "./constants";
import { generateAppImages } from "./services/imageService";

const Section = ({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`py-20 px-6 md:px-12 lg:px-24 ${className}`}>
    <div className="max-w-7xl mx-auto">
      {children}
    </div>
  </section>
);

const Button = ({ 
  children, 
  variant = "primary", 
  className = "" 
}: { 
  children: React.ReactNode; 
  variant?: "primary" | "secondary" | "outline"; 
  className?: string 
}) => {
  const base = "px-6 py-3 font-semibold transition-all duration-200 flex items-center gap-2 text-sm uppercase tracking-wider";
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-slate-800",
    secondary: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-slate-900 text-slate-900 hover:bg-slate-50",
  };
  
  return (
    <button className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isLoadingImages, setIsLoadingImages] = useState(true);

  useEffect(() => {
    async function loadImages() {
      const urls = await generateAppImages();
      setGeneratedImages(urls);
      setIsLoadingImages(false);
    }
    loadImages();
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-bottom border-slate-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 flex items-center justify-center">
              <Shield className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tighter uppercase">IA Systems</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#capabilities" className="text-xs font-semibold uppercase tracking-widest hover:text-blue-600 transition-colors">Capabilities</a>
            <a href="#performance" className="text-xs font-semibold uppercase tracking-widest hover:text-blue-600 transition-colors">Performance</a>
            <a href="#how-it-works" className="text-xs font-semibold uppercase tracking-widest hover:text-blue-600 transition-colors">Process</a>
            <Button variant="primary" className="text-[10px]">Contact</Button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-slate-100 p-6 flex flex-col gap-4"
          >
            <a href="#capabilities" className="text-sm font-semibold uppercase tracking-widest">Capabilities</a>
            <a href="#performance" className="text-sm font-semibold uppercase tracking-widest">Performance</a>
            <a href="#how-it-works" className="text-sm font-semibold uppercase tracking-widest">Process</a>
            <Button variant="primary" className="w-full justify-center">Contact</Button>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              Independent Operational Verification
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[0.95] mb-8">
              {CONTENT.HERO.HEADLINE}
            </h1>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed max-w-xl">
              {CONTENT.HERO.SUBHEADLINE}
            </p>
            <p className="text-sm font-medium text-slate-500 mb-10 italic border-l-2 border-blue-600 pl-4">
              {CONTENT.HERO.SUPPORTING}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary">
                {CONTENT.HERO.CTA1} <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline">
                {CONTENT.HERO.CTA2}
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src={IMAGES.DRONE_MISSION} 
                  alt="Drone Mission" 
                  className="w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src={IMAGES.LIDAR_MAPPING} 
                  alt="LiDAR Mapping" 
                  className="w-full aspect-square object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4 pt-12">
                <img 
                  src={IMAGES.OPS_CENTER} 
                  alt="Operations Center" 
                  className="w-full aspect-square object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src={IMAGES.THERMAL_IMAGING} 
                  alt="Thermal Imaging" 
                  className="w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-slate-900 py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-4">
            {CONTENT.TRUST_BAR.map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-white/60 text-[10px] font-bold uppercase tracking-widest">
                <div className="w-1 h-1 bg-blue-500 rounded-full" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* What We Do */}
      <Section className="bg-slate-50">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-8 leading-tight">
              {CONTENT.WHAT_WE_DO.HEADLINE}
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              {CONTENT.WHAT_WE_DO.COPY}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {CONTENT.CAPABILITIES.map((cap, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white p-8 border border-slate-100 shadow-sm overflow-hidden"
              >
                {generatedImages[i] && (
                  <img 
                    src={generatedImages[i]} 
                    alt={cap.title} 
                    className="w-full h-32 object-cover mb-4 grayscale hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className="text-blue-600 font-mono text-xs mb-2">0{i + 1}</div>
                <h3 className="font-bold text-sm uppercase tracking-wider mb-3 leading-snug">
                  {cap.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {cap.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Disaster Response */}
      <Section id="capabilities">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              {isLoadingImages ? (
                <div className="w-full h-[500px] bg-slate-100 animate-pulse" />
              ) : (
                <img 
                  src={generatedImages[1] || IMAGES.DRONE_MISSION} 
                  alt="Disaster Response" 
                  className="w-full h-[500px] object-cover"
                  referrerPolicy="no-referrer"
                />
              )}
              <div className="absolute bottom-0 right-0 bg-slate-900 text-white p-8 max-w-xs translate-x-6 translate-y-6 hidden md:block">
                <p className="text-xs font-bold uppercase tracking-widest mb-2 text-blue-400">Mission Ready</p>
                <p className="text-sm leading-relaxed opacity-80 italic">
                  "IA Systems delivers rapid UAV-based situational awareness when minutes matter."
                </p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">
              {CONTENT.DISASTER_RESPONSE.HEADLINE}
            </h2>
            <p className="text-slate-600 mb-10 leading-relaxed">
              {CONTENT.DISASTER_RESPONSE.COPY}
            </p>
            <div className="grid gap-4">
              {CONTENT.DISASTER_RESPONSE.CAPABILITIES.map((item, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Proven Performance */}
      <Section id="performance" className="bg-slate-900 text-white">
        <div className="mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">
            Proven in Operational Environments
          </h2>
          <div className="h-1 w-20 bg-blue-600" />
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {CONTENT.PERFORMANCE.map((perf, i) => (
            <div key={i} className="border border-white/10 p-8 flex flex-col">
              <div className="text-blue-500 font-mono text-sm mb-6">{perf.value}</div>
              <h3 className="text-xl font-bold mb-2">{perf.title}</h3>
              <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-6">
                Client: {perf.client}
              </p>
              <p className="text-sm text-white/60 leading-relaxed mt-auto">
                {perf.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Differentiators */}
      <Section className="bg-white">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">
            {CONTENT.DIFFERENTIATORS.HEADLINE}
          </h2>
          <p className="text-slate-500 uppercase tracking-[0.2em] text-[10px] font-bold">
            The IA Systems Advantage
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8">
          {CONTENT.DIFFERENTIATORS.LIST.map((item, i) => (
            <div key={i} className="flex items-center gap-4 py-4 border-b border-slate-100 group cursor-default">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                <ChevronRight className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <span className="text-sm font-semibold tracking-tight text-slate-700 group-hover:text-slate-900">
                {item}
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* How It Works */}
      <Section id="how-it-works" className="bg-slate-50 relative overflow-hidden">
        <div className="mb-20 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">
            {CONTENT.HOW_IT_WORKS.HEADLINE}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative z-10">
          {CONTENT.HOW_IT_WORKS.STEPS.map((step, i) => (
            <div key={i} className="relative text-center">
              <div className="w-16 h-16 bg-white border border-slate-200 flex items-center justify-center mx-auto mb-8 relative z-10">
                <span className="font-mono text-xl font-bold text-blue-600">0{i + 1}</span>
              </div>
              <h3 className="font-bold text-sm uppercase tracking-widest leading-snug max-w-[200px] mx-auto">
                {step}
              </h3>
              {i < 2 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-[1px] border-t border-dashed border-slate-300" />
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Marketplace Layer */}
      <Section className="bg-white">
        <div className="bg-slate-900 p-12 lg:p-20 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-8 leading-tight">
              {CONTENT.MARKETPLACE.HEADLINE}
            </h2>
            <p className="text-lg text-white/70 leading-relaxed mb-10">
              {CONTENT.MARKETPLACE.COPY}
            </p>
            <Button variant="secondary">
              Explore Systems Layer
            </Button>
          </div>
          {/* Abstract Pattern */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <div className="w-full h-full grid grid-cols-6 grid-rows-6">
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} className="border border-white" />
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="text-center bg-slate-50">
        <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-10">
          Ready to Deploy, Not Just Discuss
        </h2>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Button variant="primary" className="px-12 py-4 text-base">
            {CONTENT.HERO.CTA1}
          </Button>
          <Button variant="outline" className="px-12 py-4 text-base">
            {CONTENT.HERO.CTA2}
          </Button>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-white py-12 px-6 md:px-12 lg:px-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-slate-900 flex items-center justify-center">
              <Shield className="text-white w-4 h-4" />
            </div>
            <span className="font-bold text-sm tracking-tighter uppercase">IA Systems</span>
          </div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            © 2026 IA Systems & Intelligence. All Rights Reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-900">Privacy</a>
            <a href="#" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-900">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare, Sparkles, Cpu, Activity, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32">
      {/* Animated gradient & grid backdrop */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div className="animate-pulse-glow pointer-events-none absolute -top-36 left-1/4 h-[420px] w-[420px] rounded-full bg-[#8157FF]/22 blur-[120px]" />
      <div className="animate-pulse-glow pointer-events-none absolute right-1/6 bottom-0 h-[360px] w-[360px] rounded-full bg-[#35D6E8]/18 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#8157FF]/35 bg-[#10162A]/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#C4B5FD] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#35D6E8]" />
              <span>NEXORA AI — Intelligence That Moves Business Forward</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Build Smarter.{' '}
              <span className="text-gradient-brand">Move Faster.</span>{' '}
              Think Beyond.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#A3AAC0] sm:text-lg lg:mx-0">
              Empowering businesses with intelligent AI solutions, advanced analytics and
              automation that turn complex challenges into opportunities.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <Link
                to="/solutions"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8157FF] to-[#35D6E8] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#8157FF]/25 transition-all duration-200 hover:scale-[1.02] hover:shadow-[#8157FF]/40 sm:w-auto"
              >
                Explore Our Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#10162A]/75 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#35D6E8]/50 hover:bg-[#10162A] sm:w-auto"
              >
                <MessageSquare className="h-4 w-4 text-[#35D6E8]" />
                Talk to Our Team
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#A3AAC0] lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                AI Automation Ready
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#35D6E8]" />
                Cloud-Native Architecture
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#8157FF]" />
                Academic Prototype Showcase
              </span>
            </div>
          </motion.div>

          {/* Right Futuristic Neural Sphere & Floating Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto flex h-[370px] max-w-[520px] items-center justify-center sm:h-[440px]">
              {/* Outer glowing halo */}
              <div className="absolute h-72 w-72 rounded-full bg-gradient-to-tr from-[#8157FF]/30 via-[#35D6E8]/20 to-transparent blur-2xl sm:h-88 sm:w-88" />

              {/* Orbital Rings */}
              <div className="absolute h-64 w-64 rounded-full border border-[#8157FF]/30 sm:h-80 sm:w-80" />
              <div className="absolute h-52 w-52 rotate-45 rounded-full border border-dashed border-[#35D6E8]/35 sm:h-64 sm:w-64" />
              <div className="absolute h-40 w-40 rounded-full border border-white/15 bg-gradient-to-br from-[#8157FF]/25 via-[#10162A]/90 to-[#35D6E8]/20 shadow-[0_0_60px_rgba(129,87,255,0.45)] backdrop-blur-xl sm:h-48 sm:w-48" />

              {/* Neural Network SVG Core */}
              <svg
                viewBox="0 0 260 260"
                className="relative z-10 h-56 w-56 sm:h-68 sm:w-68"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="neuralLine" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8157FF" />
                    <stop offset="100%" stopColor="#35D6E8" />
                  </linearGradient>
                </defs>
                {/* Connections */}
                <g stroke="url(#neuralLine)" strokeWidth="1.2" strokeOpacity="0.65">
                  <line x1="130" y1="45" x2="72" y2="102" />
                  <line x1="130" y1="45" x2="188" y2="102" />
                  <line x1="72" y1="102" x2="130" y2="130" />
                  <line x1="188" y1="102" x2="130" y2="130" />
                  <line x1="72" y1="102" x2="86" y2="176" />
                  <line x1="188" y1="102" x2="174" y2="176" />
                  <line x1="130" y1="130" x2="86" y2="176" />
                  <line x1="130" y1="130" x2="174" y2="176" />
                  <line x1="86" y1="176" x2="130" y2="215" />
                  <line x1="174" y1="176" x2="130" y2="215" />
                  <line x1="72" y1="102" x2="188" y2="102" />
                  <line x1="86" y1="176" x2="174" y2="176" />
                </g>
                {/* Nodes */}
                {[
                  { cx: 130, cy: 45, r: 5, fill: '#35D6E8' },
                  { cx: 72, cy: 102, r: 5.5, fill: '#8157FF' },
                  { cx: 188, cy: 102, r: 5.5, fill: '#35D6E8' },
                  { cx: 130, cy: 130, r: 8, fill: '#FFFFFF' },
                  { cx: 86, cy: 176, r: 5, fill: '#35D6E8' },
                  { cx: 174, cy: 176, r: 5, fill: '#8157FF' },
                  { cx: 130, cy: 215, r: 4.5, fill: '#C4B5FD' },
                ].map((node, i) => (
                  <g key={i}>
                    <circle cx={node.cx} cy={node.cy} r={node.r + 4} fill={node.fill} opacity="0.18" />
                    <circle cx={node.cx} cy={node.cy} r={node.r} fill={node.fill} />
                  </g>
                ))}
              </svg>

              {/* Floating Analytics Card 1 (Top Left) */}
              <div className="animate-float-slow glass-panel absolute top-4 left-0 z-20 rounded-2xl p-3.5 shadow-xl sm:top-6 sm:left-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8157FF]/20 text-[#C4B5FD]">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#A3AAC0]">Inference Engine</p>
                    <p className="text-xs font-bold text-white">12ms Latency</p>
                  </div>
                </div>
              </div>

              {/* Floating Analytics Card 2 (Bottom Right) */}
              <div className="animate-float-delayed glass-panel absolute right-0 bottom-5 z-20 rounded-2xl p-3.5 shadow-xl sm:right-2 sm:bottom-8">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#35D6E8]/20 text-[#35D6E8]">
                    <Activity className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#A3AAC0]">Workflow Efficiency</p>
                    <p className="text-xs font-bold text-emerald-400">+3.4x Throughput</p>
                  </div>
                </div>
              </div>

              {/* Floating Analytics Card 3 (Top Right) */}
              <div className="animate-float-delayed glass-panel absolute top-14 right-0 z-20 hidden rounded-xl px-3 py-2 shadow-xl sm:flex sm:items-center sm:gap-2">
                <ShieldCheck className="h-4 w-4 text-[#35D6E8]" />
                <span className="text-[11px] font-semibold text-white">Enterprise Guardrails</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

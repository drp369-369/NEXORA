import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cpu,
  Sparkles,
  LineChart,
  Layers,
  Users,
  Network,
  Database,
  Cloud,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { ScrollReveal } from '../components/ScrollReveal';
import { ServiceCard } from '../components/ServiceCard';
import { ProductCard } from '../components/ProductCard';
import { AnimatedStat } from '../components/AnimatedStat';
import { TestimonialCard } from '../components/TestimonialCard';
import { CTASection } from '../components/CTASection';
import {
  TECH_BADGES,
  SERVICES,
  WHY_CHOOSE_US,
  PROCESS_STEPS,
  SOLUTIONS,
  ILLUSTRATIVE_STATS,
  TESTIMONIALS,
} from '../data/nexoraData';

const WHY_ICONS = {
  Sparkles,
  LineChart,
  Layers,
  Users,
};

export const Home: React.FC = () => {
  return (
    <div>
      {/* B. Hero Section */}
      <Hero />

      {/* C. Trust & Technology Section */}
      <section className="border-y border-white/5 bg-[#10162A]/45 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-center text-xs font-semibold tracking-widest text-[#A3AAC0] uppercase">
              Technology That Powers Tomorrow
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {TECH_BADGES.map((badge) => (
                <div
                  key={badge}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#080B18]/80 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:border-[#35D6E8]/45 sm:text-sm"
                >
                  <Cpu className="h-4 w-4 text-[#35D6E8]" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* D. About Preview */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-6">
              <span className="text-xs font-semibold tracking-widest text-[#35D6E8] uppercase">
                About NEXORA AI
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Turning Complex Technology Into Simple Solutions.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#A3AAC0]">
                We believe technology should empower people, not complicate their work. NEXORA AI
                combines innovation, intelligence and engineering to create solutions that help
                businesses grow.
              </p>
              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#8157FF]/40 bg-[#8157FF]/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8157FF]/30"
                >
                  Discover Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12} className="lg:col-span-6">
              <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
                <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#35D6E8]/15 blur-3xl" />
                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-[#080B18]/80 p-4 text-center">
                    <Network className="mx-auto h-7 w-7 text-[#8157FF]" />
                    <p className="mt-2.5 text-xs font-semibold text-white">AI Models</p>
                    <p className="mt-1 text-[11px] text-[#A3AAC0]">Adaptive Learning</p>
                  </div>
                  <div className="rounded-2xl border border-[#35D6E8]/30 bg-[#080B18]/80 p-4 text-center">
                    <Database className="mx-auto h-7 w-7 text-[#35D6E8]" />
                    <p className="mt-2.5 text-xs font-semibold text-white">Data Mesh</p>
                    <p className="mt-1 text-[11px] text-[#A3AAC0]">Unified Insights</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#080B18]/80 p-4 text-center">
                    <Cloud className="mx-auto h-7 w-7 text-[#A78BFA]" />
                    <p className="mt-2.5 text-xs font-semibold text-white">Cloud Core</p>
                    <p className="mt-1 text-[11px] text-[#A3AAC0]">Elastic Scale</p>
                  </div>
                </div>
                <div className="mt-5 rounded-2xl border border-white/10 bg-[#080B18]/90 p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">Connected Intelligence Pipeline</span>
                    <span className="text-[#35D6E8]">Real-Time Sync</span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#8157FF] to-[#35D6E8]" />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* E. Services Section */}
      <section className="bg-[#10162A]/35 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-widest text-[#8157FF] uppercase">
              Core Capabilities
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Intelligent Solutions. Real Business Impact.
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <ScrollReveal key={service.id} delay={index * 0.05}>
                <ServiceCard service={service} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. Why Choose Us */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-widest text-[#35D6E8] uppercase">
              Our Differentiators
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Why Businesses Choose NEXORA
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((block, idx) => {
              const Icon = WHY_ICONS[block.iconName];
              return (
                <ScrollReveal key={block.title} delay={idx * 0.06}>
                  <div className="glass-card h-full rounded-2xl p-6">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#8157FF]/25 to-[#35D6E8]/20 text-[#35D6E8]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{block.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A3AAC0]">
                      {block.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. Our Process */}
      <section className="border-y border-white/5 bg-[#10162A]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-widest text-[#8157FF] uppercase">
              How We Work
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Our Process
            </h2>
          </ScrollReveal>

          <div className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <ScrollReveal key={item.step} delay={idx * 0.07}>
                <div className="glass-card relative h-full rounded-2xl p-6">
                  <span className="inline-block rounded-lg bg-gradient-to-r from-[#8157FF]/25 to-[#35D6E8]/20 px-3 py-1 text-xs font-bold tracking-wider text-[#35D6E8]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3AAC0]">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* H. Featured Solutions */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#35D6E8] uppercase">
                Product Concepts
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Featured Solutions
              </h2>
            </div>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#35D6E8] transition hover:text-white"
            >
              View All Solutions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SOLUTIONS.map((product, idx) => (
              <ScrollReveal key={product.id} delay={idx * 0.08}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* I. Statistics Section */}
      <section className="bg-[#10162A]/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 text-center">
            <span className="rounded-full border border-white/10 bg-[#080B18]/80 px-3.5 py-1 text-xs font-medium text-[#A3AAC0]">
              Illustrative Prototype Metrics (Fictional Demonstration Figures)
            </span>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ILLUSTRATIVE_STATS.map((stat) => (
              <AnimatedStat
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                sublabel={stat.sublabel}
              />
            ))}
          </div>
        </div>
      </section>

      {/* J. Testimonials */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-widest text-[#8157FF] uppercase">
              Fictional Sample Perspectives
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              What Innovation Looks Like in Action
            </h2>
            <p className="mt-3 text-xs text-[#A3AAC0]">
              Note: The following are fictional sample testimonials created for this academic
              prototype, not genuine customer endorsements.
            </p>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.07}>
                <TestimonialCard item={item} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* K. Call to Action */}
      <CTASection />
    </div>
  );
};

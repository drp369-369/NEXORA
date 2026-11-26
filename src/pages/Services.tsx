import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BrainCircuit,
  Workflow,
  BarChart3,
  Code2,
  BotMessageSquare,
  CloudCog,
  CheckCircle2,
  ArrowRight,
  Cpu,
} from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { CTASection } from '../components/CTASection';
import { SERVICES, FULL_TECH_STACK } from '../data/nexoraData';

const ICON_MAP = {
  BrainCircuit,
  Workflow,
  BarChart3,
  Code2,
  BotMessageSquare,
  CloudCog,
};

export const Services: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-[#35D6E8]/18 blur-[110px]" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-widest text-[#35D6E8] uppercase">
            Our Services
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            End-to-End <span className="text-gradient-brand">AI & Software</span> Capabilities
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A3AAC0] sm:text-lg">
            From predictive machine learning and process automation to cloud-native software
            engineering, we build systems engineered for real business impact.
          </p>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            const isPurple = service.accent === 'purple';

            return (
              <ScrollReveal key={service.id} delay={idx * 0.04}>
                <article
                  id={service.slug}
                  className="glass-card scroll-mt-24 rounded-3xl p-6 sm:p-10"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* Left Info */}
                    <div className="lg:col-span-5 space-y-5">
                      <div
                        className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl border ${
                          isPurple
                            ? 'border-[#8157FF]/35 bg-[#8157FF]/15 text-[#C4B5FD]'
                            : 'border-[#35D6E8]/35 bg-[#35D6E8]/15 text-[#35D6E8]'
                        }`}
                      >
                        <Icon className="h-7 w-7" />
                      </div>
                      <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                        {service.detailedTitle}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#A3AAC0] sm:text-base">
                        {service.fullDescription}
                      </p>

                      <div>
                        <p className="mb-2.5 text-xs font-semibold tracking-wider text-white uppercase">
                          Relevant Tech Stack
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {service.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-white/10 bg-[#080B18]/80 px-3 py-1 text-xs font-medium text-[#35D6E8]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2">
                        <Link
                          to={`/contact?service=${encodeURIComponent(service.detailedTitle)}`}
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8157FF] to-[#35D6E8] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                        >
                          Discuss This Service
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>

                    {/* Right Benefits & Use Cases */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                      <div className="rounded-2xl border border-white/10 bg-[#080B18]/75 p-6">
                        <h3 className="text-sm font-bold tracking-wider text-[#35D6E8] uppercase">
                          Key Benefits
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {service.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2.5 text-sm text-[#A3AAC0]">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#35D6E8]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-[#080B18]/75 p-6">
                        <h3 className="text-sm font-bold tracking-wider text-[#C4B5FD] uppercase">
                          Common Use Cases
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {service.useCases.map((u) => (
                            <li key={u} className="flex items-start gap-2.5 text-sm text-[#A3AAC0]">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8157FF]" />
                              <span>{u}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="mt-10 bg-[#10162A]/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-widest text-[#8157FF] uppercase">
              Modern Foundations
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Our Technology Stack
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {FULL_TECH_STACK.map((tech, idx) => (
              <ScrollReveal key={tech.name} delay={idx * 0.03}>
                <div className="glass-card flex flex-col items-center rounded-2xl p-5 text-center transition hover:-translate-y-1">
                  <Cpu className="h-6 w-6 text-[#35D6E8]" />
                  <h3 className="mt-3 text-base font-bold text-white">{tech.name}</h3>
                  <p className="mt-1 text-xs text-[#A3AAC0]">{tech.category}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

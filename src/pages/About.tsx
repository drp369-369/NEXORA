import React from 'react';
import {
  Target,
  Eye,
  Compass,
  Code,
  Database,
  TrendingUp,
  Award,
} from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { CTASection } from '../components/CTASection';
import { CORE_VALUES, TEAM_MEMBERS } from '../data/nexoraData';

export const About: React.FC = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#8157FF]/20 blur-[110px]" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-widest text-[#35D6E8] uppercase">
            About NEXORA AI
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            We Build Technology <span className="text-gradient-brand">With Purpose.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A3AAC0] sm:text-lg">
            NEXORA AI is a next-generation technology company that helps businesses transform
            their operations through artificial intelligence, intelligent automation and advanced
            data analytics.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="glass-card rounded-3xl p-8 sm:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <span className="text-xs font-semibold tracking-widest text-[#8157FF] uppercase">
                    Our Story
                  </span>
                  <h2 className="mt-3 text-3xl font-extrabold text-white">
                    Making Intelligence Accessible to Every Business
                  </h2>
                </div>
                <div className="space-y-4 text-sm leading-relaxed text-[#A3AAC0] sm:text-base lg:col-span-7">
                  <p>
                    NEXORA AI was founded with a straightforward conviction: artificial
                    intelligence should not be locked behind massive enterprise budgets or
                    unnecessary complexity.
                  </p>
                  <p>
                    From ambitious startups and growing SMBs to established enterprises, our
                    mission is to simplify complex business processes, unlock the power of data,
                    and deliver intuitive software systems that teams actually enjoy using.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <ScrollReveal>
              <div className="glass-card h-full rounded-3xl p-8">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#8157FF]/20 text-[#C4B5FD]">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white">Our Mission</h3>
                <p className="mt-3 text-base leading-relaxed text-[#A3AAC0]">
                  To simplify complex business processes, unlock the power of data, and make
                  intelligent technology accessible to businesses of every size.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="glass-card h-full rounded-3xl p-8">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#35D6E8]/20 text-[#35D6E8]">
                  <Eye className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white">Our Vision</h3>
                <p className="mt-3 text-base leading-relaxed text-[#A3AAC0]">
                  To create a future where businesses operate smarter, faster and more efficiently
                  through AI-powered innovation.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#10162A]/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-widest text-[#35D6E8] uppercase">
              What Guides Us
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Our Core Values
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((val, idx) => (
              <ScrollReveal key={val.title} delay={idx * 0.05}>
                <div className="glass-card h-full rounded-2xl p-6 text-center">
                  <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8157FF]/25 to-[#35D6E8]/20 text-[#35D6E8]">
                    <Award className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{val.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A3AAC0]">
                    {val.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold tracking-widest text-[#8157FF] uppercase">
              Methodology
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Our Approach
            </h2>
            <p className="mt-4 text-base text-[#A3AAC0]">
              We combine software engineering, applied data science, and practical business strategy
              so every solution delivers measurable value.
            </p>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <ScrollReveal>
              <div className="glass-card rounded-2xl p-6">
                <Code className="h-7 w-7 text-[#8157FF]" />
                <h3 className="mt-4 text-xl font-bold text-white">Scalable Engineering</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A3AAC0]">
                  Clean, modular architectures built with modern frameworks, automated testing, and
                  cloud-native deployment pipelines.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.07}>
              <div className="glass-card rounded-2xl p-6">
                <Database className="h-7 w-7 text-[#35D6E8]" />
                <h3 className="mt-4 text-xl font-bold text-white">Applied Data Science</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A3AAC0]">
                  Rigorous data modeling, validation, and machine learning pipelines grounded in
                  real operational telemetry.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <div className="glass-card rounded-2xl p-6">
                <TrendingUp className="h-7 w-7 text-[#A78BFA]" />
                <h3 className="mt-4 text-xl font-bold text-white">Business Strategy</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A3AAC0]">
                  Every feature and model is aligned to clear business outcomes—reducing friction,
                  cost, and time to insight.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-[#10162A]/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-widest text-[#35D6E8] uppercase">
              Leadership (Fictional Demo Profiles)
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Meet the NEXORA Team
            </h2>
            <p className="mt-3 text-xs text-[#A3AAC0]">
              Fictional leadership personas created for this academic prototype.
            </p>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member, idx) => (
              <ScrollReveal key={member.id} delay={idx * 0.06}>
                <div className="glass-card flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${member.accent} text-lg font-extrabold text-white shadow-lg`}
                    >
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{member.name}</h3>
                      <p className="text-xs font-semibold text-[#35D6E8]">{member.role}</p>
                    </div>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#C4B5FD]">
                    <Compass className="h-3.5 w-3.5" />
                    <span>{member.specialty}</span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#A3AAC0]">{member.bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        heading="Let's Create Something Extraordinary."
        description="Partner with NEXORA AI to turn ambitious ideas into intelligent, scalable software."
      />
    </div>
  );
};

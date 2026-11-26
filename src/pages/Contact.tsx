import React from 'react';
import { Mail, MapPin, Clock, Info } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { ScrollReveal } from '../components/ScrollReveal';

export const Contact: React.FC = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-14 sm:pt-24 sm:pb-16">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#8157FF]/20 blur-[110px]" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-widest text-[#35D6E8] uppercase">
            Contact Us
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let's Start a <span className="text-gradient-brand">Conversation.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A3AAC0] sm:text-lg">
            Have an idea, a challenge or a project in mind? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Form */}
            <ScrollReveal className="lg:col-span-7">
              <ContactForm />
            </ScrollReveal>

            {/* Demo Contact Details + Stylized Map */}
            <ScrollReveal delay={0.1} className="space-y-6 lg:col-span-5">
              <div className="glass-card rounded-3xl p-6 sm:p-8">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#35D6E8]/30 bg-[#35D6E8]/10 px-3 py-1 text-[11px] font-semibold text-[#35D6E8]">
                  <Info className="h-3.5 w-3.5" />
                  Fictional Demo Information
                </div>
                <h2 className="text-xl font-bold text-white">Direct Channels</h2>
                <p className="mt-2 text-xs leading-relaxed text-[#A3AAC0]">
                  The contact details below are fictional demonstration content for this academic
                  prototype.
                </p>

                <ul className="mt-6 space-y-5">
                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8157FF]/15 text-[#C4B5FD]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#A3AAC0] uppercase">Email</p>
                      <a
                        href="mailto:hello@nexoraai.example"
                        className="mt-0.5 block text-sm font-semibold text-white transition hover:text-[#35D6E8]"
                      >
                        hello@nexoraai.example
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#35D6E8]/15 text-[#35D6E8]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#A3AAC0] uppercase">Location</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        Bengaluru, India (Demo Hub)
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8157FF]/15 text-[#C4B5FD]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#A3AAC0] uppercase">
                        Business Hours
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        Monday–Friday, 9 AM–6 PM
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Stylized Tech Map Illustration */}
              <div className="glass-card relative overflow-hidden rounded-3xl p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    Bengaluru Tech Corridor (Conceptual Map)
                  </span>
                  <span className="text-[11px] text-[#35D6E8]">12.97° N, 77.59° E</span>
                </div>
                <div className="relative h-48 overflow-hidden rounded-2xl border border-white/10 bg-[#080B18]">
                  <div className="bg-grid-pattern absolute inset-0 opacity-80" />
                  <svg
                    viewBox="0 0 400 200"
                    className="relative z-10 h-full w-full"
                    aria-hidden="true"
                  >
                    <path
                      d="M20 150 Q 120 110, 200 100 T 380 55"
                      fill="none"
                      stroke="#8157FF"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                      opacity="0.7"
                    />
                    <path
                      d="M40 40 Q 150 90, 200 100 T 350 160"
                      fill="none"
                      stroke="#35D6E8"
                      strokeWidth="1.8"
                      opacity="0.55"
                    />
                    <circle cx="200" cy="100" r="28" fill="#8157FF" opacity="0.16" />
                    <circle cx="200" cy="100" r="14" fill="#35D6E8" opacity="0.28" />
                    <circle cx="200" cy="100" r="6" fill="#FFFFFF" />
                  </svg>
                  <div className="glass-panel absolute bottom-3 left-3 z-20 rounded-xl px-3 py-1.5 text-[11px] font-medium text-white">
                    NEXORA AI · Conceptual Innovation Hub
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

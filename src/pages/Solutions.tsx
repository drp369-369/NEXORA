import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { ProductCard } from '../components/ProductCard';
import { CTASection } from '../components/CTASection';
import { SOLUTIONS } from '../data/nexoraData';

export const Solutions: React.FC = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-[#8157FF]/22 blur-[110px]" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-widest text-[#35D6E8] uppercase">
            NEXORA Product Suite (Fictional Concepts)
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Intelligent Products Built for{' '}
            <span className="text-gradient-brand">Modern Operations</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A3AAC0] sm:text-lg">
            Explore our three conceptual AI platforms—designed to automate workflows, surface
            real-time business intelligence, and elevate customer support.
          </p>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {SOLUTIONS.map((product, idx) => (
              <ScrollReveal key={product.id} delay={idx * 0.08}>
                <ProductCard product={product} detailed />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading="Want to See These Solutions in Action?"
        description="Request a conceptual walkthrough with our team to explore how NEXORA Flow, Insights, and Assist can be tailored to your workflow."
        primaryLabel="Request a Demo"
      />
    </div>
  );
};

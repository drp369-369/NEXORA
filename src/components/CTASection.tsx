import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare } from 'lucide-react';

interface CTASectionProps {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  heading = "Ready to Build What's Next?",
  description = "Let's turn your next big idea into an intelligent digital solution.",
  primaryLabel = 'Start a Project',
  primaryTo = '/contact',
  secondaryLabel = 'Contact Us',
  secondaryTo = '/contact',
}) => {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#10162A] via-[#131A35] to-[#080B18] p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#8157FF]/25 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#35D6E8]/20 blur-[90px]" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A3AAC0] sm:text-lg">
              {description}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to={primaryTo}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8157FF] to-[#35D6E8] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8157FF]/25 transition hover:scale-[1.02] sm:w-auto"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={secondaryTo}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10 sm:w-auto"
              >
                <MessageSquare className="h-4 w-4 text-[#35D6E8]" />
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Quote } from 'lucide-react';
import type { TestimonialItem } from '../data/nexoraData';

interface TestimonialCardProps {
  item: TestimonialItem;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ item }) => {
  return (
    <div className="glass-card flex h-full flex-col justify-between rounded-2xl p-6">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8157FF]/15 text-[#A78BFA]">
            <Quote className="h-5 w-5" />
          </div>
          <span className="rounded-full border border-[#35D6E8]/25 bg-[#35D6E8]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#35D6E8] uppercase">
            Sample Testimonial
          </span>
        </div>
        <p className="text-sm leading-relaxed text-[#A3AAC0]">“{item.quote}”</p>
      </div>

      <div className="mt-6 border-t border-white/10 pt-4">
        <p className="text-sm font-bold text-white">{item.roleTitle}</p>
        <p className="text-xs text-[#A3AAC0]">
          {item.personaName} · {item.companyType}
        </p>
      </div>
    </div>
  );
};

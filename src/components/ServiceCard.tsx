import React from 'react';
import { Link } from 'react-router-dom';
import {
  BrainCircuit,
  Workflow,
  BarChart3,
  Code2,
  BotMessageSquare,
  CloudCog,
  ArrowRight,
} from 'lucide-react';
import type { ServiceItem } from '../data/nexoraData';

const ICON_MAP = {
  BrainCircuit,
  Workflow,
  BarChart3,
  Code2,
  BotMessageSquare,
  CloudCog,
};

interface ServiceCardProps {
  service: ServiceItem;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const Icon = ICON_MAP[service.iconName];
  const isPurple = service.accent === 'purple';

  return (
    <div className="glass-card group relative flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5">
      <div>
        <div
          className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${
            isPurple
              ? 'border-[#8157FF]/30 bg-[#8157FF]/15 text-[#A78BFA]'
              : 'border-[#35D6E8]/30 bg-[#35D6E8]/15 text-[#35D6E8]'
          }`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-white">{service.title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#A3AAC0]">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-white/5">
        <Link
          to={`/services#${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#35D6E8] transition-colors group-hover:text-white"
        >
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
};

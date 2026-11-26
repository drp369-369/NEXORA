import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import type { SolutionProduct } from '../data/nexoraData';
import { ProductMockup } from './ProductMockup';

interface ProductCardProps {
  product: SolutionProduct;
  detailed?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, detailed = false }) => {
  const isPurple = product.accent === 'purple';

  return (
    <div className="glass-card flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <span
            className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
              isPurple
                ? 'border-[#8157FF]/35 bg-[#8157FF]/15 text-[#C4B5FD]'
                : 'border-[#35D6E8]/35 bg-[#35D6E8]/15 text-[#35D6E8]'
            }`}
          >
            {product.badge}
          </span>
        </div>

        <h3 className="text-2xl font-bold text-white">{product.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#A3AAC0]">
          {detailed ? product.overview : product.tagline}
        </p>

        <div className="mt-5">
          <ProductMockup type={product.mockupType} />
        </div>

        {detailed && (
          <div className="mt-6 space-y-4">
            <div>
              <h4 className="text-xs font-semibold tracking-wider text-white uppercase">
                Key Features
              </h4>
              <ul className="mt-2 space-y-2">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-[#A3AAC0]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#35D6E8]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-wider text-white uppercase">
                Business Benefits
              </h4>
              <ul className="mt-2 space-y-2">
                {product.benefits.map((ben) => (
                  <li key={ben} className="flex items-start gap-2 text-xs text-[#A3AAC0]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8157FF]" />
                    <span>{ben}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 border-t border-white/10 pt-4">
        <Link
          to={detailed ? `/contact?product=${encodeURIComponent(product.name)}` : '/solutions'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#8157FF]/60 hover:bg-[#8157FF]/20"
        >
          {detailed ? 'Get a Demo' : `Explore ${product.name}`}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};

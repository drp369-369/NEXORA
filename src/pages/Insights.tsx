import React, { useState } from 'react';
import { Calendar, Clock, ArrowRight, X, BookOpen } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { CTASection } from '../components/CTASection';
import { INSIGHTS_ARTICLES, type InsightArticle } from '../data/nexoraData';

export const Insights: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  const categories = ['All', ...Array.from(new Set(INSIGHTS_ARTICLES.map((a) => a.category)))];
  const featured = INSIGHTS_ARTICLES.find((a) => a.featured) || INSIGHTS_ARTICLES[0];

  const filteredArticles =
    selectedCategory === 'All'
      ? INSIGHTS_ARTICLES
      : INSIGHTS_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-14 sm:pt-24 sm:pb-16">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-widest text-[#35D6E8] uppercase">
            NEXORA Editorial (Demo Content)
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Insights for an <span className="text-gradient-brand">Intelligent Future.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A3AAC0] sm:text-lg">
            Educational articles and perspectives on artificial intelligence, automation, data
            analytics, and scalable software architecture.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="glass-card overflow-hidden rounded-3xl">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div
                  className={`flex min-h-[240px] flex-col justify-between bg-gradient-to-br ${featured.gradient} p-8 lg:col-span-5`}
                >
                  <span className="inline-flex w-fit rounded-full border border-white/20 bg-black/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    Featured Article · {featured.category}
                  </span>
                  <div className="mt-8">
                    <BookOpen className="h-10 w-10 text-white/80" />
                  </div>
                </div>
                <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#A3AAC0]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#35D6E8]" />
                        {featured.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#8157FF]" />
                        {featured.readingTime}
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                      {featured.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#A3AAC0] sm:text-base">
                      {featured.excerpt}
                    </p>
                  </div>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(featured)}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8157FF] to-[#35D6E8] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                    >
                      Read Featured Article
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Category Filter + Grid */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  selectedCategory === cat
                    ? 'bg-[#8157FF] text-white shadow-lg shadow-[#8157FF]/25'
                    : 'border border-white/10 bg-[#10162A]/70 text-[#A3AAC0] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article, idx) => (
              <ScrollReveal key={article.id} delay={idx * 0.05}>
                <article className="glass-card flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1">
                  {/* Visual Header */}
                  <div
                    className={`relative h-40 bg-gradient-to-br ${article.gradient} p-5 flex flex-col justify-between`}
                  >
                    <span className="inline-flex w-fit rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-3 text-[11px] text-white/85">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.readingTime}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-lg font-bold leading-snug text-white">
                        {article.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A3AAC0]">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#35D6E8] transition hover:text-white"
                      >
                        Read More
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <div className="glass-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="absolute top-5 right-5 rounded-xl border border-white/10 bg-[#080B18]/80 p-2 text-[#A3AAC0] transition hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="inline-flex rounded-full border border-[#35D6E8]/30 bg-[#35D6E8]/10 px-3 py-1 text-xs font-semibold text-[#35D6E8]">
              {activeArticle.category}
            </span>
            <h2 id="article-modal-title" className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
              {activeArticle.title}
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#A3AAC0]">
              <span>{activeArticle.author}</span>
              <span>·</span>
              <span>{activeArticle.date}</span>
              <span>·</span>
              <span>{activeArticle.readingTime}</span>
            </div>

            <div className="mt-6 space-y-4 border-t border-white/10 pt-6 text-sm leading-relaxed text-[#A3AAC0] sm:text-base">
              {activeArticle.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      <CTASection />
    </div>
  );
};

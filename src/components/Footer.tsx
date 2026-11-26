import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  MapPin,
  Clock,
  Linkedin,
  Twitter,
  Github,
  CheckCircle2,
  AlertCircle,
  X,
  ArrowRight,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SERVICES } from '../data/nexoraData';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailRegex.test(trimmed)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setErrorMsg('');
    setEmail('');
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#060813]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo showSubtext />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#A3AAC0]">
              Intelligence That Moves Business Forward. NEXORA AI empowers organizations with
              practical artificial intelligence, automation, and analytics solutions.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <p className="mb-2.5 text-xs font-semibold tracking-wider text-white uppercase">
                Subscribe to Insights
              </p>
              <form onSubmit={handleSubscribe} noValidate className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="you@company.example"
                  aria-label="Email address for newsletter"
                  className="w-full rounded-xl border border-white/10 bg-[#10162A] px-3.5 py-2.5 text-sm text-white placeholder-[#A3AAC0]/60 focus:border-[#8157FF] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8157FF] to-[#35D6E8] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Subscribe
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
              {status === 'error' && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errorMsg}
                </p>
              )}
              {status === 'success' && (
                <p className="mt-2 flex items-start gap-1.5 text-xs text-emerald-400">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    Demo subscription confirmed! No actual email has been sent (academic prototype).
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A3AAC0]">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="transition hover:text-white">
                  Solutions
                </Link>
              </li>
              <li>
                <Link to="/insights" className="transition hover:text-white">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A3AAC0]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="transition hover:text-[#35D6E8]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Demo Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Demo Contact Info
            </h3>
            <p className="text-xs text-[#A3AAC0]/80">
              Fictional demonstration details for academic prototype:
            </p>
            <ul className="space-y-3 text-sm text-[#A3AAC0]">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#35D6E8] shrink-0" />
                <a
                  href="mailto:hello@nexoraai.example"
                  className="transition hover:text-white"
                >
                  hello@nexoraai.example
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#8157FF] shrink-0" />
                <span>Bengaluru, India (Demo Hub)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#35D6E8] shrink-0" />
                <span>Mon–Fri, 9 AM–6 PM</span>
              </li>
            </ul>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="NEXORA AI LinkedIn (Demo Link)"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#10162A] text-[#A3AAC0] transition hover:border-[#8157FF]/60 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="NEXORA AI X / Twitter (Demo Link)"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#10162A] text-[#A3AAC0] transition hover:border-[#35D6E8]/60 hover:text-white"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="NEXORA AI GitHub (Demo Link)"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#10162A] text-[#A3AAC0] transition hover:border-[#8157FF]/60 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A3AAC0] sm:flex-row">
          <p>© 2026 NEXORA AI. Academic Prototype Demonstration — Fictional Brand & Content.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="transition hover:text-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="transition hover:text-white"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Legal Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div className="glass-card relative w-full max-w-lg rounded-2xl p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label="Close dialog"
              className="absolute top-4 right-4 rounded-lg p-1.5 text-[#A3AAC0] transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 id="legal-modal-title" className="text-xl font-bold text-white">
              {legalModal === 'privacy' ? 'Privacy Policy (Demo)' : 'Terms and Conditions (Demo)'}
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#A3AAC0]">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    This website is an academic prototype for the fictional startup{' '}
                    <strong className="text-white">NEXORA AI</strong>.
                  </p>
                  <p>
                    No personal data, contact form submissions, or newsletter signups are
                    transmitted to external servers or stored in a database. All form interactions
                    run locally in your browser for demonstration purposes only.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All company descriptions, metrics, testimonials, team profiles, and product
                    concepts presented on this site are fictional demonstration materials created
                    for a university assignment.
                  </p>
                  <p>
                    Metrics such as project counts and satisfaction targets are illustrative
                    prototype figures and do not represent verified commercial claims.
                  </p>
                </>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-xl bg-[#8157FF] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#6E44EE]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

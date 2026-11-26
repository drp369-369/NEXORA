import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { SERVICES } from '../data/nexoraData';

interface FormState {
  fullName: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  service?: string;
  message?: string;
}

export const ContactForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const preService = searchParams.get('service');
    const preProduct = searchParams.get('product');
    if (preService) {
      setForm((prev) => ({ ...prev, service: preService }));
    } else if (preProduct) {
      setForm((prev) => ({
        ...prev,
        service: 'Product Demo',
        message: `Interested in a demonstration of ${preProduct}.`,
      }));
    }
  }, [searchParams]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!form.service) {
      newErrors.service = 'Please select a service or topic.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      newErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="glass-card rounded-3xl p-8 text-center sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-white">Inquiry Received (Demo Mode)</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#A3AAC0]">
          Thank you, <span className="font-semibold text-white">{form.fullName}</span>. Your
          inquiry regarding <span className="text-[#35D6E8]">{form.service}</span> has been
          validated in this prototype.{' '}
          <strong className="text-white">
            Note: No actual email has been sent (academic demonstration form).
          </strong>
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({
              fullName: '',
              email: '',
              company: '',
              service: '',
              budget: '',
              message: '',
            });
            setErrors({});
          }}
          className="mt-7 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Send Another Demo Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="glass-card rounded-3xl p-6 sm:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white sm:text-2xl">Send Us a Message</h2>
        <p className="mt-1 text-xs text-[#A3AAC0]">
          Demo form only — submissions are validated locally and no real email is sent.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold text-white">
            Full Name <span className="text-[#35D6E8]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            value={form.fullName}
            onChange={(e) => {
              setForm({ ...form, fullName: e.target.value });
              if (errors.fullName) setErrors({ ...errors, fullName: undefined });
            }}
            placeholder="Alex Rivera"
            className="w-full rounded-xl border border-white/10 bg-[#080B18]/85 px-4 py-3 text-sm text-white placeholder-[#A3AAC0]/50 focus:border-[#8157FF] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5" /> {errors.fullName}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-white">
            Email Address <span className="text-[#35D6E8]">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            placeholder="alex@company.example"
            className="w-full rounded-xl border border-white/10 bg-[#080B18]/85 px-4 py-3 text-sm text-white placeholder-[#A3AAC0]/50 focus:border-[#8157FF] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
            </p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label htmlFor="company" className="mb-1.5 block text-xs font-semibold text-white">
            Company Name
          </label>
          <input
            id="company"
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Acme Innovations (Optional)"
            className="w-full rounded-xl border border-white/10 bg-[#080B18]/85 px-4 py-3 text-sm text-white placeholder-[#A3AAC0]/50 focus:border-[#8157FF] focus:outline-none"
          />
        </div>

        {/* Service Interested In */}
        <div>
          <label htmlFor="service" className="mb-1.5 block text-xs font-semibold text-white">
            Service Interested In <span className="text-[#35D6E8]">*</span>
          </label>
          <select
            id="service"
            value={form.service}
            onChange={(e) => {
              setForm({ ...form, service: e.target.value });
              if (errors.service) setErrors({ ...errors, service: undefined });
            }}
            className="w-full rounded-xl border border-white/10 bg-[#080B18]/85 px-4 py-3 text-sm text-white focus:border-[#8157FF] focus:outline-none"
          >
            <option value="">Select a service...</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.detailedTitle}>
                {s.detailedTitle}
              </option>
            ))}
            <option value="Product Demo">Product Demo (Flow / Insights / Assist)</option>
          </select>
          {errors.service && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5" /> {errors.service}
            </p>
          )}
        </div>

        {/* Project Budget */}
        <div className="sm:col-span-2">
          <label htmlFor="budget" className="mb-1.5 block text-xs font-semibold text-white">
            Project Budget (Optional)
          </label>
          <select
            id="budget"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-[#080B18]/85 px-4 py-3 text-sm text-white focus:border-[#8157FF] focus:outline-none"
          >
            <option value="">Prefer not to specify</option>
            <option value="Under $10k">Under \$10,000 (Prototype / MVP)</option>
            <option value="$10k - $25k">\$10,000 – \$25,000</option>
            <option value="$25k - $50k">\$25,000 – \$50,000</option>
            <option value="$50k+">\$50,000+ (Enterprise)</option>
          </select>
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-white">
            Message <span className="text-[#35D6E8]">*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            value={form.message}
            onChange={(e) => {
              setForm({ ...form, message: e.target.value });
              if (errors.message) setErrors({ ...errors, message: undefined });
            }}
            placeholder="Tell us about your goals, timeline, or technical challenges..."
            className="w-full rounded-xl border border-white/10 bg-[#080B18]/85 px-4 py-3 text-sm text-white placeholder-[#A3AAC0]/50 focus:border-[#8157FF] focus:outline-none"
          />
          {errors.message && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5" /> {errors.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8157FF] to-[#35D6E8] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8157FF]/25 transition hover:scale-[1.01]"
      >
        Submit Inquiry
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
};

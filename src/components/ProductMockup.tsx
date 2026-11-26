import React from 'react';
import {
  GitBranch,
  Zap,
  CheckCircle2,
  TrendingUp,
  Bot,
  Sparkles,
  Activity,
} from 'lucide-react';

interface ProductMockupProps {
  type: 'flow' | 'insights' | 'assist';
}

export const ProductMockup: React.FC<ProductMockupProps> = ({ type }) => {
  if (type === 'flow') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#080B18]/90 p-4 shadow-inner">
        <div className="mb-3 flex items-center justify-between border-b border-white/5 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[11px] font-medium text-[#A3AAC0]">Nexora Flow Canvas</span>
        </div>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between rounded-lg border border-[#8157FF]/30 bg-[#10162A] px-3 py-2">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-[#8157FF]" />
              <span className="text-xs font-medium text-white">Trigger: New Lead Webhook</span>
            </div>
            <span className="rounded bg-[#8157FF]/20 px-1.5 py-0.5 text-[10px] text-[#C4B5FD]">
              Active
            </span>
          </div>
          <div className="mx-auto h-3 w-[2px] bg-gradient-to-b from-[#8157FF] to-[#35D6E8]" />
          <div className="flex items-center justify-between rounded-lg border border-[#35D6E8]/30 bg-[#10162A] px-3 py-2">
            <div className="flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-[#35D6E8]" />
              <span className="text-xs font-medium text-white">AI Classifier & Enrichment</span>
            </div>
            <span className="text-[10px] text-[#35D6E8]">99.2% conf.</span>
          </div>
          <div className="mx-auto h-3 w-[2px] bg-gradient-to-b from-[#35D6E8] to-emerald-400" />
          <div className="flex items-center justify-between rounded-lg border border-emerald-500/25 bg-[#10162A] px-3 py-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span className="text-xs font-medium text-white">Sync CRM & Notify Team</span>
            </div>
            <span className="text-[10px] text-emerald-400">0.4s</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'insights') {
    const bars = [38, 56, 48, 72, 65, 88, 94];
    return (
      <div className="rounded-xl border border-white/10 bg-[#080B18]/90 p-4 shadow-inner">
        <div className="mb-3 flex items-center justify-between border-b border-white/5 pb-2.5">
          <div className="flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-[#35D6E8]" />
            <span className="text-[11px] font-medium text-white">Nexora Insights KPI</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
            <TrendingUp className="h-3 w-3" /> +24.6%
          </span>
        </div>
        <div className="mb-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/5 bg-[#10162A] p-2.5">
            <p className="text-[10px] text-[#A3AAC0]">Pipeline Velocity</p>
            <p className="mt-0.5 text-sm font-bold text-white">1.84x</p>
          </div>
          <div className="rounded-lg border border-white/5 bg-[#10162A] p-2.5">
            <p className="text-[10px] text-[#A3AAC0]">Anomaly Alerts</p>
            <p className="mt-0.5 text-sm font-bold text-[#35D6E8]">0 Critical</p>
          </div>
        </div>
        <div className="flex h-20 items-end gap-2 rounded-lg border border-white/5 bg-[#10162A]/60 p-3">
          {bars.map((height, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full">
              <div
                style={{ height: `${height}%` }}
                className="w-full rounded-t bg-gradient-to-t from-[#8157FF] to-[#35D6E8] opacity-90"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#080B18]/90 p-4 shadow-inner">
      <div className="mb-3 flex items-center justify-between border-b border-white/5 pb-2.5">
        <div className="flex items-center gap-1.5">
          <Bot className="h-3.5 w-3.5 text-[#8157FF]" />
          <span className="text-[11px] font-medium text-white">Nexora Assist Copilot</span>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] text-[#35D6E8]">
          <Sparkles className="h-3 w-3" /> Grounded RAG
        </span>
      </div>
      <div className="space-y-2.5 text-xs">
        <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-[#8157FF]/25 px-3 py-2 text-white">
          How do I connect SSO to our workspace?
        </div>
        <div className="max-w-[90%] rounded-xl rounded-tl-sm border border-white/10 bg-[#10162A] px-3 py-2 text-[#A3AAC0]">
          <span className="font-semibold text-[#35D6E8]">Nexora Assist:</span> Navigate to{' '}
          <span className="text-white">Settings → Security</span> and upload your SAML 2.0
          metadata XML. Need me to open the guide?
        </div>
        <div className="flex items-center justify-between rounded-lg border border-white/5 bg-[#10162A]/60 px-2.5 py-1.5 text-[10px] text-[#A3AAC0]">
          <span>Resolution time: 1.2s</span>
          <span className="text-emerald-400">Verified Docs</span>
        </div>
      </div>
    </div>
  );
};

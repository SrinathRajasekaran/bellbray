import React from 'react';
import { Phone, MessageSquare, ClipboardCheck } from 'lucide-react';
import { BELLBRAY_CONFIG } from '../data/bellbrayData';

interface MobileQuickBarProps {
  onOpenAssessment: () => void;
}

export const MobileQuickBar: React.FC<MobileQuickBarProps> = ({ onOpenAssessment }) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-neutral-200 px-3 py-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] shadow-2xl flex items-center justify-between gap-2">
      {/* 1. Quick Call */}
      <a
        href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
        className="flex-1 flex flex-col items-center justify-center py-1.5 px-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 active:scale-95 transition-all"
        aria-label="Call Bellbray"
      >
        <Phone className="w-4 h-4 text-[#F5A623] mb-0.5" />
        <span className="text-[10px] font-bold uppercase tracking-wider">Call</span>
      </a>

      {/* 2. WhatsApp Direct */}
      <a
        href={`https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="flex-1 flex flex-col items-center justify-center py-1.5 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 active:scale-95 transition-all"
        aria-label="WhatsApp Bellbray"
      >
        <MessageSquare className="w-4 h-4 text-emerald-600 mb-0.5" />
        <span className="text-[10px] font-bold uppercase tracking-wider">WhatsApp</span>
      </a>

      {/* 3. Assessment Modal Trigger */}
      <button
        onClick={onOpenAssessment}
        className="flex-[1.4] flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-[11px] uppercase tracking-wider shadow-sm active:scale-95 transition-all cursor-pointer"
        aria-label="Request Assessment"
      >
        <ClipboardCheck className="w-4 h-4" />
        <span>Assessment</span>
      </button>
    </div>
  );
};


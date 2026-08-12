"use client";

import React from "react";
import { Phone, MessageSquare, Sparkles } from "lucide-react";
import { BUSINESS_INFO, getGeneralWhatsAppUrl } from "@/data/gymData";

export default function MobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-bg/95 backdrop-blur-xl border-t border-surface-border p-3 shadow-2xl pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]">
      <div className="grid grid-cols-3 gap-2">
        {/* CALL */}
        <a
          href={`tel:${BUSINESS_INFO.primaryPhone}`}
          className="flex flex-col items-center justify-center py-2.5 px-2 rounded-xl bg-surface-card border border-surface-border text-luxury-light hover:text-gold active:bg-surface-hover transition-colors"
        >
          <Phone className="w-4 h-4 text-gold mb-1" />
          <span className="text-[10px] font-display font-bold uppercase tracking-wider">
            CALL
          </span>
        </a>

        {/* WHATSAPP */}
        <a
          href={getGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 px-2 rounded-xl bg-surface-card border border-surface-border text-luxury-light hover:text-gold active:bg-surface-hover transition-colors"
        >
          <MessageSquare className="w-4 h-4 text-gold mb-1" />
          <span className="text-[10px] font-display font-bold uppercase tracking-wider">
            WHATSAPP
          </span>
        </a>

        {/* JOIN / ENQUIRE */}
        <a
          href={getGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 px-2 rounded-xl bg-gold text-bg active:bg-gold-hover font-display font-extrabold uppercase shadow-gold-glow transition-all"
        >
          <Sparkles className="w-4 h-4 mb-1" />
          <span className="text-[10px] tracking-wider">ENQUIRE</span>
        </a>
      </div>
    </div>
  );
}

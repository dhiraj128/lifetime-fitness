import React from "react";
import { Phone, MessageSquare, MapPin } from "lucide-react";
import { BUSINESS_INFO, getGeneralWhatsAppUrl } from "@/data/gymData";

export default function HeroConversionBar() {
  return (
    <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 mb-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-surface-card/90 backdrop-blur-xl border border-surface-border p-4 sm:p-6 rounded-2xl shadow-card">
        
        {/* Call Action */}
        <a
          href={`tel:${BUSINESS_INFO.primaryPhone}`}
          className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-hover/80 transition-all group border border-transparent hover:border-gold/30"
        >
          <div className="p-3 rounded-lg bg-gold/10 text-gold group-hover:bg-gold group-hover:text-bg transition-all">
            <Phone className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-xs uppercase tracking-wider text-luxury-muted font-display font-semibold">
              CALL US NOW
            </span>
            <span className="block text-lg font-display font-bold text-luxury-light group-hover:text-gold transition-colors">
              {BUSINESS_INFO.primaryPhoneFormatted}
            </span>
          </div>
        </a>

        {/* WhatsApp Action */}
        <a
          href={getGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-hover/80 transition-all group border border-transparent hover:border-gold/30"
        >
          <div className="p-3 rounded-lg bg-gold/10 text-gold group-hover:bg-gold group-hover:text-bg transition-all">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-xs uppercase tracking-wider text-luxury-muted font-display font-semibold">
              WHATSAPP ENQUIRY
            </span>
            <span className="block text-lg font-display font-bold text-luxury-light group-hover:text-gold transition-colors">
              Chat With Us Directly
            </span>
          </div>
        </a>

        {/* Location Action */}
        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-hover/80 transition-all group border border-transparent hover:border-gold/30"
        >
          <div className="p-3 rounded-lg bg-gold/10 text-gold group-hover:bg-gold group-hover:text-bg transition-all">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-xs uppercase tracking-wider text-luxury-muted font-display font-semibold">
              DIRECTIONS
            </span>
            <span className="block text-lg font-display font-bold text-luxury-light group-hover:text-gold transition-colors">
              Chakkar Chowk, Muzaffarpur
            </span>
          </div>
        </a>

      </div>
    </div>
  );
}

"use client";

import React, { useEffect } from "react";
import { X, Phone, MessageSquare, MapPin } from "lucide-react";
import { BUSINESS_INFO, getGeneralWhatsAppUrl } from "@/data/gymData";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { name: string; href: string }[];
}

export default function MobileMenu({ isOpen, onClose, navLinks }: MobileMenuProps) {
  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-bg/95 backdrop-blur-xl md:hidden transition-all duration-300">
      {/* Top Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-surface-border">
        <div>
          <span className="block font-display font-bold text-xl tracking-wider text-luxury-light">
            LIFETIME <span className="text-gold">FITNESS</span>
          </span>
          <span className="block text-[10px] tracking-widest text-gold uppercase font-medium">
            THE LUXURY FITNESS STUDIO
          </span>
        </div>
        <button
          onClick={onClose}
          aria-label="Close Navigation Menu"
          className="p-2 text-luxury-light hover:text-gold transition-colors rounded-full bg-surface-card border border-surface-border"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between">
        <nav className="space-y-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={onClose}
              className="block text-2xl font-display font-bold text-luxury-light hover:text-gold tracking-wide transition-colors py-1"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Section */}
        <div className="pt-8 border-t border-surface-border space-y-4">
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gold hover:bg-gold-hover text-bg font-display font-bold tracking-wider uppercase transition-all shadow-gold-glow"
          >
            <MessageSquare className="w-5 h-5" />
            JOIN / ENQUIRE
          </a>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href={`tel:${BUSINESS_INFO.primaryPhone}`}
              className="flex items-center justify-center gap-2 py-3 rounded-lg bg-surface-card border border-surface-border text-luxury-light text-sm font-medium hover:border-gold/50 transition-colors"
            >
              <Phone className="w-4 h-4 text-gold" />
              Call Now
            </a>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 rounded-lg bg-surface-card border border-surface-border text-luxury-light text-sm font-medium hover:border-gold/50 transition-colors"
            >
              <MapPin className="w-4 h-4 text-gold" />
              Directions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

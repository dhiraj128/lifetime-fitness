import React from "react";
import { Instagram, Facebook, Phone, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/data/gymData";

export default function Footer() {
  const FOOTER_LINKS = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Classes", href: "#classes" },
    { name: "Facilities", href: "#facilities" },
    { name: "Membership", href: "#membership" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-surface border-t border-surface-border pt-16 pb-24 md:pb-12 text-luxury-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-surface-border">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <span className="block font-display font-extrabold text-2xl tracking-wider text-luxury-light">
                LIFETIME <span className="text-gold">FITNESS</span>
              </span>
              <span className="block text-[10px] tracking-[0.25em] text-gold uppercase font-medium mt-0.5">
                {BUSINESS_INFO.tagline}
              </span>
            </div>
            <p className="text-sm font-body leading-relaxed max-w-sm">
              Muzaffarpur's premier luxury fitness studio, offering high-intensity conditioning, personal coaching, group fitness, strength training, and recovery amenities.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="p-2.5 rounded-full bg-surface-card border border-surface-border text-luxury-light hover:text-gold hover:border-gold transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Profile"
                className="p-2.5 rounded-full bg-surface-card border border-surface-border text-luxury-light hover:text-gold hover:border-gold transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-display font-bold text-luxury-light uppercase tracking-wider text-xs mb-4">
              QUICK NAVIGATION
            </h4>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-gold transition-colors font-body inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display font-bold text-luxury-light uppercase tracking-wider text-xs mb-4">
              STUDIO LOCATION
            </h4>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
              <span>{BUSINESS_INFO.addressShort}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <span>{BUSINESS_INFO.primaryPhoneFormatted}</span>
            </div>
            <div className="pt-2 text-xs text-luxury-muted">
              <span>{BUSINESS_INFO.closingInfo}</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
          <p className="font-body">
            © 2026 Lifetime Fitness Gym. All rights reserved.
          </p>
          <p className="font-display uppercase tracking-widest text-[10px] text-gold">
            Chakkar Chowk, Muzaffarpur, Bihar
          </p>
        </div>

      </div>
    </footer>
  );
}

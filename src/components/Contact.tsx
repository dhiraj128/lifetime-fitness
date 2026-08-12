import React from "react";
import { Phone, MessageSquare, MapPin, Clock, Instagram, Facebook, Navigation } from "lucide-react";
import { BUSINESS_INFO, getGeneralWhatsAppUrl } from "@/data/gymData";
import EnquiryForm from "./EnquiryForm";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: Contact Details */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-xs font-display font-semibold uppercase tracking-[0.25em] text-gold">
                VISIT LIFETIME FITNESS
              </span>
              <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-luxury-light uppercase mt-2 leading-tight">
                READY TO <br />
                <span className="text-transparent bg-clip-text bg-gold-gradient">
                  LEVEL UP?
                </span>
              </h2>
              <p className="text-base text-luxury-muted font-body mt-3">
                Visit our studio at Chakkar Chowk or send us an enquiry directly. We look forward to welcoming you.
              </p>
            </div>

            {/* Business Info Cards */}
            <div className="space-y-4">
              
              {/* Address Card */}
              <div className="p-6 rounded-2xl bg-surface-card border border-surface-border flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gold/10 text-gold shrink-0 mt-1">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-xs font-display font-bold uppercase tracking-wider text-gold">
                    LOCATION ADDRESS
                  </span>
                  <span className="block text-base font-display font-bold text-luxury-light mt-1">
                    {BUSINESS_INFO.addressFull}
                  </span>
                  <span className="block text-xs text-luxury-muted font-body mt-1">
                    {BUSINESS_INFO.addressDetailed}
                  </span>
                </div>
              </div>

              {/* Phone Numbers Card */}
              <div className="p-6 rounded-2xl bg-surface-card border border-surface-border flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gold/10 text-gold shrink-0 mt-1">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-xs font-display font-bold uppercase tracking-wider text-gold">
                    PHONE & ENQUIRIES
                  </span>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 mt-1">
                    <a
                      href={`tel:${BUSINESS_INFO.primaryPhone}`}
                      className="text-base font-display font-bold text-luxury-light hover:text-gold transition-colors"
                    >
                      Primary: {BUSINESS_INFO.primaryPhoneFormatted}
                    </a>
                    <a
                      href={`tel:${BUSINESS_INFO.secondaryPhone}`}
                      className="text-base font-display font-bold text-luxury-light hover:text-gold transition-colors"
                    >
                      Secondary: {BUSINESS_INFO.secondaryPhone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Opening Info Card */}
              <div className="p-6 rounded-2xl bg-surface-card border border-surface-border flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gold/10 text-gold shrink-0 mt-1">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-xs font-display font-bold uppercase tracking-wider text-gold">
                    STUDIO HOURS
                  </span>
                  <span className="block text-base font-display font-bold text-luxury-light mt-1">
                    {BUSINESS_INFO.closingInfo}
                  </span>
                </div>
              </div>

            </div>

            {/* Quick Contact Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <a
                href={`tel:${BUSINESS_INFO.primaryPhone}`}
                className="flex flex-col items-center justify-center p-3 rounded-xl bg-surface-card border border-surface-border hover:border-gold text-luxury-light hover:text-gold transition-colors text-center"
              >
                <Phone className="w-5 h-5 text-gold mb-1" />
                <span className="text-xs font-display font-bold uppercase">CALL NOW</span>
              </a>

              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-3 rounded-xl bg-surface-card border border-surface-border hover:border-gold text-luxury-light hover:text-gold transition-colors text-center"
              >
                <MessageSquare className="w-5 h-5 text-gold mb-1" />
                <span className="text-xs font-display font-bold uppercase">WHATSAPP</span>
              </a>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-3 rounded-xl bg-surface-card border border-surface-border hover:border-gold text-luxury-light hover:text-gold transition-colors text-center"
              >
                <Navigation className="w-5 h-5 text-gold mb-1" />
                <span className="text-xs font-display font-bold uppercase">DIRECTIONS</span>
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-3 rounded-xl bg-surface-card border border-surface-border hover:border-gold text-luxury-light hover:text-gold transition-colors text-center"
              >
                <Instagram className="w-5 h-5 text-gold mb-1" />
                <span className="text-xs font-display font-bold uppercase">INSTAGRAM</span>
              </a>
            </div>

          </div>

          {/* Column 2: Lead Enquiry Form */}
          <div className="lg:col-span-6">
            <EnquiryForm />
          </div>

        </div>

      </div>
    </section>
  );
}

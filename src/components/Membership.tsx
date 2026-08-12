import React from "react";
import { MessageSquare, Shield, Sparkles, CheckCircle2 } from "lucide-react";
import { getMembershipWhatsAppUrl } from "@/data/gymData";

export default function Membership() {
  const PERKS = [
    "Full access to modern weight floor & cardio zone",
    "Access to group studio classes (HIIT, Zumba, Yoga, CrossFit)",
    "Clean, luxury environment & friendly studio staff",
    "Sauna & Steam Bath recovery facility access",
    "Locker rooms & parking access",
    "Personalized onboarding & studio tour",
  ];

  return (
    <section id="membership" className="py-24 bg-surface/60 border-y border-surface-border relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 blur-[180px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Card Frame */}
        <div className="max-w-4xl mx-auto p-8 sm:p-14 rounded-3xl bg-surface-card border border-surface-border shadow-card relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Shield className="w-64 h-64 text-gold" />
          </div>

          <div className="space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-display font-semibold uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                MEMBERSHIP EXPERIENCE
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-luxury-light uppercase leading-tight">
                PLANS BUILT <br />
                <span className="text-transparent bg-clip-text bg-gold-gradient">
                  AROUND YOU.
                </span>
              </h2>
              <p className="text-base sm:text-lg text-luxury-muted font-body mt-4 max-w-2xl">
                Ask our team about current membership options, tailored plans, seasonal offers, and studio walkthroughs.
              </p>
            </div>

            {/* Included Perks Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-surface-border">
              {PERKS.map((perk, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-sm font-medium text-luxury-light">{perk}</span>
                </div>
              ))}
            </div>

            {/* Action CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-2">
              <div>
                <span className="block text-xs font-display uppercase tracking-widest text-gold font-bold">
                  TRANSPARENT & TAILORED PRICING
                </span>
                <span className="block text-sm text-luxury-muted font-body">
                  Contact our studio team on WhatsApp for current plans.
                </span>
              </div>

              <a
                href={getMembershipWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gold hover:bg-gold-hover text-bg font-display font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-gold-glow hover:shadow-gold-glow-lg shrink-0"
              >
                <MessageSquare className="w-5 h-5" />
                GET MEMBERSHIP DETAILS
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

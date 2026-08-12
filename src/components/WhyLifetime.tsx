import React from "react";
import { FEATURES } from "@/data/gymData";
import { Cpu, Users, Sparkles, Activity } from "lucide-react";

const ICONS = [Cpu, Users, Sparkles, Activity];

export default function WhyLifetime() {
  return (
    <section className="py-20 bg-surface/40 border-y border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-display font-semibold uppercase tracking-[0.25em] text-gold">
            WHY LIFETIME FITNESS
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-luxury-light uppercase mt-2">
            DESIGNED FOR <span className="text-gold">EXCELLENCE.</span>
          </h2>
          <p className="text-sm sm:text-base text-luxury-muted font-body mt-3">
            Four core pillars that set our luxury fitness studio apart in Muzaffarpur.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feat, idx) => {
            const IconComp = ICONS[idx % ICONS.length];
            return (
              <div
                key={feat.number}
                className="relative p-8 rounded-2xl bg-surface-card border border-surface-border hover:border-gold/50 transition-all duration-300 group hover:-translate-y-1 shadow-card flex flex-col justify-between"
              >
                <div>
                  {/* Top Row: Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display font-extrabold text-3xl text-gold/40 group-hover:text-gold transition-colors">
                      {feat.number}
                    </span>
                    <div className="p-3 rounded-xl bg-gold/10 text-gold group-hover:bg-gold group-hover:text-bg transition-colors">
                      <IconComp className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-extrabold text-xl text-luxury-light uppercase tracking-wider mb-3 group-hover:text-gold transition-colors">
                    {feat.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-luxury-muted leading-relaxed font-body">
                    {feat.description}
                  </p>
                </div>

                {/* Bottom Border Accent */}
                <div className="w-0 group-hover:w-full h-1 bg-gold transition-all duration-500 rounded-full mt-6" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

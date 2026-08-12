import React from "react";
import { Star, MessageSquare, Award, Clock } from "lucide-react";
import { BUSINESS_INFO } from "@/data/gymData";

export default function TrustStats() {
  const STATS = [
    {
      value: `${BUSINESS_INFO.rating}★`,
      label: "Google Rating",
      icon: Star,
    },
    {
      value: BUSINESS_INFO.reviewsCount,
      label: "Google Reviews",
      icon: MessageSquare,
    },
    {
      value: "15+",
      label: "Fitness Services",
      icon: Award,
    },
    {
      value: "9 PM",
      label: "Studio Closes",
      icon: Clock,
    },
  ];

  return (
    <section className="py-12 bg-surface/60 border-y border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {STATS.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center p-4 rounded-xl bg-surface-card/40 border border-surface-border/60 hover:border-gold/30 transition-all group"
              >
                <div className="p-3 rounded-full bg-gold/10 text-gold mb-3 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-6 h-6" />
                </div>
                <span className="font-display font-extrabold text-3xl sm:text-4xl text-luxury-light group-hover:text-gold transition-colors tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-display font-medium uppercase tracking-wider text-luxury-muted mt-1">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

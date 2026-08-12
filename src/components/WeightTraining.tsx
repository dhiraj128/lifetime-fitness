import React from "react";
import Image from "next/image";
import { Dumbbell, MessageSquare, ShieldCheck } from "lucide-react";
import { createWhatsAppUrl } from "@/data/gymData";

export default function WeightTraining() {
  return (
    <section className="py-24 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Image */}
          <div className="order-2 lg:order-1 relative h-[420px] sm:h-[500px] rounded-2xl overflow-hidden border border-surface-border shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
              alt="Weight Training & Modern Equipment Zone"
              fill
              className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
            
            <div className="absolute bottom-6 left-6 p-4 rounded-xl bg-surface-card/90 border border-surface-border backdrop-blur-md">
              <div className="flex items-center gap-3">
                <Dumbbell className="w-6 h-6 text-gold" />
                <div>
                  <span className="block font-display font-bold text-luxury-light text-sm uppercase">MODERN STRENGTH FLOOR</span>
                  <span className="block text-xs text-luxury-muted">Clean, spacious & motivating</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div>
              <span className="text-xs font-display font-semibold uppercase tracking-[0.25em] text-gold">
                STRENGTH & CONDITIONING
              </span>
              <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-luxury-light uppercase mt-2 leading-tight">
                BUILD <br />
                <span className="text-transparent bg-clip-text bg-gold-gradient">
                  STRENGTH.
                </span>
              </h2>
            </div>

            <p className="text-base sm:text-lg text-luxury-muted leading-relaxed font-body">
              Train with modern equipment in a clean and motivating environment designed to keep you consistent, safe, and continuously progressing.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-luxury-light text-sm font-medium">
                <ShieldCheck className="w-5 h-5 text-gold shrink-0" />
                <span>Well-maintained free weights, barbells & plate-loaded machines</span>
              </div>
              <div className="flex items-center gap-3 text-luxury-light text-sm font-medium">
                <ShieldCheck className="w-5 h-5 text-gold shrink-0" />
                <span>Spacious lifting platforms & ergonomic benches</span>
              </div>
              <div className="flex items-center gap-3 text-luxury-light text-sm font-medium">
                <ShieldCheck className="w-5 h-5 text-gold shrink-0" />
                <span>Supportive floor staff ensuring safety and clean equipment</span>
              </div>
            </div>

            <div className="pt-4">
              <a
                href={createWhatsAppUrl("Hi Lifetime Fitness Gym, I am interested in weight training. Please share the details.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gold hover:bg-gold-hover text-bg font-display font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-gold-glow hover:shadow-gold-glow-lg"
              >
                <MessageSquare className="w-5 h-5" />
                START TRAINING
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

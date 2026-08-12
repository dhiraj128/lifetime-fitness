import React from "react";
import Image from "next/image";
import { MessageSquare, Target, UserCheck, Flame } from "lucide-react";
import { getPersonalTrainingWhatsAppUrl } from "@/data/gymData";

export default function PersonalTraining() {
  return (
    <section className="py-24 bg-surface relative overflow-hidden border-y border-surface-border">
      {/* Background Ambient Glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-gold/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Content Column */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-display font-semibold uppercase tracking-[0.25em] text-gold">
                ONE-ON-ONE COACHING
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-luxury-light uppercase mt-2 leading-tight">
                YOUR GOALS. <br />
                <span className="text-transparent bg-clip-text bg-gold-gradient">
                  YOUR TRAINING.
                </span>
              </h2>
            </div>

            <p className="text-base sm:text-lg text-luxury-muted leading-relaxed font-body">
              Get focused support from knowledgeable trainers with a training experience built around your individual fitness goals, fitness level, and timeline.
            </p>

            {/* Feature List */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-surface-card border border-surface-border">
                <div className="p-2.5 rounded-lg bg-gold/10 text-gold shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-luxury-light text-base uppercase">Goal-Focused Programming</h4>
                  <p className="text-sm text-luxury-muted font-body mt-0.5">Customized training routines tuned specifically to your body and strength objectives.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-surface-card border border-surface-border">
                <div className="p-2.5 rounded-lg bg-gold/10 text-gold shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-luxury-light text-base uppercase">Supportive Guidance</h4>
                  <p className="text-sm text-luxury-muted font-body mt-0.5">Dedicated attention to correct posture, form execution, and injury prevention.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-surface-card border border-surface-border">
                <div className="p-2.5 rounded-lg bg-gold/10 text-gold shrink-0">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-luxury-light text-base uppercase">Consistent Progress</h4>
                  <p className="text-sm text-luxury-muted font-body mt-0.5">Stay motivated with workout tracking and progressive intensity adjustments.</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="pt-4">
              <a
                href={getPersonalTrainingWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gold hover:bg-gold-hover text-bg font-display font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-gold-glow hover:shadow-gold-glow-lg"
              >
                <MessageSquare className="w-5 h-5" />
                ENQUIRE ABOUT PERSONAL TRAINING
              </a>
            </div>
          </div>

          {/* Image Column */}
          <div className="relative h-[450px] sm:h-[540px] rounded-2xl overflow-hidden border border-surface-border shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80"
              alt="Personal Training Session at Lifetime Fitness Gym"
              fill
              className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
            
            {/* Badge Overlay */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-bg/90 border border-gold/30 backdrop-blur-md">
              <span className="block font-display font-bold text-gold text-xs uppercase tracking-wider">
                PERSONALIZED COACHING
              </span>
              <span className="block text-sm text-luxury-light font-body mt-0.5">
                Build confidence, strength, and technique with professional trainer support.
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

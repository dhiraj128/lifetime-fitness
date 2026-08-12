import React from "react";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/data/gymData";

export default function About() {
  const HIGHLIGHTS = [
    "Modern Equipment",
    "Supportive & Knowledgeable Trainers",
    "Clean & Sanitized Environment",
    "Friendly & Welcoming Staff",
    "Motivating Studio Atmosphere",
    "Convenient Chakkar Chowk Location",
    "Easy Parking Access",
    "Comprehensive Fitness & Wellness Services",
  ];

  return (
    <section id="about" className="py-24 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Editorial Images */}
          <div className="relative">
            <div className="relative h-[420px] sm:h-[500px] rounded-2xl overflow-hidden border border-surface-border shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80"
                alt="Lifetime Fitness Gym Muzaffarpur Studio Floor"
                fill
                className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
            </div>

            {/* Overlapping Badge */}
            <div className="absolute -bottom-6 -right-2 sm:bottom-6 sm:right-6 p-6 rounded-2xl bg-surface-card/95 border border-gold/40 shadow-gold-glow backdrop-blur-xl max-w-xs">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-gold/10 text-gold">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="block font-display font-bold text-luxury-light text-base">
                    Chakkar Chowk
                  </span>
                  <span className="block text-xs text-luxury-muted font-body">
                    Muzaffarpur's Luxury Studio
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Content */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-display font-semibold uppercase tracking-[0.25em] text-gold">
                WELCOME TO LIFETIME FITNESS
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-luxury-light uppercase mt-2 leading-tight">
                MORE THAN A GYM. <br />
                <span className="text-transparent bg-clip-text bg-gold-gradient">
                  A LIFESTYLE.
                </span>
              </h2>
            </div>

            <p className="text-base sm:text-lg text-luxury-muted leading-relaxed font-body">
              <strong className="text-luxury-light font-semibold">Lifetime Fitness Gym</strong> is a luxury fitness studio located at Chakkar Chowk, Muzaffarpur, offering a wide range of high-performance fitness, personal training, group classes, and recovery wellness experiences under one roof.
            </p>

            <p className="text-sm sm:text-base text-luxury-muted leading-relaxed font-body">
              Whether your goal is building functional strength, improving conditioning, joining energetic group workouts, or restoring vitality in our sauna & steam facilities, our studio provides a modern, pristine, and empowering environment.
            </p>

            {/* Highlighted Strengths Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {HIGHLIGHTS.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-sm text-luxury-light font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Location Tag */}
            <div className="pt-4 flex items-center gap-2 text-sm text-gold">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{BUSINESS_INFO.addressShort}</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

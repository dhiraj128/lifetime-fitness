"use client";

import React from "react";
import Image from "next/image";
import { Star, ArrowRight, MessageSquare, Dumbbell } from "lucide-react";
import { BUSINESS_INFO, getGeneralWhatsAppUrl } from "@/data/gymData";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 overflow-hidden bg-bg">
      {/* Background Image with Dark Vignette Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=85"
          alt="Lifetime Fitness Gym Luxury Training Floor"
          fill
          priority
          className="object-cover object-center opacity-40 scale-105 animate-pulse-slow"
          sizes="100vw"
        />
        {/* Gradient overlays for high text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-bg/40 to-bg" />
      </div>

      {/* Subtle Gold Ambient Glow */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/10 blur-[140px] pointer-events-none rounded-full" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center py-12">
        <div className="max-w-3xl space-y-6">
          
          {/* Top Label & Rating Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-card/90 border border-gold/40 text-gold text-xs font-display font-semibold tracking-widest uppercase backdrop-blur-md">
              <Dumbbell className="w-3.5 h-3.5" />
              {BUSINESS_INFO.tagline}
            </span>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-card/80 border border-surface-border text-xs font-medium text-luxury-light backdrop-blur-md">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <span className="font-bold text-luxury-light">{BUSINESS_INFO.rating} ★</span>
              <span className="text-luxury-muted">({BUSINESS_INFO.reviewsCount} Reviews)</span>
            </div>
          </div>

          {/* Main Editorial Headline */}
          <div className="space-y-1">
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-luxury-light uppercase leading-[0.95]">
              TRAIN <span className="text-gold">DIFFERENT.</span>
            </h1>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-luxury-light uppercase leading-[0.95]">
              LIVE <span className="text-transparent bg-clip-text bg-gold-gradient">BETTER.</span>
            </h1>
          </div>

          {/* Supporting Tagline */}
          <p className="text-lg sm:text-xl font-display font-medium text-gold/90 tracking-wide">
            Premium fitness. Expert guidance. A stronger lifestyle.
          </p>

          {/* Body Description */}
          <p className="text-base sm:text-lg text-luxury-muted max-w-2xl leading-relaxed font-body">
            Experience a premium fitness environment in Chakkar Chowk, Muzaffarpur, designed around high-performance training, wellness, functional power, and total consistency.
          </p>

          {/* Call To Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gold hover:bg-gold-hover text-bg font-display font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-gold-glow hover:shadow-gold-glow-lg group"
            >
              <MessageSquare className="w-5 h-5" />
              START YOUR FITNESS JOURNEY
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#classes"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-surface-card/90 hover:bg-surface-hover text-luxury-light border border-surface-border hover:border-gold/50 font-display font-semibold text-sm tracking-wider uppercase transition-all duration-300 backdrop-blur-md"
            >
              EXPLORE CLASSES
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

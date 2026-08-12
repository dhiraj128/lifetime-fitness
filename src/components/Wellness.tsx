import React from "react";
import Image from "next/image";
import { MessageSquare, Sparkles, Flame, Apple, Wind, Waves, Laptop } from "lucide-react";
import {
  getFatLossWhatsAppUrl,
  getWellnessWhatsAppUrl,
  createWhatsAppUrl,
} from "@/data/gymData";

export default function Wellness() {
  const WELLNESS_OFFERINGS = [
    {
      id: "fat-loss",
      title: "FAT LOSS PROGRAMME",
      description: "Structured fitness support for people working toward fat-loss goals.",
      icon: Flame,
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
      whatsappUrl: getFatLossWhatsAppUrl(),
    },
    {
      id: "nutrition",
      title: "NUTRITION CONSULTING",
      description: "Nutrition-focused guidance available at the fitness studio.",
      icon: Apple,
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80",
      whatsappUrl: createWhatsAppUrl("Hi Lifetime Fitness Gym, I would like to know more about Nutrition Consulting."),
    },
    {
      id: "sauna",
      title: "SAUNA",
      description: "Relaxation and wellness facility for post-workout muscle recovery.",
      icon: Wind,
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
      whatsappUrl: getWellnessWhatsAppUrl(),
    },
    {
      id: "steam-bath",
      title: "STEAM BATH",
      description: "A dedicated steam-bath experience for deep physical relaxation.",
      icon: Waves,
      image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80",
      whatsappUrl: getWellnessWhatsAppUrl(),
    },
    {
      id: "online-classes",
      title: "ONLINE CLASSES",
      description: "Fitness options that extend beyond the physical studio.",
      icon: Laptop,
      image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=80",
      whatsappUrl: createWhatsAppUrl("Hi Lifetime Fitness Gym, I would like to know more about Online Classes."),
    },
  ];

  return (
    <section id="wellness" className="py-24 bg-surface/50 border-y border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-display font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            FITNESS & WELLNESS EXPERIENCE
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-luxury-light uppercase">
            HOLISTIC RECOVERY & <span className="text-gold">PROGRAMMES</span>
          </h2>
          <p className="text-sm sm:text-base text-luxury-muted font-body">
            Experience complete wellness support alongside your training with our dedicated programmes and recovery amenities.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WELLNESS_OFFERINGS.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.id}
                className="group rounded-2xl bg-surface-card border border-surface-border hover:border-gold/50 overflow-hidden shadow-card transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-surface-card/40 to-transparent" />
                    <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-bg/80 border border-gold/30 text-gold backdrop-blur-md">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display font-extrabold text-xl text-luxury-light uppercase tracking-wider group-hover:text-gold transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-luxury-muted font-body mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <a
                    href={item.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface/80 hover:bg-gold hover:text-bg text-luxury-light border border-surface-border hover:border-gold font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 group/btn"
                  >
                    <MessageSquare className="w-4 h-4 text-gold group-hover/btn:text-bg transition-colors" />
                    ENQUIRE NOW
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

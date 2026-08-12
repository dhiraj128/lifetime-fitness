import React from "react";
import Image from "next/image";
import { Instagram as InstagramIcon, ExternalLink } from "lucide-react";
import { BUSINESS_INFO } from "@/data/gymData";

export default function Instagram() {
  const GRID_PHOTOS = [
    {
      id: "ig-1",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "ig-2",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "ig-3",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "ig-4",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <section className="py-24 bg-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-display font-semibold uppercase tracking-[0.25em] text-gold">
              <InstagramIcon className="w-4 h-4" />
              SOCIAL COMMUNITY
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-luxury-light uppercase mt-2">
              FOLLOW THE <br />
              <span className="text-transparent bg-clip-text bg-gold-gradient">
                FITNESS JOURNEY.
              </span>
            </h2>
          </div>

          <div>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-card hover:bg-surface-hover border border-surface-border hover:border-gold/50 text-luxury-light font-display font-bold text-xs uppercase tracking-wider transition-all"
            >
              <InstagramIcon className="w-4 h-4 text-gold" />
              FOLLOW ON INSTAGRAM ↗
            </a>
          </div>
        </div>

        {/* Visual Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {GRID_PHOTOS.map((item) => (
            <a
              key={item.id}
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-48 sm:h-64 rounded-2xl overflow-hidden border border-surface-border hover:border-gold/50 transition-all shadow-card"
            >
              <Image
                src={item.image}
                alt="Lifetime Fitness Gym Instagram Post Preview"
                fill
                className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-bg/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="p-3 rounded-full bg-gold/20 text-gold backdrop-blur-md">
                  <ExternalLink className="w-6 h-6" />
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-6">
          <span className="text-xs font-display text-luxury-muted tracking-widest uppercase">
            {BUSINESS_INFO.instagramHandle}
          </span>
        </div>

      </div>
    </section>
  );
}

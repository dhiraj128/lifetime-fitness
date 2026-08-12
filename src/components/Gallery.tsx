"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Maximize2, Camera } from "lucide-react";
import { GALLERY_IMAGES } from "@/data/gymData";
import LightboxModal from "./LightboxModal";

export default function Gallery() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  return (
    <section id="facilities" className="py-24 bg-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-display font-semibold uppercase tracking-widest mb-3">
              <Camera className="w-3.5 h-3.5" />
              PHOTO GALLERY
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-luxury-light uppercase leading-tight">
              LUXURY FACILITIES & <br />
              <span className="text-transparent bg-clip-text bg-gold-gradient">
                STUDIO ATMOSPHERE.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-luxury-muted font-body max-w-md">
            Take a visual tour of our modern fitness floor, heavy strength zone, cardio equipment, and relaxation steam & sauna amenities.
          </p>
        </div>

        {/* Asymmetric Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((item, index) => {
            // Apply different heights for masonry visual effect
            const heightClass = index % 3 === 0 ? "h-80 sm:h-96" : "h-64 sm:h-80";
            return (
              <div
                key={item.id}
                onClick={() => setActiveImageIndex(index)}
                className={`group relative ${heightClass} rounded-2xl overflow-hidden cursor-pointer border border-surface-border hover:border-gold/60 transition-all duration-500 shadow-card`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <span className="p-2.5 rounded-full bg-bg/80 border border-gold/30 text-gold opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-md">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-display font-semibold uppercase tracking-widest text-gold">
                      {item.category}
                    </span>
                    <h3 className="font-display font-extrabold text-xl text-luxury-light uppercase mt-1">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        images={GALLERY_IMAGES}
        currentIndex={activeImageIndex}
        onClose={() => setActiveImageIndex(null)}
        onNavigate={(newIndex) => setActiveImageIndex(newIndex)}
      />
    </section>
  );
}

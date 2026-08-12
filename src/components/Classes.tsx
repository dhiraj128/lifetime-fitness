import React from "react";
import { SERVICES } from "@/data/gymData";
import ClassCard from "./ClassCard";

export default function Classes() {
  // Filter for studio classes (HIIT, Aerobics, Kickboxing, CrossFit, Zumba, Dance Fitness, Yoga, Pilates, Cycling)
  const classItems = SERVICES.filter((s) => s.category === "classes");

  return (
    <section id="classes" className="py-24 bg-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-display font-semibold uppercase tracking-[0.25em] text-gold">
              FEATURED CLASSES
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-luxury-light uppercase mt-2 leading-tight">
              FIND YOUR <br />
              <span className="text-transparent bg-clip-text bg-gold-gradient">
                PERFECT WORKOUT.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-luxury-muted font-body max-w-md">
            Explore high-energy group fitness, conditioning, strength, and mindful movement sessions coached by expert studio trainers.
          </p>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classItems.map((item) => (
            <ClassCard key={item.id} item={item} />
          ))}
        </div>

      </div>
    </section>
  );
}

import React from "react";
import Image from "next/image";
import { MessageSquare, ArrowRight } from "lucide-react";
import { GymService, getClassWhatsAppUrl } from "@/data/gymData";

interface ClassCardProps {
  item: GymService;
}

export default function ClassCard({ item }: ClassCardProps) {
  return (
    <div className="group rounded-2xl bg-surface-card border border-surface-border hover:border-gold/50 overflow-hidden shadow-card transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
      <div>
        {/* Card Image */}
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-surface-card/40 to-transparent" />
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-bg/80 border border-gold/30 text-gold text-[10px] font-display font-semibold uppercase tracking-widest backdrop-blur-md">
            STUDIO CLASS
          </span>
        </div>

        {/* Card Content */}
        <div className="p-6">
          <h3 className="font-display font-extrabold text-xl text-luxury-light uppercase tracking-wider group-hover:text-gold transition-colors">
            {item.name}
          </h3>
          <p className="text-sm text-luxury-muted font-body mt-2.5 leading-relaxed">
            {item.shortDescription}
          </p>
        </div>
      </div>

      {/* Card Action */}
      <div className="px-6 pb-6 pt-2">
        <a
          href={getClassWhatsAppUrl(item.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface/80 hover:bg-gold hover:text-bg text-luxury-light border border-surface-border hover:border-gold font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 group/btn"
        >
          <MessageSquare className="w-4 h-4 text-gold group-hover/btn:text-bg transition-colors" />
          ENQUIRE ABOUT THIS CLASS
          <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-0 transition-all" />
        </a>
      </div>
    </div>
  );
}

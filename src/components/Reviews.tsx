import React from "react";
import { Star, ExternalLink, Quote } from "lucide-react";
import { BUSINESS_INFO, REVIEWS } from "@/data/gymData";

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-surface/40 border-y border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Rating Banner Header */}
        <div className="flex flex-col md:flex-row items-center justify-between p-8 sm:p-12 rounded-3xl bg-surface-card border border-surface-border mb-16 shadow-card gap-8">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-display font-semibold uppercase tracking-[0.25em] text-gold">
              MEMBER TESTIMONIALS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-luxury-light uppercase">
              RATED <span className="text-gold">{BUSINESS_INFO.rating}★ ON GOOGLE</span>
            </h2>
            <p className="text-sm text-luxury-muted font-body">
              Trusted by hundreds of gym members across Muzaffarpur, Bihar.
            </p>
          </div>

          {/* Rating Badge Box */}
          <div className="flex flex-col items-center p-6 rounded-2xl bg-bg/80 border border-gold/30 backdrop-blur-md shrink-0 text-center">
            <span className="font-display font-extrabold text-5xl text-luxury-light tracking-tight">
              {BUSINESS_INFO.rating} <span className="text-2xl text-luxury-muted">/ 5</span>
            </span>
            <div className="flex text-amber-400 my-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400" />
              ))}
            </div>
            <span className="text-xs font-display uppercase tracking-widest text-gold font-bold">
              {BUSINESS_INFO.reviewsCount} Google Reviews
            </span>
          </div>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="p-8 rounded-2xl bg-surface-card border border-surface-border hover:border-gold/50 transition-all duration-300 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-gold/20" />
                </div>

                <p className="text-base text-luxury-light font-body italic leading-relaxed">
                  “{rev.text}”
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-surface-border/60 flex items-center justify-between text-xs">
                <span className="font-display font-semibold uppercase text-gold tracking-wider">
                  {rev.source}
                </span>
                <span className="text-luxury-muted font-medium">Verified Member</span>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-surface-card hover:bg-surface-hover text-luxury-light border border-surface-border hover:border-gold/50 font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg"
          >
            VIEW ALL GOOGLE REVIEWS
            <ExternalLink className="w-4 h-4 text-gold" />
          </a>
        </div>

      </div>
    </section>
  );
}

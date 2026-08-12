"use client";

import React, { useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GalleryItem } from "@/data/gymData";

interface LightboxModalProps {
  images: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function LightboxModal({
  images,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null;

  const handleNext = useCallback(() => {
    if (currentIndex === null) return;
    const nextIndex = (currentIndex + 1) % images.length;
    onNavigate(nextIndex);
  }, [currentIndex, images.length, onNavigate]);

  const handlePrev = useCallback(() => {
    if (currentIndex === null) return;
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    onNavigate(prevIndex);
  }, [currentIndex, images.length, onNavigate]);

  // Keyboard navigation & scroll lock
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, handleNext, handlePrev]);

  if (!isOpen || currentIndex === null) return null;

  const currentImage = images[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg/95 backdrop-blur-xl p-4 sm:p-8"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
      aria-label="Gallery Lightbox Modal"
    >
      {/* Container - Stop propagation on inner content click */}
      <div
        className="relative max-w-5xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="w-full flex items-center justify-between py-4 text-luxury-light">
          <div>
            <span className="text-xs font-display font-semibold uppercase tracking-wider text-gold">
              PHOTO GALLERY ({currentIndex + 1} / {images.length})
            </span>
            <h3 className="text-lg font-display font-bold">{currentImage.title}</h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Lightbox"
            className="p-2.5 rounded-full bg-surface-card border border-surface-border text-luxury-light hover:text-gold hover:border-gold transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Main Image Frame */}
        <div className="relative w-full h-[60vh] sm:h-[75vh] rounded-2xl overflow-hidden border border-surface-border bg-black shadow-2xl">
          <Image
            src={currentImage.image}
            alt={currentImage.title}
            fill
            priority
            className="object-contain object-center"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />

          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            aria-label="Previous Image"
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-bg/80 border border-surface-border text-luxury-light hover:text-gold hover:border-gold backdrop-blur-md transition-all shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            aria-label="Next Image"
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-bg/80 border border-surface-border text-luxury-light hover:text-gold hover:border-gold backdrop-blur-md transition-all shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Caption */}
        <div className="pt-4 text-center">
          <span className="text-xs font-display uppercase tracking-widest text-luxury-muted">
            {currentImage.category} · Lifetime Fitness Gym
          </span>
        </div>
      </div>
    </div>
  );
}

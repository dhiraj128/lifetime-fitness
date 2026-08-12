"use client";

import React, { useState, useEffect } from "react";
import { Menu, MessageSquare } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { getGeneralWhatsAppUrl } from "@/data/gymData";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Classes", href: "#classes" },
  { name: "Facilities", href: "#facilities" },
  { name: "Membership", href: "#membership" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-bg/90 backdrop-blur-md py-4 border-b border-surface-border/80 shadow-2xl"
            : "bg-gradient-to-b from-bg/95 via-bg/60 to-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Subtitle */}
          <a href="#home" className="group flex flex-col">
            <span className="font-display font-extrabold text-xl sm:text-2xl tracking-wider text-luxury-light group-hover:text-gold transition-colors">
              LIFETIME <span className="text-gold">FITNESS</span>
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.25em] text-luxury-muted group-hover:text-gold/80 transition-colors uppercase font-medium">
              THE LUXURY FITNESS STUDIO
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-luxury-muted hover:text-gold tracking-wide transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gold hover:bg-gold-hover text-bg font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-gold-glow hover:shadow-gold-glow-lg transform hover:-translate-y-0.5"
            >
              <MessageSquare className="w-4 h-4" />
              JOIN / ENQUIRE
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="p-2.5 rounded-xl bg-surface-card border border-surface-border text-luxury-light hover:text-gold hover:border-gold/50 transition-all"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={NAV_LINKS}
      />
    </>
  );
}

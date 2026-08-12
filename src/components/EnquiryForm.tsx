"use client";

import React, { useState } from "react";
import { MessageSquare, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { createWhatsAppUrl, SERVICES } from "@/data/gymData";

export default function EnquiryForm() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [interestedIn, setInterestedIn] = useState("Membership");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Validate Name
    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    // Validate Indian Phone Number format (/^[6-9]\d{9}$/)
    const cleanPhone = phone.replace(/\s+/g, "").replace(/^\+91/, "");
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(cleanPhone)) {
      setErrorMsg("Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.");
      return;
    }

    // Construct WhatsApp message text
    let waText = `Hi Lifetime Fitness Gym, my name is ${fullName.trim()}.\n`;
    waText += `I am interested in: ${interestedIn}.\n`;
    if (message.trim()) {
      waText += `Note: ${message.trim()}\n`;
    }
    waText += `Contact phone: ${cleanPhone}`;

    const waUrl = createWhatsAppUrl(waText);
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setSubmitted(true);
    // Reset form after short delay
    setTimeout(() => {
      setFullName("");
      setPhone("");
      setInterestedIn("Membership");
      setMessage("");
    }, 1000);
  };

  return (
    <div className="p-8 sm:p-10 rounded-3xl bg-surface-card border border-surface-border shadow-card relative">
      <div className="mb-8">
        <span className="text-xs font-display font-semibold uppercase tracking-[0.25em] text-gold">
          GET IN TOUCH
        </span>
        <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-luxury-light uppercase mt-1">
          ENQUIRE NOW
        </h3>
        <p className="text-sm text-luxury-muted font-body mt-1">
          Fill in your details to open an instant enquiry with our studio team on WhatsApp.
        </p>
      </div>

      {submitted ? (
        <div className="p-8 rounded-2xl bg-gold/10 border border-gold/40 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-gold mx-auto" />
          <h4 className="font-display font-bold text-luxury-light text-xl">
            ENQUIRY DISPATCHED!
          </h4>
          <p className="text-sm text-luxury-muted font-body">
            WhatsApp has been opened with your enquiry details. Our team at Chakkar Chowk will assist you promptly.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 px-6 py-2 rounded-lg bg-gold text-bg font-display font-bold text-xs uppercase"
          >
            Send Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {errorMsg && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-red-950/50 border border-red-800/80 text-red-200 text-sm font-medium">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-xs font-display font-bold uppercase tracking-wider text-luxury-light mb-2">
              Full Name <span className="text-gold">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className="w-full px-4 py-3.5 rounded-xl bg-surface border border-surface-border text-luxury-light placeholder-luxury-dim focus:outline-none focus:border-gold transition-colors font-body text-sm"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phone" className="block text-xs font-display font-bold uppercase tracking-wider text-luxury-light mb-2">
              Phone Number <span className="text-gold">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit Indian Mobile (e.g. 9876543210)"
              className="w-full px-4 py-3.5 rounded-xl bg-surface border border-surface-border text-luxury-light placeholder-luxury-dim focus:outline-none focus:border-gold transition-colors font-body text-sm"
            />
          </div>

          {/* Interested In Dropdown */}
          <div>
            <label htmlFor="interestedIn" className="block text-xs font-display font-bold uppercase tracking-wider text-luxury-light mb-2">
              Interested In <span className="text-gold">*</span>
            </label>
            <select
              id="interestedIn"
              value={interestedIn}
              onChange={(e) => setInterestedIn(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-surface border border-surface-border text-luxury-light focus:outline-none focus:border-gold transition-colors font-body text-sm"
            >
              <option value="Membership">Membership</option>
              <option value="Personal Training">Personal Training</option>
              {SERVICES.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-xs font-display font-bold uppercase tracking-wider text-luxury-light mb-2">
              Message / Notes (Optional)
            </label>
            <textarea
              id="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your fitness background or specific questions..."
              className="w-full px-4 py-3.5 rounded-xl bg-surface border border-surface-border text-luxury-light placeholder-luxury-dim focus:outline-none focus:border-gold transition-colors font-body text-sm resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-3 py-4 rounded-xl bg-gold hover:bg-gold-hover text-bg font-display font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-gold-glow hover:shadow-gold-glow-lg"
          >
            <Send className="w-4 h-4" />
            SEND ENQUIRY VIA WHATSAPP
          </button>
        </form>
      )}
    </div>
  );
}

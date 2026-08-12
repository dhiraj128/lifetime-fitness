import React from "react";
import { BUSINESS_INFO } from "@/data/gymData";

export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    "name": BUSINESS_INFO.name,
    "alternateName": BUSINESS_INFO.tagline,
    "description": "Lifetime Fitness Gym is a luxury fitness studio at Chakkar Chowk, Muzaffarpur offering HIIT, CrossFit, Zumba, yoga, personal training, weight training, nutrition consulting, sauna, steam bath and more.",
    "url": "https://lifetimefitnessgym.in",
    "telephone": BUSINESS_INFO.primaryPhone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Kanhai Bhawan, 2nd Floor, opposite Mayank TVS, Chakkar Chowk",
      "addressLocality": "Muzaffarpur",
      "addressRegion": "Bihar",
      "postalCode": "842001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 26.1209,
      "longitude": 85.3647
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": BUSINESS_INFO.rating,
      "reviewCount": "246"
    },
    "sameAs": [
      BUSINESS_INFO.instagramUrl,
      BUSINESS_INFO.facebookUrl,
      BUSINESS_INFO.googleMapsUrl
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

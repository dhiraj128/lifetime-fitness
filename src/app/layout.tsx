import type { Metadata } from "next";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = {
  title: "Lifetime Fitness Gym | The Luxury Fitness Studio | Muzaffarpur",
  description:
    "Lifetime Fitness Gym is a luxury fitness studio at Chakkar Chowk, Muzaffarpur offering HIIT, CrossFit, Zumba, yoga, personal training, weight training, nutrition consulting, sauna, steam bath and more.",
  keywords: [
    "Gym in Muzaffarpur",
    "Luxury gym Muzaffarpur",
    "Gym near Chakkar Chowk",
    "Fitness studio Muzaffarpur",
    "Personal training Muzaffarpur",
    "CrossFit Muzaffarpur",
    "Zumba Muzaffarpur",
    "Yoga Muzaffarpur",
    "Lifetime Fitness Gym",
    "Best gym in Muzaffarpur",
  ],
  authors: [{ name: "Lifetime Fitness Gym" }],
  creator: "Lifetime Fitness Gym",
  metadataBase: new URL("https://lifetimefitnessgym.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Lifetime Fitness Gym | The Luxury Fitness Studio | Muzaffarpur",
    description:
      "Experience high-performance training, group classes, personal coaching, and recovery amenities at Chakkar Chowk, Muzaffarpur. 4.9★ rated on Google.",
    url: "https://lifetimefitnessgym.in",
    siteName: "Lifetime Fitness Gym",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <StructuredData />
      </head>
      <body className="bg-bg text-luxury-light antialiased selection:bg-gold selection:text-bg">
        {children}
      </body>
    </html>
  );
}

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HeroConversionBar from "@/components/HeroConversionBar";
import TrustStats from "@/components/TrustStats";
import About from "@/components/About";
import WhyLifetime from "@/components/WhyLifetime";
import Classes from "@/components/Classes";
import PersonalTraining from "@/components/PersonalTraining";
import WeightTraining from "@/components/WeightTraining";
import Wellness from "@/components/Wellness";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Instagram from "@/components/Instagram";
import Membership from "@/components/Membership";
import Contact from "@/components/Contact";
import MobileCTA from "@/components/MobileCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-luxury-light relative">
      <Navbar />
      <Hero />
      <HeroConversionBar />
      <TrustStats />
      <About />
      <WhyLifetime />
      <Classes />
      <PersonalTraining />
      <WeightTraining />
      <Wellness />
      <Gallery />
      <Reviews />
      <Instagram />
      <Membership />
      <Contact />
      <Footer />
      <MobileCTA />
    </main>
  );
}

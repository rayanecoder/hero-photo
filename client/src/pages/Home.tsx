import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import TransformationGallery from "@/components/TransformationGallery";
import SuperheroGrid from "@/components/SuperheroGrid";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import WaitlistForm from "@/components/WaitlistForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <Stats />
      <HowItWorks />
      <TransformationGallery />
      <SuperheroGrid />
      <Features />
      <WaitlistForm />
      <Footer />
    </div>
  );
}

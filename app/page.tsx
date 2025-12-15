import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CompanyLogos from "@/components/CompanyLogos";
import FeatureSection from "@/components/FeatureSection";
import InteractiveCode from "@/components/InteractiveCode";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <CompanyLogos />
      <FeatureSection />
      <InteractiveCode />
      <Testimonials />
      <Footer />
    </main>
  );
}

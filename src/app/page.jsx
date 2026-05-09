import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export const metadata = {
  title: 'Kwickwash - Lavage Auto au Cameroun',
  description: 'Le lavage automobile qui vient à vous. Service de lavage professionnel, rapide et efficace au Cameroun.',
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-blue-200 selection:text-blue-900 scroll-smooth">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <Footer />
    </main>
  );
}

import Hero from "@/components/Hero";
import Services from "@/components/Services";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <main>
        <Services />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

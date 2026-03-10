import Navbar from "@/components/cafe/Navbar";
import HeroSection from "@/components/cafe/HeroSection";
import AboutSection from "@/components/cafe/AboutSection";
import MenuSection from "@/components/cafe/MenuSection";
import GallerySection from "@/components/cafe/GallerySection";
import FeaturesSection from "@/components/cafe/FeaturesSection";
import ReservationSection from "@/components/cafe/ReservationSection";
import Footer from "@/components/cafe/Footer";

function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F5EFE6" }}>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <GallerySection />
      <FeaturesSection />
      <ReservationSection />
      <Footer />
    </div>
  );
}

export default Home;

import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import WalkInside from "@/components/story/WalkInside";
import SignatureLatte from "@/components/signature/SignatureLatte";
import MenuSection from "@/components/menu/MenuSection";
import GallerySection from "@/components/gallery/GallerySection";
import RatingBand from "@/components/visit/RatingBand";
import VisitSection from "@/components/visit/VisitSection";
import Footer from "@/components/layout/Footer";

function Home() {
  return (
    <div className="bh min-h-screen bg-chalk">
      <Navbar />
      <HeroSection />
      <WalkInside />
      <SignatureLatte />
      <MenuSection />
      <GallerySection />
      <RatingBand />
      <VisitSection />
      <Footer />
    </div>
  );
}

export default Home;

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PrincipalSection from "@/components/PrincipalSection";
import AcademicSection from "@/components/AcademicSection";
import GallerySection from "@/components/GallerySection";
import StatsSection from "@/components/StatsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <PrincipalSection />
      <AcademicSection />
      <GallerySection />
      <StatsSection />
      <Footer />
    </div>
  );
};

export default Index;

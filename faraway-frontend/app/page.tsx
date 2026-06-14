import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SearchSection from "./components/SearchSection";
import RoutesSection from "./components/RoutesSection";
import DashboardSection from "./components/DashboardSection";
import FeaturesSection from "./components/FeaturesSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020812] relative text-[#e8f0fe] font-['Inter']">
      <Navbar />
      <HeroSection />
      
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.08)] to-transparent max-w-[1280px] mx-auto" />
      <SearchSection />
      
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.08)] to-transparent max-w-[1280px] mx-auto" />
      <RoutesSection />
      
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.08)] to-transparent max-w-[1280px] mx-auto" />
      <DashboardSection />
      
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.08)] to-transparent max-w-[1280px] mx-auto" />
      <FeaturesSection />
      
      <Footer />
    </main>
  );
}

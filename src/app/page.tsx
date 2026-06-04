import CompliancePage from "@/components/home/compliance-page";
import ClosingPage from "@/components/home/closing-page";
import ConvictionPage from "@/components/home/conviction-page";
import ExplorePage from "@/components/home/explore-page";
import IdeasPage from "@/components/home/ideas-page";
import MarketsPage from "@/components/home/markets-page";
import SolutionsPage from "@/components/home/solutions-page";
import ThemesPage from "@/components/home/themes-page";
import HeroPage from "@/components/home/hero-page";
import HomeRevealEffects from "@/components/home/home-reveal-effects";

export default function Home() {
  return (
    <div id="top" className="overflow-hidden bg-black">
     <HomeRevealEffects />
     <HeroPage />
     <IdeasPage />
     <div className="hidden md:block">
        <MarketsPage />
        <ThemesPage />
        <ConvictionPage />
      <SolutionsPage />
     
     </div>
    <div className="md:hidden">
        <MarketsPage />
        <ConvictionPage />
        <SolutionsPage />
        <ThemesPage />
    </div>
      
      <ExplorePage />
      <CompliancePage />
      <ClosingPage />
    </div>
    
  );
}

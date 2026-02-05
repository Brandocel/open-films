import StickyHeader from "./components/StickyHeader";
import HeroSection from "./components/HeroSection";
import PortfolioSection from "./components/PortfolioSection";
import AboutSection from "./components/AboutSection";
import FilmsSection from "./components/FilmsSection";

export default function App() {
  return (
    <>
      <HeroSection />
      <StickyHeader />
      <PortfolioSection />
      <AboutSection />
      <FilmsSection />
    </>
  );
}

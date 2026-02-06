import "./App.css";

import StickyHeader from "./components/StickyHeader";
import HeroSection from "./components/HeroSection";
import PortfolioSection from "./components/PortfolioSection";
import Toolssection from "./components/Toolssection";
import Galery from "./components/Galery";
import AboutSection from "./components/AboutSection";
import FilmsSection from "./components/FilmsSection";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <StickyHeader />

      <PortfolioSection />
      <AboutSection />
      <FilmsSection />
      <Galery />
      <Toolssection />
      <Contact />
    </div>
  );
}

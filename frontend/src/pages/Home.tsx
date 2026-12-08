import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AboutSection from "../components/AboutSection";
import AppLayout from "../components/AppLayout";
import ContactSection from "../components/ContactSection";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import ProjectSection from "../components/ProjectSection";
import RoadmapSection from "../components/RoadmapSection";

const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      target.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <div className="w-full bg-black">
      <Header isMainPage />
      <AppLayout>
        <HeroSection />
        <AboutSection />
        <ProjectSection />
        <RoadmapSection />
        <ContactSection />
      </AppLayout>
    </div>
  );
};

export default Home;

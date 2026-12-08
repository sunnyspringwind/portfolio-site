import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import AboutSection from "../components/AboutSection";
import AppLayout from "../components/AppLayout";
import ContactSection from "../components/ContactSection";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import ProjectSection from "../components/ProjectSection";

const RoadmapSection = lazy(() => import("../components/RoadmapSection"));

const Home = () => {
  const { hash } = useLocation();
  const roadmapRef = useRef<HTMLDivElement>(null);
  const [showRoadmap, setShowRoadmap] = useState(
    () => hash === "#roadmap" || !("IntersectionObserver" in window)
  );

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

  useEffect(() => {
    if (showRoadmap) return;
    const element = roadmapRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowRoadmap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [showRoadmap]);

  return (
    <div className="w-full bg-black">
      <Header isMainPage />
      <AppLayout>
        <HeroSection />
        <AboutSection />
        <ProjectSection />
        <div
          ref={roadmapRef}
          id="roadmap"
          tabIndex={-1}
          className="min-h-screen bg-black"
        >
          {showRoadmap && (
            <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
              <RoadmapSection />
            </Suspense>
          )}
        </div>
        <ContactSection />
      </AppLayout>
    </div>
  );
};

export default Home;

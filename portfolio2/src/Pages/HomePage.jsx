import { useState, useEffect } from "react";
import AnimatedFlatBackground from "../Components/AnimatedFlatBackground/AnimatedFlatBackground";
import ParticleBackground from "../Components/ParticleBackground";
import NameModel from "../Components/NameModel";

export default function HomePage() {
  const [scrollFactor, setScrollFactor] = useState(0); // 0 to 1

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll = window.innerHeight; // fade over one screen height
      setScrollFactor(Math.min(scrollTop / maxScroll, 1));
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ width: "100vw", height: "200vh", overflowX: "hidden" }}>
      {/* Pass scrollFactor to components */}
      <AnimatedFlatBackground scrollFactor={scrollFactor} />
      <ParticleBackground scrollFactor={scrollFactor} />
      <NameModel scrollFactor={scrollFactor} />
    </div>
  );
}

// ParticleBackground.jsx
import React, { useRef, useEffect, useState } from "react";

export default function ParticleBackground({ scrollFactor }) {
  const canvasRef = useRef(null);
  const [mouse, setMouse] = useState({ x: -1000, y: -1000 }); // start off-screen

  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

useEffect(() => {
  const canvas = canvasRef.current;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const numParticles = 200;
  const particles = Array.from({ length: numParticles }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    dx: Math.random() * 1 - 0.5,
    dy: Math.random() * 1 - 0.5,
    r: Math.random() * 2 + 1,
  }));

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      // Move particle
      p.x += p.dx;
      p.y += p.dy;

      // Bounce off walls
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

      // Repel from mouse
      const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dist < 100) {
        const angle = Math.atan2(p.y - mouse.y, p.x - mouse.x);
        p.dx += Math.cos(angle) * 0.5;
        p.dy += Math.sin(angle) * 0.5;
      }

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "#a0a0a0ff";
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  animate();
}, []); // <-- empty dependency array ensures this runs once


  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
      }}
    />
  );
}

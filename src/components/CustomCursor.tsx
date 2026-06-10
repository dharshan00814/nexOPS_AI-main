"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let isHovering = false;

    const updatePosition = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Update dot immediately
      dot.style.transform = `translate3d(${mouseX - 8}px, ${mouseY - 8}px, 0) scale(${isHovering ? 0.5 : 1})`;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("hover-trigger")
      ) {
        isHovering = true;
        ring.style.transform = `translate3d(${ringX - 24}px, ${ringY - 24}px, 0) scale(1.5)`;
        ring.style.backgroundColor = "rgba(0, 240, 255, 0.1)";
      } else {
        isHovering = false;
        ring.style.transform = `translate3d(${ringX - 24}px, ${ringY - 24}px, 0) scale(1)`;
        ring.style.backgroundColor = "transparent";
      }
    };

    // Smooth interpolation for the ring
    let animId: number;
    const lerp = () => {
      // Linear interpolation: move ring 15% towards target mouse position
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      ring.style.transform = `translate3d(${ringX - 24}px, ${ringY - 24}px, 0) scale(${isHovering ? 1.5 : 1})`;
      
      animId = requestAnimationFrame(lerp);
    };

    window.addEventListener("mousemove", updatePosition);
    window.addEventListener("mouseover", handleMouseOver);
    lerp();

    return () => {
      window.removeEventListener("mousemove", updatePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-4 h-4 bg-brand-cyan rounded-full pointer-events-none z-[100] mix-blend-screen transition-transform duration-150 ease-out will-change-transform"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-12 h-12 border border-brand-cyan rounded-full pointer-events-none z-[99] transition-colors duration-300 will-change-transform"
      />
    </>
  );
}


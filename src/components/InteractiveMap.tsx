"use client";

import { useEffect, useRef } from "react";

export default function InteractiveMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let scanLineY = 0;

    // Static coordinates representing server hub nodes
    const hubs = [
      { name: "Silicon Valley Hub", x: 0.2, y: 0.4 },
      { name: "London Hub", x: 0.48, y: 0.32 },
      { name: "Frankfurt Hub", x: 0.52, y: 0.33 },
      { name: "Singapore Hub", x: 0.78, y: 0.62 },
      { name: "Tokyo Hub", x: 0.85, y: 0.42 },
      { name: "Sydney Hub", x: 0.88, y: 0.82 },
    ];

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 600;
      canvas.height = 350;
    };

    const drawMap = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const w = canvas.width;
      const h = canvas.height;

      // Draw stylized radar grid background
      ctx.strokeStyle = "rgba(0, 240, 255, 0.03)";
      ctx.lineWidth = 1;
      for (let i = 0; i < w; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, h);
        ctx.stroke();
      }
      for (let j = 0; j < h; j += 40) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(w, j);
        ctx.stroke();
      }

      // Draw horizontal digital scan line
      scanLineY += 1.5;
      if (scanLineY > h) scanLineY = 0;
      ctx.strokeStyle = "rgba(0, 240, 255, 0.15)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, scanLineY);
      ctx.lineTo(w, scanLineY);
      ctx.stroke();

      // Draw server hubs and connection lines
      hubs.forEach((hub, idx) => {
        const px = hub.x * w;
        const py = hub.y * h;

        // Draw connections to neighboring hubs
        hubs.forEach((otherHub, oIdx) => {
          if (idx !== oIdx && Math.abs(idx - oIdx) <= 2) {
            const ox = otherHub.x * w;
            const oy = otherHub.y * h;
            ctx.strokeStyle = "rgba(0, 102, 255, 0.08)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(ox, oy);
            ctx.stroke();
          }
        });

        // Pulsing radar glow around server nodes
        const pulseRadius = 5 + Math.sin(Date.now() * 0.005 + idx) * 3;
        ctx.fillStyle = "rgba(0, 240, 255, 0.15)";
        ctx.beginPath();
        ctx.arc(px, py, pulseRadius + 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#00f0ff";
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();

        // Server hub text label
        ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
        ctx.font = "8px Orbitron";
        ctx.textAlign = "center";
        ctx.fillText(hub.name, px, py - 10);
      });

      animFrame = requestAnimationFrame(drawMap);
    };

    resize();
    window.addEventListener("resize", resize);
    drawMap();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <div className="w-full glass rounded-2xl overflow-hidden p-6 relative">
      <div className="absolute top-4 left-6 flex items-center gap-2 z-10">
        <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse" />
        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Global Server Nodes</span>
      </div>
      <canvas ref={canvasRef} className="w-full block bg-transparent" />
    </div>
  );
}

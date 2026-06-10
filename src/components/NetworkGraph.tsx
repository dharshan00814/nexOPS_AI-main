"use client";

import { useEffect, useRef } from "react";

interface Node {
  id: string;
  name: string;
  role: string;
  x: number;
  y: number;
  r: number;
  baseX: number;
  baseY: number;
}

export default function NetworkGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let nodes: Node[] = [];
    let mouse = { x: -1000, y: -1000, radius: 150 };
    let animationFrameId: number;

    const teamMembers = [
      { name: "Alpha", role: "DevOps Architect" },
      { name: "Beta", role: "Cloud Security" },
      { name: "Gamma", role: "Automation Eng" },
      { name: "Delta", role: "UI/UX Developer" },
      { name: "Core Node", role: "NexOps Intelligence" },
    ];

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || 800;
      canvas.height = 400;
      initNodes();
    };

    const initNodes = () => {
      nodes = [];
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      
      // Core center node
      nodes.push({
        id: "core",
        name: teamMembers[4].name,
        role: teamMembers[4].role,
        x: centerX,
        y: centerY,
        r: 10,
        baseX: centerX,
        baseY: centerY,
      });

      // Orbiting team members
      const radius = Math.min(canvas.width, canvas.height) * 0.35;
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        nodes.push({
          id: `member-${i}`,
          name: teamMembers[i].name,
          role: teamMembers[i].role,
          x,
          y,
          r: 6,
          baseX: x,
          baseY: y,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const drawGraph = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update nodes relative to mouse
      nodes.forEach((n) => {
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          const targetX = n.baseX - Math.cos(angle) * force * 30;
          const targetY = n.baseY - Math.sin(angle) * force * 30;
          
          n.x += (targetX - n.x) * 0.1;
          n.y += (targetY - n.y) * 0.1;
        } else {
          n.x += (n.baseX - n.x) * 0.1;
          n.y += (n.baseY - n.y) * 0.1;
        }
      });

      // Draw connections
      ctx.strokeStyle = "rgba(0, 240, 255, 0.15)";
      ctx.lineWidth = 1.5;
      
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }

      // Draw nodes
      nodes.forEach((n) => {
        // Outer glow
        const gradient = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 3);
        gradient.addColorStop(0, "rgba(0, 240, 255, 0.4)");
        gradient.addColorStop(1, "rgba(0, 240, 255, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 3, 0, Math.PI * 2);
        ctx.fill();

        // Solid dot
        ctx.fillStyle = n.id === "core" ? "#00f0ff" : "#0066ff";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();

        // Label
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 10px Orbitron";
        ctx.textAlign = "center";
        ctx.fillText(n.name, n.x, n.y - n.r - 8);

        ctx.fillStyle = "rgba(255,255,255,0.4)";
        ctx.font = "8px Inter";
        ctx.fillText(n.role, n.x, n.y + n.r + 14);
      });

      animationFrameId = requestAnimationFrame(drawGraph);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    drawGraph();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="w-full glass rounded-2xl overflow-hidden p-6 relative">
      <div className="absolute top-4 left-6 flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse" />
        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Interactive Team Nexus</span>
      </div>
      <canvas ref={canvasRef} className="w-full block bg-transparent" />
    </div>
  );
}

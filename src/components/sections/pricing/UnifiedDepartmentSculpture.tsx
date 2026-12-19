"use client";

import { useEffect, useRef } from "react";

type DepartmentNode = {
  id: string;
  name: string;
  short: string;
  x: number; // normalized -1 to 1
  y: number;
  z: number;
};

const DEPARTMENTS: DepartmentNode[] = [
  { id: "exec", name: "Executive & Admin", short: "EXEC", x: -0.65, y: -0.4, z: 0.2 },
  { id: "ops", name: "Operations & Systems", short: "OPS", x: 0.65, y: -0.4, z: -0.1 },
  { id: "mktg", name: "Marketing & Ads", short: "MKTG", x: 0.8, y: 0.35, z: 0.3 },
  { id: "tech", name: "AI & Technology", short: "TECH", x: -0.8, y: 0.35, z: -0.2 },
  { id: "pm", name: "Project Management", short: "PM", x: 0.0, y: -0.7, z: 0.4 },
  { id: "media", name: "Social & Creative", short: "MEDIA", x: 0.0, y: 0.7, z: 0.1 },
];

export default function UnifiedDepartmentSculpture({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 450);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight || 450;
    };
    window.addEventListener("resize", handleResize);

    // Particle flow along interconnecting links
    const numLinkParticles = 120;
    const particles = Array.from({ length: numLinkParticles }, () => {
      const fromIdx = Math.floor(Math.random() * DEPARTMENTS.length);
      let toIdx = Math.floor(Math.random() * DEPARTMENTS.length);
      while (toIdx === fromIdx) toIdx = Math.floor(Math.random() * DEPARTMENTS.length);

      return {
        from: fromIdx,
        to: toIdx,
        t: Math.random(),
        speed: 0.002 + Math.random() * 0.004,
        size: 1.5 + Math.random() * 2.5,
        alpha: 0.4 + Math.random() * 0.6,
      };
    });

    // Outer floating dust particles
    const numDust = 60;
    const dust = Array.from({ length: numDust }, () => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: (Math.random() - 0.5) * 2,
      vx: (Math.random() - 0.5) * 0.001,
      vy: (Math.random() - 0.5) * 0.001,
      size: 1 + Math.random() * 2,
    }));

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height) * 0.38;

      // Subtle slow 3D rotation
      const rotY = Math.sin(time * 0.25) * 0.15;
      const rotX = Math.cos(time * 0.2) * 0.1;

      // Project 3D node position to 2D canvas space
      const project = (x: number, y: number, z: number) => {
        // Apply rotY then rotX
        const x1 = x * Math.cos(rotY) - z * Math.sin(rotY);
        const z1 = x * Math.sin(rotY) + z * Math.cos(rotY);
        const y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
        const z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);

        const perspective = 3 / (3 + z2);
        return {
          px: cx + x1 * scale * perspective,
          py: cy + y2 * scale * perspective,
          scale: perspective,
          z: z2,
        };
      };

      const projectedNodes = DEPARTMENTS.map((dept) => {
        const floatOffset = Math.sin(time + dept.x * 3) * 0.05;
        return {
          ...dept,
          ...project(dept.x, dept.y + floatOffset, dept.z),
        };
      });

      // Draw interconnecting golden structure lines
      ctx.lineWidth = 1.2;
      for (let i = 0; i < projectedNodes.length; i++) {
        for (let j = i + 1; j < projectedNodes.length; j++) {
          const n1 = projectedNodes[i];
          const n2 = projectedNodes[j];

          const grad = ctx.createLinearGradient(n1.px, n1.py, n2.px, n2.py);
          grad.addColorStop(0, "rgba(197, 164, 109, 0.25)");
          grad.addColorStop(0.5, "rgba(245, 228, 184, 0.4)");
          grad.addColorStop(1, "rgba(197, 164, 109, 0.25)");

          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(n1.px, n1.py);
          ctx.lineTo(n2.px, n2.py);
          ctx.stroke();
        }
      }

      // Draw traveling particles along connections
      particles.forEach((p) => {
        p.t += p.speed;
        if (p.t > 1) {
          p.t = 0;
          p.from = Math.floor(Math.random() * DEPARTMENTS.length);
          let next = Math.floor(Math.random() * DEPARTMENTS.length);
          while (next === p.from) next = Math.floor(Math.random() * DEPARTMENTS.length);
          p.to = next;
        }

        const n1 = projectedNodes[p.from];
        const n2 = projectedNodes[p.to];

        const curX = n1.px + (n2.px - n1.px) * p.t;
        const curY = n1.py + (n2.py - n1.py) * p.t;

        const pScale = n1.scale + (n2.scale - n1.scale) * p.t;

        ctx.fillStyle = `rgba(245, 228, 184, ${p.alpha * pScale})`;
        ctx.beginPath();
        ctx.arc(curX, curY, p.size * pScale, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw background ambient golden dust
      dust.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x > 1) d.x = -1;
        if (d.x < -1) d.x = 1;
        if (d.y > 1) d.y = -1;
        if (d.y < -1) d.y = 1;

        const pr = project(d.x, d.y, d.z);
        ctx.fillStyle = "rgba(197, 164, 109, 0.2)";
        ctx.beginPath();
        ctx.arc(pr.px, pr.py, d.size * pr.scale, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw central core hub glow
      const core = project(0, 0, 0);
      const coreGlow = ctx.createRadialGradient(core.px, core.py, 0, core.px, core.py, 120 * core.scale);
      coreGlow.addColorStop(0, "rgba(197, 164, 109, 0.35)");
      coreGlow.addColorStop(0.5, "rgba(197, 164, 109, 0.1)");
      coreGlow.addColorStop(1, "rgba(4, 28, 44, 0)");

      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(core.px, core.py, 120 * core.scale, 0, Math.PI * 2);
      ctx.fill();

      // Draw department nodes & labels
      projectedNodes.forEach((node) => {
        // Node outer glow
        const glow = ctx.createRadialGradient(node.px, node.py, 0, node.px, node.py, 35 * node.scale);
        glow.addColorStop(0, "rgba(245, 228, 184, 0.8)");
        glow.addColorStop(0.4, "rgba(197, 164, 109, 0.4)");
        glow.addColorStop(1, "rgba(197, 164, 109, 0)");

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(node.px, node.py, 35 * node.scale, 0, Math.PI * 2);
        ctx.fill();

        // Node center solid dot
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(node.px, node.py, 5 * node.scale, 0, Math.PI * 2);
        ctx.fill();

        // Node label pill box
        const fontSize = Math.max(11, Math.round(13 * node.scale));
        ctx.font = `${fontSize}px "Geist Mono", monospace`;

        const textWidth = ctx.measureText(node.short).width;
        const padX = 8 * node.scale;
        const padY = 4 * node.scale;

        const boxX = node.px - textWidth / 2 - padX;
        const boxY = node.py + 14 * node.scale;
        const boxW = textWidth + padX * 2;
        const boxH = fontSize + padY * 2;

        ctx.fillStyle = "rgba(4, 28, 44, 0.85)";
        ctx.strokeStyle = "rgba(197, 164, 109, 0.5)";
        ctx.lineWidth = 1;

        ctx.fillRect(boxX, boxY, boxW, boxH);
        ctx.strokeRect(boxX, boxY, boxW, boxH);

        ctx.fillStyle = "#f5f3ef";
        ctx.fillText(node.short, node.px - textWidth / 2, boxY + fontSize);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className={`relative w-full h-[450px] flex items-center justify-center overflow-hidden ${className ?? ""}`}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

import { useState, useEffect, useRef } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";

type HeroDriftProps = {
  title?: string;
  subtitle?: string;
  description?: string;
  tags?: string[];
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  introDelay?: number;
  className?: string;
};

export default function HeroDrift({
  title = "Your Business.\nElevated.",
  subtitle = "STRATEGY | OPERATIONS | GROWTH",
  description = "The Dean Consulting Group provides businesses with direction, clarity, strategic intelligence and sustainable growth.",
  tags = ["STRATEGY", "OPERATIONS", "GROWTH"],
  primaryButton = { text: "Schedule a Private Consultation", href: "#contact" },
  secondaryButton = { text: "Let's Build What's Next Together", href: "#about" },
  introDelay = 0,
  className,
}: HeroDriftProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [needleAngle, setNeedleAngle] = useState(0);
  const [isTouch, setIsTouch] = useState(false);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const touchDevice = matchMedia("(hover: none)").matches;
    setIsTouch(touchDevice);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isTouch) return;
    const x = e.clientX;
    const y = e.clientY;
    setCursorPos({ x, y });
    if (!isHovering) setIsHovering(true);

    const dx = x - lastPos.current.x;
    const dy = y - lastPos.current.y;
    if (Math.hypot(dx, dy) > 2) {
      const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      setNeedleAngle((prev) => {
        let diff = (angle - prev) % 360;
        if (diff < -180) diff += 360;
        if (diff > 180) diff -= 360;
        return prev + diff * 0.25;
      });
      lastPos.current = { x, y };
    }
  };

  const handlePointerLeave = () => {
    setIsHovering(false);
  };

  return (
    <section
      ref={heroRef}
      aria-label="Introduction"
      data-drift="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative h-svh min-h-[42rem] overflow-x-clip ${isHovering && !isTouch ? "cursor-none" : ""} ${className ?? ""}`}
    >
      {/* Subtle Oversized Compass Markings & Architectural Geometry */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-30 select-none">
        <svg className="size-full" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="compass-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C5A46D" stopOpacity="0.12" />
              <stop offset="60%" stopColor="#041C2C" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#05080D" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Central Atmospheric Glow */}
          <circle cx="500" cy="500" r="450" fill="url(#compass-glow)" />

          {/* Concentric Architectural Rings */}
          <circle cx="500" cy="500" r="380" stroke="#C5A46D" strokeWidth="0.75" strokeDasharray="3 9" fill="none" opacity="0.4" />
          <circle cx="500" cy="500" r="280" stroke="#C5A46D" strokeWidth="0.5" fill="none" opacity="0.3" />
          <circle cx="500" cy="500" r="180" stroke="#192C42" strokeWidth="1" strokeDasharray="1 6" fill="none" opacity="0.5" />

          {/* Cardinal Axis Lines */}
          <line x1="500" y1="50" x2="500" y2="950" stroke="#C5A46D" strokeWidth="0.5" opacity="0.25" />
          <line x1="50" y1="500" x2="950" y2="500" stroke="#C5A46D" strokeWidth="0.5" opacity="0.25" />

          {/* Diagonal Navigational Rays */}
          <line x1="182" y1="182" x2="818" y2="818" stroke="#192C42" strokeWidth="0.5" strokeDasharray="2 6" opacity="0.3" />
          <line x1="818" y1="182" x2="182" y2="818" stroke="#192C42" strokeWidth="0.5" strokeDasharray="2 6" opacity="0.3" />

          {/* Oversized Cardinal Degree Labels */}
          <text x="500" y="95" textAnchor="middle" fill="#C5A46D" fontSize="11" fontFamily="monospace" letterSpacing="0.2em" opacity="0.55">000° N</text>
          <text x="910" y="504" textAnchor="middle" fill="#C5A46D" fontSize="11" fontFamily="monospace" letterSpacing="0.2em" opacity="0.55">090° E</text>
          <text x="500" y="920" textAnchor="middle" fill="#C5A46D" fontSize="11" fontFamily="monospace" letterSpacing="0.2em" opacity="0.55">180° S</text>
          <text x="90" y="504" textAnchor="middle" fill="#C5A46D" fontSize="11" fontFamily="monospace" letterSpacing="0.2em" opacity="0.55">270° W</text>

          {/* Executive Coordinate Linework */}
          <text x="500" y="475" textAnchor="middle" fill="#F5F3EF" fontSize="9" fontFamily="monospace" letterSpacing="0.3em" opacity="0.3">38° 53' N · 77° 02' W</text>
        </svg>
      </div>

      {/* Interactive Custom Metallic Gold Compass Cursor */}
      {isHovering && !isTouch && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50 transition-opacity duration-200"
          style={{
            transform: `translate3d(${cursorPos.x - 22}px, ${cursorPos.y - 22}px, 0)`,
          }}
        >
          <div className="relative flex size-11 items-center justify-center rounded-full border border-[#C5A46D] bg-[#071322]/85 backdrop-blur-md shadow-[0_0_20px_rgba(197,164,109,0.4)]">
            {/* Outer Compass Housing Details */}
            <div className="absolute inset-0.5 rounded-full border border-[#C5A46D]/30" />
            <span className="absolute top-[3px] font-mono text-[7px] font-semibold leading-none text-[#C5A46D]">N</span>

            {/* Directional Needle */}
            <div
              className="relative flex h-7 w-2 items-center justify-center transition-transform duration-100 ease-out"
              style={{ transform: `rotate(${needleAngle}deg)` }}
            >
              {/* North Pointer (Brushed Metallic Gold) */}
              <div className="h-3.5 w-full bg-gradient-to-t from-[#C5A46D] to-[#F5F3EF]" style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }} />
              {/* South Pointer (Dark Ocean Navy) */}
              <div className="h-3.5 w-full bg-gradient-to-b from-[#041C2C] to-[#192C42]" style={{ clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)" }} />
              {/* Center Pivot Gem */}
              <div className="absolute size-1.5 rounded-full bg-[#C5A46D] shadow-[0_0_6px_#C5A46D]" />
            </div>
          </div>
        </div>
      )}

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex h-full w-[var(--container)] flex-col pb-7 pt-24 lg:pb-[1.625rem] lg:pt-[15svh]">
        <div className="flex flex-col gap-3">
          <BlurReveal delay={introDelay}>
            <span className="inline-block rounded-full border border-[#C5A46D]/40 bg-[#071322]/80 px-3.5 py-1 text-[length:var(--text-label)] font-mono uppercase tracking-[0.2em] text-[#C5A46D] backdrop-blur-md">
              {subtitle}
            </span>
          </BlurReveal>

          <BlurReveal
            as="h1"
            words={title}
            delay={introDelay + 0.1}
            className="max-w-[13ch] text-balance text-[length:var(--text-display)] font-light tracking-tight text-foreground"
          />
        </div>

        <div className="flex-1" />

        <div className="relative z-10">
          <div aria-hidden="true" className="absolute -left-[50vw] -right-[50vw] top-0 h-px bg-border lg:bg-[linear-gradient(90deg,var(--border)_0_33%,transparent_33%_67%,var(--border)_67%)]" />
          <div className="flex flex-col gap-6 pt-6 lg:gap-8 lg:pt-7">
            {description && (
              <BlurReveal as="p" delay={introDelay + 0.25} className="max-w-[28rem] text-balance text-[length:var(--text-label)] uppercase leading-[1.4] tracking-[0.03em] text-muted-foreground">
                {description}
              </BlurReveal>
            )}

            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              {tags.length > 0 && (
                <BlurReveal delay={introDelay + 0.35} className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[length:var(--text-label)] text-muted-foreground lg:text-[length:var(--text-small)]">
                  {tags.map((tag, i) => (
                    <div key={tag} className="flex items-center gap-4">
                      {i > 0 && <div aria-hidden="true" className="hidden size-1 rounded-full bg-[#C5A46D] opacity-70 lg:block" />}
                      <p className="whitespace-nowrap uppercase text-foreground/80">{tag}</p>
                    </div>
                  ))}
                </BlurReveal>
              )}

              <BlurReveal delay={introDelay + 0.45} className="flex w-full flex-col gap-2.5 lg:w-auto lg:flex-row">
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary flex items-center justify-center gap-2">
                    <p className="btn-label">{secondaryButton.text}</p>
                  </a>
                )}
                <StarButton text={primaryButton.text} href={primaryButton.href} className="w-full lg:w-auto" />
              </BlurReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

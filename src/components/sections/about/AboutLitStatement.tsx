import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import SweepText from "@/components/kit/SweepText";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

type Point = { title?: string; description: string };

type AboutLitStatementProps = {
  tag?: string;
  title?: string;
  items?: Point[];
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
  ariaLabel?: string;
  className?: string;
};

const AboutLitStatement = ({
  tag = "ABOUT THE DEAN CONSULTING GROUP",
  title = "Built to Help Businesses Run Better.",
  items = [
    { title: "Strategy + Hands-On Execution", description: "The Dean Consulting Group was built around a simple idea: growing businesses need more than advice—they need experienced people who can execute." },
    { title: "Operational Structure & Systems", description: "We bring strategy, operational support, and hands-on implementation together to create structure, solve problems, and keep businesses moving forward." },
  ],
  imageSrc = "https://img.b2bpic.net/free-photo/silhouette-two-business-people-leaning-against-each-other_23-2147626359.jpg",
  imageAlt = "Silhouette of DCG executive leaders",
  imageCaption = "dcg strategy hub",
  ariaLabel,
  className,
}: AboutLitStatementProps) => {
  const reduce = useReducedMotion();
  const ruleRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ruleRef, offset: ["start end", "start 0.5"] });
  const open = useTransform(scrollYProgress, (v) => (reduce ? 1 : Math.min(1, Math.max(0, v))));

  return (
    <section data-drift="hero" aria-label={ariaLabel ?? tag ?? "About"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
        {tag && (
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            {tag}
          </BlurReveal>
        )}
        <SweepText tag="h2" scrub text={title} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light" />
        <div ref={ruleRef} aria-hidden="true" className="relative h-px w-full">
          <motion.div style={{ scaleX: open }} className="absolute inset-y-0 left-0 w-1/3 origin-left bg-border will-change-transform" />
          <motion.div style={{ scaleX: open }} className="absolute inset-y-0 right-0 w-1/3 origin-right bg-border will-change-transform" />
        </div>
        <div className={cn("grid grid-cols-1 gap-10 lg:gap-12", imageSrc && "lg:grid-cols-[minmax(0,1fr)_minmax(16rem,30%)]")}>
          <div className="grid grid-cols-1 content-start gap-8 md:grid-cols-2 lg:gap-12">
            {items.map((item, index) => (
              <BlurReveal key={index} delay={Math.min(index, 3) * 0.1} className="flex max-w-[22.5rem] flex-col gap-3.5">
                <div className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-foreground">
                  <div aria-hidden="true" className="inline">{`[ ${pad(index + 1)} ]${item.title ? " " : ""}`}</div>
                  {item.title && <p className="inline">{item.title}</p>}
                </div>
                <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{item.description}</p>
              </BlurReveal>
            ))}
          </div>
          {imageSrc && (
            <div className="relative">
              <ImageScrollParallax
                imageSrc={imageSrc}
                imageAlt={imageAlt}
                strength={0.12}
                className="isolate aspect-[4/5] rounded-none bg-[radial-gradient(120%_90%_at_70%_20%,color-mix(in_srgb,var(--accent)_70%,white),color-mix(in_srgb,var(--accent)_45%,var(--deep))_45%,var(--deep))] [&_img]:mix-blend-multiply [&_img]:brightness-90 [&_img]:contrast-[1.4] [&_img]:grayscale"
              />
              {imageCaption && (
                <p className="absolute bottom-3 left-3.5 font-mono text-[length:var(--text-label)] text-white/80">{imageCaption}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutLitStatement;

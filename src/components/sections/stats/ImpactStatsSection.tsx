import BlurReveal from "@/components/kit/BlurReveal";

const STATS = [
  {
    value: "Proven",
    label: "ADVISORY EXPERIENCE",
    detail: "Proven advisory leadership across business consulting, operations, and technology."
  },
  {
    value: "Tailored",
    label: "EXECUTIVE SUPPORT",
    detail: "High-growth executive teams and business leaders empowered with tailored solutions."
  },
  {
    value: "Dedicated",
    label: "EXECUTION BANDWIDTH",
    detail: "Monthly bandwidth dedicated per executive engagement for uninterrupted execution."
  },
  {
    value: "Unified",
    label: "STRATEGY · OPERATIONS · GROWTH",
    detail: "Seamlessly integrated specialists delivering strategy, operations, and technical execution."
  }
];

export default function ImpactStatsSection() {
  return (
    <section id="impact" data-drift="stars" aria-label="Performance Impact" className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-10 lg:gap-12">
        <div className="kit-card border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 backdrop-blur-[14px] lg:p-8">
          <div className="flex flex-col gap-3">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary">
              EXECUTIVE PROOF POINTS
            </BlurReveal>
            <BlurReveal as="h2" words="100% U.S.-Based Executive & Operational Support" delay={0.05} className="max-w-[24ch] text-balance text-[length:var(--text-h1)] font-light text-foreground" />
            <BlurReveal as="p" delay={0.12} className="max-w-[36rem] text-balance text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
              Strategy is only valuable when turned into execution. We work alongside businesses to build systems, manage priorities, and drive measurable outcomes.
            </BlurReveal>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="kit-card flex flex-col justify-between border border-border bg-[color-mix(in_srgb,var(--card)_80%,transparent)] p-6 backdrop-blur-[14px] transition-all duration-300 hover:border-primary hover:bg-card"
            >
              <div>
                <span className="font-serif text-[length:var(--text-display)] font-light text-primary leading-none block mb-3">
                  {stat.value}
                </span>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-foreground mb-4">
                  {stat.label}
                </h3>
              </div>
              <p className="text-[length:var(--text-small)] leading-relaxed text-muted-foreground border-t border-border pt-4">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

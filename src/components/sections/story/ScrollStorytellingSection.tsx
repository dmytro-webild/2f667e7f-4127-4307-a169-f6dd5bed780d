import BlurReveal from "@/components/kit/BlurReveal";

type StoryPhase = {
  tag: string;
  title: string;
  subtitle: string;
  cards: {
    number: string;
    label: string;
    headline: string;
    detail: string;
    metric?: string;
  }[];
};

const PHASES: StoryPhase[] = [
  {
    tag: "PHASE 01 · THE FRICTION OF COMPLEXITY",
    title: "The Friction of Business Complexity",
    subtitle: "Fragmented systems, competing priorities, and operational noise dilute strategic potential.",
    cards: [
      {
        number: "01",
        label: "COMMUNICATIONS",
        headline: "Overflowing Communications",
        detail: "Executive focus fragmented across uncoordinated channels, reactive inbox management, and delayed decision cycles.",
        metric: "Friction Point"
      },
      {
        number: "02",
        label: "SYSTEMS",
        headline: "Fragmented Workflows",
        detail: "Disjointed tools and manual processes creating operational bottlenecks, double-handling, and administrative drain.",
        metric: "Friction Point"
      },
      {
        number: "03",
        label: "GROWTH",
        headline: "Missed Opportunities",
        detail: "Critical strategic initiatives delayed due to bandwidth constraints and lack of dedicated operational execution.",
        metric: "Friction Point"
      },
      {
        number: "04",
        label: "OPERATIONS",
        headline: "Competing Priorities",
        detail: "Leadership energy spent putting out operational fires rather than building long-term scalable enterprise value.",
        metric: "Friction Point"
      }
    ]
  },
  {
    tag: "PHASE 02 · THE TRANSFORMED ECOSYSTEM",
    title: "The Interconnected Business Ecosystem",
    subtitle: "DCG transforms operational chaos into an organized, high-performance growth engine.",
    cards: [
      {
        number: "05",
        label: "INTELLIGENCE",
        headline: "Strategic Clarity & Direction",
        detail: "Data-driven market intelligence, competitive positioning, and actionable executive roadmaps for market leadership.",
        metric: "Transformed"
      },
      {
        number: "06",
        label: "EFFICIENCY",
        headline: "Optimized Workflows & SOPs",
        detail: "Streamlined processes, automated lead pipelines, and repeatable organizational systems engineered for scale.",
        metric: "Transformed"
      },
      {
        number: "07",
        label: "EXECUTION",
        headline: "Dedicated Executive Support",
        detail: "High-level U.S.-based executive assistance managing calendar, inbox, travel, and operational execution.",
        metric: "Transformed"
      },
      {
        number: "08",
        label: "SCALE",
        headline: "Sustainable Enterprise Growth",
        detail: "Robust technological infrastructure and intelligent automation delivering predictable, repeatable expansion.",
        metric: "Transformed"
      }
    ]
  }
];

export default function ScrollStorytellingSection() {
  return (
    <section id="story" data-drift="galaxy" aria-label="Transformation Story" className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-16 lg:gap-24">
        {PHASES.map((phase, pIndex) => (
          <div key={phase.tag} className="flex flex-col gap-8">
            {/* Header Card */}
            <div className="kit-card border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 backdrop-blur-[14px] lg:p-8">
              <div className="flex flex-col gap-3">
                <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary">
                  {phase.tag}
                </BlurReveal>
                <BlurReveal as="h2" words={phase.title} delay={0.05} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light text-foreground" />
                <BlurReveal as="p" delay={0.12} className="max-w-[36rem] text-balance text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
                  {phase.subtitle}
                </BlurReveal>
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {phase.cards.map((card) => (
                <div
                  key={card.number}
                  className={`group relative flex flex-col justify-between border p-6 backdrop-blur-[14px] transition-all duration-300 hover:border-primary ${
                    pIndex === 0
                      ? "border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] hover:bg-[color-mix(in_srgb,var(--card)_70%,transparent)]"
                      : "border-primary/30 bg-[color-mix(in_srgb,var(--card)_80%,transparent)] hover:bg-[color-mix(in_srgb,var(--card)_95%,transparent)]"
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between font-mono text-[length:var(--text-label)]">
                      <span className="text-primary">{`[ ${card.number} ]`}</span>
                      <span className={`px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest border ${
                        pIndex === 0 
                          ? "border-border bg-muted/60 text-muted-foreground" 
                          : "border-primary/40 bg-primary/10 text-primary"
                      }`}>
                        {card.metric}
                      </span>
                    </div>

                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {card.label}
                    </p>

                    <h3 className="text-[length:var(--text-h3)] font-light text-foreground group-hover:text-primary transition-colors duration-300">
                      {card.headline}
                    </h3>
                  </div>

                  <p className="mt-6 text-[length:var(--text-small)] leading-relaxed text-muted-foreground">
                    {card.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

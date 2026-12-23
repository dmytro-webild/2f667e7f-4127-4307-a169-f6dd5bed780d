import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import AboutLitStatement from "@/components/sections/about/AboutLitStatement";
import SEO from "@/components/SEO";

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About The Dean Consulting Group | Strategy, Operations & Business Growth"
        description="Learn about The Dean Consulting Group (DCG) — a multidisciplinary business solutions organization bridging the gap between strategic vision and day-to-day operational execution."
        keywords="about the dean consulting group, business consulting firm, strategy and operations, enterprise execution, U.S. executive support team"
        canonicalPath="/about"
      />

      <ParticleDriftStage variant="drift" />

      {/* Hero Section */}
      <section id="about-hero" data-drift="hero" className="relative py-[calc(var(--section-space)*1.2)] border-b border-border/40">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-4">
            ABOUT THE DEAN CONSULTING GROUP
          </BlurReveal>

          <BlurReveal as="h1" delay={0.05} className="max-w-[24ch] text-balance text-[length:var(--text-h1)] font-light leading-[var(--heading-leading)] text-foreground">
            We Don't Just Advise. We Execute.
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[44rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            The Dean Consulting Group (DCG) is a unified, multidisciplinary business solutions organization engineered to empower enterprise growth through high-level Strategy, operational efficiency, and hands-on Execution.
          </BlurReveal>

          <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/contact" className="btn-primary text-[length:var(--text-small)] px-6 py-3">
              Schedule a Private Consultation
            </a>
            <a href="/services" className="btn-secondary text-[length:var(--text-small)] px-6 py-3">
              Explore Our Capabilities
            </a>
          </BlurReveal>
        </div>
      </section>

      {/* 3D Particle Ecosystem Interactive Section */}
      <div id="model" data-webild-section="AboutParticleShape" data-section="model">
        <AboutParticleShape
          title="Unified Business Ecosystem"
          description="Connecting strategy, operations, and execution under one multidisciplinary organization to deliver operational clarity and high-impact growth."
          note="Strategy | Operations | Growth"
          hint="Interact to explore"
          touchHint="Drag to inspect"
          primaryButton={{
            text: "Explore Capabilities",
            href: "/services"
          }}
        />
      </div>

      {/* Mission & Philosophy */}
      <div id="philosophy" data-webild-section="AboutLitStatement" data-section="philosophy">
        <AboutLitStatement
          tag="Mission & Philosophy"
          title="Bridging the Gap Between Strategic Vision and Operational Reality"
          items={[
            {
              title: "Unified Execution Model",
              description: "The Dean Consulting Group solves the fundamental challenge facing growth-minded businesses: bridging the gap between strategic vision and day-to-day operational execution."
            },
            {
              title: "Operational Engines",
              description: "From executive administration and SOP playbooks to multi-channel marketing, CRM automation, and AI-driven tech, we build and run the operational engines that allow leadership to lead."
            },
            {
              title: "Commitment to Client Success",
              description: "We work alongside business owners and leadership teams as true partners, dedicated to delivering measurable results, long-term operational resilience, and sustainable growth."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/3d-rendering-business-meeting-working-room-office-building_105762-1972.jpg?_wi=1"
          imageAlt="3d rendering business meeting and working room on office building"
        />
      </div>

      {/* Core Values */}
      <section id="core-values" data-drift="galaxy" className="relative py-[var(--section-space)] border-t border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-3 kit-card p-[1.375rem] lg:p-8 text-center max-w-[36rem] mx-auto">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              FOUNDATIONAL PRINCIPLES
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-light">
              Core Values
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body)] text-muted-foreground">
              The foundational principles that guide how The DCG Team serves clients, builds solutions, and delivers results.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <BlurReveal delay={0.1} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-accent text-[length:var(--text-small)]">[ VALUE 01 ]</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Execution Over Advice
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                We don't just hand you a report and walk away. We work alongside you to implement, build, and deliver — turning high-level strategy into tangible business outcomes.
              </p>
            </BlurReveal>

            <BlurReveal delay={0.2} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-accent text-[length:var(--text-small)]">[ VALUE 02 ]</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Partnership, Not Transactions
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                Every client engagement is built on trust, transparency, and a genuine commitment to long-term success. We treat your business priorities with the same care as our own.
              </p>
            </BlurReveal>

            <BlurReveal delay={0.3} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-accent text-[length:var(--text-small)]">[ VALUE 03 ]</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Precision and Professionalism
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                We hold ourselves to a high standard in everything we do — from the quality of our work products to the way we communicate and show up for client organizations.
              </p>
            </BlurReveal>

            <BlurReveal delay={0.4} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-accent text-[length:var(--text-small)]">[ VALUE 04 ]</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Adaptability
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                No two businesses are identical. We tailor our approach, our solutions, and our execution capacity to fit your specific operational needs, culture, and scaling goals.
              </p>
            </BlurReveal>
          </div>
        </div>
      </section>

      {/* Our Process Methodology */}
      <section id="our-process" data-drift="hero" className="relative py-[var(--section-space)] border-t border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-3 kit-card p-[1.375rem] lg:p-8 text-center max-w-[36rem] mx-auto">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              METHODOLOGY
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-light">
              Our Execution Process
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body)] text-muted-foreground">
              A structured 4-step framework designed to take your priorities from strategy to completion.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <BlurReveal delay={0.1} className="kit-card flex flex-col p-6 lg:p-8 border-l-2 border-l-accent">
              <span className="font-mono text-accent text-[length:var(--text-h2)] font-light">01</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Discovery
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                We start by evaluating your business model, operational bottlenecks, growth goals, and strategic priorities.
              </p>
            </BlurReveal>

            <BlurReveal delay={0.2} className="kit-card flex flex-col p-6 lg:p-8 border-l-2 border-l-accent">
              <span className="font-mono text-accent text-[length:var(--text-h2)] font-light">02</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Scope & Planning
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                We architect the right engagement model, team alignment, support scope, and timeline tailored to your company.
              </p>
            </BlurReveal>

            <BlurReveal delay={0.3} className="kit-card flex flex-col p-6 lg:p-8 border-l-2 border-l-accent">
              <span className="font-mono text-accent text-[length:var(--text-h2)] font-light">03</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Execution
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                The DCG Team integrates into your daily workflows, driving action, managing systems, and delivering consistent output.
              </p>
            </BlurReveal>

            <BlurReveal delay={0.4} className="kit-card flex flex-col p-6 lg:p-8 border-l-2 border-l-accent">
              <span className="font-mono text-accent text-[length:var(--text-h2)] font-light">04</span>
              <h3 className="mt-4 text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Review & Optimization
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                We regularly analyze performance metrics, gather feedback, refine workflows, and optimize support as your organization scales.
              </p>
            </BlurReveal>
          </div>
        </div>
      </section>

      {/* The DCG Team Section */}
      <section id="team" data-drift="stars" className="relative py-[var(--section-space)] border-t border-border/40">
        <div className="mx-auto w-[var(--container)] kit-card p-8 lg:p-12">
          <div className="max-w-[42rem]">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
              OUR PROFESSIONALS
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h1)] font-heading font-light text-foreground">
              The DCG Team
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="mt-4 text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
              Our strength lies in our collective expertise. The DCG Team brings together U.S.-based professionals across executive assistance, business operations, project management, digital technology, marketing, and strategy.
            </BlurReveal>
            <BlurReveal as="p" delay={0.2} className="mt-4 text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
              Instead of relying on isolated individuals or fragmented freelancers, our clients benefit from a dedicated, unified team working in lockstep to support their vision.
            </BlurReveal>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="relative py-[calc(var(--section-space)*0.8)] border-t border-border/40">
        <div className="mx-auto w-[var(--container)] text-center flex flex-col items-center">
          <BlurReveal as="h2" className="text-[length:var(--text-h1)] font-heading font-light text-foreground max-w-[24ch]">
            Let's Build What's Next Together.
          </BlurReveal>
          <BlurReveal as="p" delay={0.1} className="mt-4 text-[length:var(--text-body)] text-muted-foreground max-w-[36rem]">
            Schedule a private consultation to discuss how The Dean Consulting Group can support your business goals.
          </BlurReveal>
          <BlurReveal as="div" delay={0.2} className="mt-8">
            <a href="/contact" className="btn-primary text-[length:var(--text-body)] px-8 py-3.5">
              Schedule a Private Consultation
            </a>
          </BlurReveal>
        </div>
      </section>
    </>
  );
}

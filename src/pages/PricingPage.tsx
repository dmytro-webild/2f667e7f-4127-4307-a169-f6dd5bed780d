import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import UnifiedDepartmentSculpture from "@/components/sections/pricing/UnifiedDepartmentSculpture";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ConsultationForm from "@/components/sections/contact/ConsultationForm";

export default function PricingPage() {
  const [selectedPackage, setSelectedPackage] = useState<string>("Dedicated Support: Foundation ($675+/month)");
  const navigate = useNavigate();

  const handleSelectPackage = (pkg: string) => {
    setSelectedPackage(pkg);
    // Smooth scroll to the contact form on this page or navigate with query param
    const contactSec = document.getElementById("contact");
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/contact?plan=${encodeURIComponent(pkg)}`);
    }
  };

  return (
    <>
      <ParticleDriftStage variant="drift" />

      {/* Hero Section */}
      <section id="pricing-hero" data-drift="hero" className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-4">
            Plans & Pricing
          </BlurReveal>

          <BlurReveal as="h1" delay={0.05} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light leading-[var(--heading-leading)]">
            Flexible Support for Every Stage of Growth
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[42rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            From dedicated executive assistant packages to social media management, systems automation, custom projects, and flagship partnerships — every plan is built around your business.
          </BlurReveal>

          <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#dedicated-support" className="btn-secondary text-[length:var(--text-small)]">
              Support Packages
            </a>
            <a href="#full-scale" className="btn-primary text-[length:var(--text-small)]">
              Full Scale Partnership
            </a>
            <a href="/contact" className="btn-secondary text-[length:var(--text-small)]">
              Consultation Page
            </a>
          </BlurReveal>
        </div>
      </section>

      {/* 1. Dedicated Business Support */}
      <section id="dedicated-support" data-drift="galaxy" className="relative py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-4 kit-card p-[1.375rem] lg:p-8">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              SUPPORT PACKAGES
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="max-w-[28ch] text-balance text-[length:var(--text-h1)] font-light">
              Dedicated U.S.-Based Talent for the Work That Moves Your Business Forward
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="max-w-[44rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              Get dedicated support across executive assistance, operations, project management, administration, and more. Our professionals integrate into your business, take ownership of the work, and provide the capacity you need to operate and grow — without the commitment of another full-time hire.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {/* Foundation */}
            <BlurReveal delay={0.1} className="kit-card flex flex-col p-6">
              <div className="min-h-[1.75rem] mb-2 flex items-center" aria-hidden="true" />
              <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-wider">FOUNDATION</span>
              <div className="mt-4">
                <span className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">Starting at</span>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 max-w-full">
                  <span className="text-[clamp(1.2rem,1.5vw,1.85rem)] font-heading font-light text-foreground leading-none tracking-tight whitespace-nowrap">$675+</span>
                  <span className="text-[clamp(0.6rem,0.75vw,0.925rem)] font-mono text-muted-foreground uppercase tracking-normal opacity-80 whitespace-nowrap">/month</span>
                </div>
                <span className="block mt-2 font-mono text-[length:var(--text-small)] text-accent font-medium">15 hours per month</span>
              </div>
              <p className="mt-4 text-[length:var(--text-small)] text-muted-foreground leading-relaxed flex-grow">
                Reliable, professional support for business owners who need consistent executive, administrative, and operational help without a full-time hire.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-[length:var(--text-small)] text-foreground">
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Dedicated U.S.-based support professional</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Inbox and email management</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Calendar and scheduling support</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Client communications</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Research and information gathering</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Follow-up and task tracking</li>
              </ul>
              <button
                onClick={() => handleSelectPackage("Dedicated Support: Foundation ($675+/month)")}
                className="btn-secondary mt-8 w-full text-[length:var(--text-small)]"
              >
                Select Foundation
              </button>
            </BlurReveal>

            {/* Momentum (Featured) */}
            <BlurReveal delay={0.15} className="kit-card relative flex flex-col p-6 border-accent/60 bg-[color-mix(in_srgb,var(--background)_90%,transparent)]">
              <div className="min-h-[1.75rem] mb-2 flex items-center">
                <span className="border border-accent/80 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent font-medium">MOST POPULAR</span>
              </div>
              <span className="font-mono text-[length:var(--text-label)] text-accent uppercase tracking-wider">MOMENTUM</span>
              <div className="mt-4">
                <span className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">Starting at</span>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 max-w-full">
                  <span className="text-[clamp(1.2rem,1.5vw,1.85rem)] font-heading font-light text-foreground leading-none tracking-tight whitespace-nowrap">$1,350+</span>
                  <span className="text-[clamp(0.6rem,0.75vw,0.925rem)] font-mono text-muted-foreground uppercase tracking-normal opacity-80 whitespace-nowrap">/month</span>
                </div>
                <span className="block mt-2 font-mono text-[length:var(--text-small)] text-accent font-medium">30 hours per month</span>
              </div>
              <p className="mt-4 text-[length:var(--text-small)] text-muted-foreground leading-relaxed flex-grow">
                For growing businesses that need consistent, hands-on support across communications, scheduling, operations, and project coordination.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-[length:var(--text-small)] text-foreground">
                <li className="flex items-start gap-2 text-accent font-medium"><span className="font-mono">✓</span> Everything in Foundation</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Expanded inbox and calendar management</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Vendor and partner communication</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> CRM and client management support</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Document preparation and reporting</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Light project coordination</li>
              </ul>
              <button
                onClick={() => handleSelectPackage("Dedicated Support: Momentum ($1,350+/month)")}
                className="btn-primary mt-8 w-full text-[length:var(--text-small)]"
              >
                Select Momentum
              </button>
            </BlurReveal>

            {/* Scale */}
            <BlurReveal delay={0.2} className="kit-card flex flex-col p-6">
              <div className="min-h-[1.75rem] mb-2 flex items-center" aria-hidden="true" />
              <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-wider">SCALE</span>
              <div className="mt-4">
                <span className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">Starting at</span>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 max-w-full">
                  <span className="text-[clamp(1.2rem,1.5vw,1.85rem)] font-heading font-light text-foreground leading-none tracking-tight whitespace-nowrap">$2,700+</span>
                  <span className="text-[clamp(0.6rem,0.75vw,0.925rem)] font-mono text-muted-foreground uppercase tracking-normal opacity-80 whitespace-nowrap">/month</span>
                </div>
                <span className="block mt-2 font-mono text-[length:var(--text-small)] text-accent font-medium">60 hours per month</span>
              </div>
              <p className="mt-4 text-[length:var(--text-small)] text-muted-foreground leading-relaxed flex-grow">
                For businesses scaling quickly that need a dedicated professional managing multiple priorities, operations, and projects simultaneously.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-[length:var(--text-small)] text-foreground">
                <li className="flex items-start gap-2 text-accent font-medium"><span className="font-mono">✓</span> Everything in Momentum</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Dedicated operational management</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Multi-project oversight and coordination</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Systems implementation and optimization</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> SOP development and documentation</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Hiring and onboarding coordination</li>
              </ul>
              <button
                onClick={() => handleSelectPackage("Dedicated Support: Scale ($2,700+/month)")}
                className="btn-secondary mt-8 w-full text-[length:var(--text-small)]"
              >
                Select Scale
              </button>
            </BlurReveal>

            {/* Strategic */}
            <BlurReveal delay={0.25} className="kit-card flex flex-col p-6">
              <div className="min-h-[1.75rem] mb-2 flex items-center" aria-hidden="true" />
              <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-wider">STRATEGIC</span>
              <div className="mt-4">
                <span className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">Starting at</span>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 max-w-full">
                  <span className="text-[clamp(1.2rem,1.5vw,1.85rem)] font-heading font-light text-foreground leading-none tracking-tight whitespace-nowrap">$3,600+</span>
                  <span className="text-[clamp(0.6rem,0.75vw,0.925rem)] font-mono text-muted-foreground uppercase tracking-normal opacity-80 whitespace-nowrap">/month</span>
                </div>
                <span className="block mt-2 font-mono text-[length:var(--text-small)] text-accent font-medium">80 hours per month</span>
              </div>
              <p className="mt-4 text-[length:var(--text-small)] text-muted-foreground leading-relaxed flex-grow">
                For executives and business owners who need a high-level support partner managing the full scope of business operations, projects, and executive functions.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-[length:var(--text-small)] text-foreground">
                <li className="flex items-start gap-2 text-accent font-medium"><span className="font-mono">✓</span> Everything in Scale</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Full executive and operational support</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Business operations management</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Cross-functional team coordination</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> High-level project & initiative management</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Stakeholder and client relationship support</li>
              </ul>
              <button
                onClick={() => handleSelectPackage("Dedicated Support: Strategic ($3,600+/month)")}
                className="btn-secondary mt-8 w-full text-[length:var(--text-small)]"
              >
                Select Strategic
              </button>
            </BlurReveal>

            {/* Enterprise */}
            <BlurReveal delay={0.3} className="kit-card flex flex-col p-6">
              <div className="min-h-[1.75rem] mb-2 flex items-center" aria-hidden="true" />
              <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-wider">ENTERPRISE</span>
              <div className="mt-4">
                <span className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">Starting at</span>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 max-w-full">
                  <span className="text-[clamp(1.2rem,1.5vw,1.85rem)] font-heading font-light text-foreground leading-none tracking-tight whitespace-nowrap">$5,000+</span>
                  <span className="text-[clamp(0.6rem,0.75vw,0.925rem)] font-mono text-muted-foreground uppercase tracking-normal opacity-80 whitespace-nowrap">/month</span>
                </div>
                <span className="block mt-2 font-mono text-[length:var(--text-small)] text-accent font-medium">Custom capacity</span>
              </div>
              <p className="mt-4 text-[length:var(--text-small)] text-muted-foreground leading-relaxed flex-grow">
                For organizations that need a fully embedded executive support partner managing complex, multi-layered business functions at scale.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-[length:var(--text-small)] text-foreground">
                <li className="flex items-start gap-2 text-accent font-medium"><span className="font-mono">✓</span> Everything in Strategic</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Custom engagement structure</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Dedicated team resources</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Full operational management</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Custom reporting and dashboards</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Priority access and response</li>
                <li className="flex items-start gap-2"><span className="text-accent font-mono">✓</span> Quarterly strategic review</li>
              </ul>
              <button
                onClick={() => handleSelectPackage("Dedicated Support: Enterprise ($5,000+/month)")}
                className="btn-secondary mt-8 w-full text-[length:var(--text-small)]"
              >
                Select Enterprise
              </button>
            </BlurReveal>
          </div>

          <p className="text-center font-mono text-[length:var(--text-small)] text-muted-foreground">
            All packages are billed monthly. Hours do not roll over. Custom packages available upon request.
          </p>
        </div>
      </section>

      {/* 2. Social Media Management */}
      <section id="social-media" data-drift="stars" className="relative py-[var(--section-space)] border-t border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-4 kit-card p-[1.375rem] lg:p-8">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              SOCIAL MEDIA MANAGEMENT
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light">
              Consistent. Strategic. On-Brand.
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="max-w-[44rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              Let us manage your social presence so you can focus on running your business. Every plan includes strategy, content creation, and consistent posting.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Starter */}
            <BlurReveal delay={0.1} className="kit-card flex flex-col p-6 lg:p-8">
              <div className="min-h-[1.75rem] mb-2 flex items-center" aria-hidden="true" />
              <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-wider">STARTER</span>
              <div className="mt-4">
                <span className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">Starting at</span>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 max-w-full">
                  <span className="text-[clamp(1.35rem,1.8vw,2.1rem)] font-heading font-light text-foreground leading-none tracking-tight whitespace-nowrap">$750+</span>
                  <span className="text-[clamp(0.675rem,0.9vw,1.05rem)] font-mono text-muted-foreground uppercase tracking-normal opacity-80 whitespace-nowrap">/month</span>
                </div>
                <span className="block mt-2 font-mono text-[length:var(--text-small)] text-accent font-medium">Up to 8 posts per month</span>
              </div>
              <p className="mt-4 text-[length:var(--text-small)] text-muted-foreground leading-relaxed flex-grow">
                For businesses establishing their social media presence with consistent, professional content.
              </p>
              <ul className="mt-6 space-y-3 border-t border-border pt-6 text-[length:var(--text-small)] text-foreground">
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Custom content creation (photos + graphic design)</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Up to 8 scheduled posts per month</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Basic community engagement (likes, comments, DMs)</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Monthly performance report with key insights</li>
              </ul>
              <button
                onClick={() => handleSelectPackage("Social Media: Starter ($750+/month)")}
                className="btn-secondary mt-8 w-full text-[length:var(--text-small)]"
              >
                Select Starter
              </button>
            </BlurReveal>

            {/* Growth (Most Popular) */}
            <BlurReveal delay={0.2} className="kit-card relative flex flex-col p-6 lg:p-8 border-accent/60 bg-[color-mix(in_srgb,var(--background)_90%,transparent)]">
              <div className="min-h-[1.75rem] mb-2 flex items-center">
                <span className="border border-accent/80 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent font-medium">MOST POPULAR</span>
              </div>
              <span className="font-mono text-[length:var(--text-label)] text-accent uppercase tracking-wider">GROWTH</span>
              <div className="mt-4">
                <span className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">Starting at</span>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 max-w-full">
                  <span className="text-[clamp(1.35rem,1.8vw,2.1rem)] font-heading font-light text-foreground leading-none tracking-tight whitespace-nowrap">$1,250+</span>
                  <span className="text-[clamp(0.675rem,0.9vw,1.05rem)] font-mono text-muted-foreground uppercase tracking-normal opacity-80 whitespace-nowrap">/month</span>
                </div>
                <span className="block mt-2 font-mono text-[length:var(--text-small)] text-accent font-medium">Up to 16 posts per month</span>
              </div>
              <p className="mt-4 text-[length:var(--text-small)] text-muted-foreground leading-relaxed flex-grow">
                For businesses ready to grow their audience with elevated content and active engagement.
              </p>
              <ul className="mt-6 space-y-3 border-t border-border pt-6 text-[length:var(--text-small)] text-foreground">
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Custom content creation (photos + graphic design + reels)</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Up to 16 scheduled posts per month</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Enhanced community engagement (likes, comments, DMs, story replies)</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Monthly performance report with strategy adjustments</li>
              </ul>
              <button
                onClick={() => handleSelectPackage("Social Media: Growth ($1,250+/month)")}
                className="btn-primary mt-8 w-full text-[length:var(--text-small)]"
              >
                Select Growth
              </button>
            </BlurReveal>

            {/* Elite */}
            <BlurReveal delay={0.3} className="kit-card flex flex-col p-6 lg:p-8">
              <div className="min-h-[1.75rem] mb-2 flex items-center" aria-hidden="true" />
              <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-wider">ELITE</span>
              <div className="mt-4">
                <span className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">Starting at</span>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 max-w-full">
                  <span className="text-[clamp(1.35rem,1.8vw,2.1rem)] font-heading font-light text-foreground leading-none tracking-tight whitespace-nowrap">$1,850+</span>
                  <span className="text-[clamp(0.675rem,0.9vw,1.05rem)] font-mono text-muted-foreground uppercase tracking-normal opacity-80 whitespace-nowrap">/month</span>
                </div>
                <span className="block mt-2 font-mono text-[length:var(--text-small)] text-accent font-medium">Up to 24 posts per month</span>
              </div>
              <p className="mt-4 text-[length:var(--text-small)] text-muted-foreground leading-relaxed flex-grow">
                Full-service social media management for businesses that want maximum impact and strategic growth.
              </p>
              <ul className="mt-6 space-y-3 border-t border-border pt-6 text-[length:var(--text-small)] text-foreground">
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Custom content creation (photos + design + reels + stories)</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Up to 24 scheduled posts per month</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Proactive community management</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Detailed monthly performance analytics</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Quarterly strategy call to review goals</li>
              </ul>
              <button
                onClick={() => handleSelectPackage("Social Media: Elite ($1,850+/month)")}
                className="btn-secondary mt-8 w-full text-[length:var(--text-small)]"
              >
                Select Elite
              </button>
            </BlurReveal>
          </div>

          {/* Social Media Add-On */}
          <BlurReveal delay={0.4} className="kit-card flex flex-col lg:flex-row items-center justify-between p-6 lg:p-8 gap-6">
            <div className="max-w-[38rem]">
              <div className="flex items-center gap-3">
                <span className="border border-border bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">ADD-ON</span>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light">Travel & Day-Of Content</h3>
              </div>
              <p className="mt-2 text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
                On-site content capture for events, conferences, and business travel. Up to 3 hours of local on-site content capture.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-6 shrink-0 w-full lg:w-auto">
              <div className="text-center sm:text-right">
                <span className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">Starting at</span>
                <span className="text-[length:var(--text-h2)] font-heading font-light text-foreground">$450+</span>
              </div>
              <button
                onClick={() => handleSelectPackage("Social Media Add-on: Travel & Day-Of Content ($450+)")}
                className="btn-secondary w-full sm:w-auto text-[length:var(--text-small)]"
              >
                Add to Any Plan
              </button>
            </div>
          </BlurReveal>
        </div>
      </section>

      {/* 3. Systems & Automation */}
      <section id="systems-automation" data-drift="model" className="relative py-[var(--section-space)] border-t border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-4 kit-card p-[1.375rem] lg:p-8">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              SYSTEMS & AUTOMATION
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="max-w-[24ch] text-balance text-[length:var(--text-h1)] font-light">
              Build the Infrastructure Your Business Needs to Scale
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="max-w-[44rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              We design and implement the systems, workflows, and automations that eliminate manual work and create operational efficiency.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Foundation */}
            <BlurReveal delay={0.1} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-wider">FOUNDATION</span>
              <div className="mt-4">
                <span className="text-[length:var(--text-h2)] font-heading font-light text-foreground block">Custom Pricing</span>
              </div>
              <p className="mt-3 text-[length:var(--text-small)] text-muted-foreground leading-relaxed flex-grow">
                Core systems setup for businesses building their operational foundation.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-border pt-6 text-[length:var(--text-small)] text-foreground">
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> CRM setup and configuration</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Basic workflow automation</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Document management system</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Standard operating procedures</li>
              </ul>
              <button
                onClick={() => handleSelectPackage("Systems & Automation: Foundation (Custom Pricing)")}
                className="btn-secondary mt-8 w-full text-[length:var(--text-small)]"
              >
                Get a Quote
              </button>
            </BlurReveal>

            {/* Advanced */}
            <BlurReveal delay={0.2} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-wider">ADVANCED</span>
              <div className="mt-4">
                <span className="text-[length:var(--text-h2)] font-heading font-light text-foreground block">Custom Pricing</span>
              </div>
              <p className="mt-3 text-[length:var(--text-small)] text-muted-foreground leading-relaxed flex-grow">
                Comprehensive systems integration for growing businesses.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-border pt-6 text-[length:var(--text-small)] text-foreground">
                <li className="flex items-start gap-2.5 text-accent font-medium"><span className="font-mono">✓</span> Everything in Foundation</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Multi-platform integrations</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Advanced automation workflows</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Custom reporting dashboards</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Team training and documentation</li>
              </ul>
              <button
                onClick={() => handleSelectPackage("Systems & Automation: Advanced (Custom Pricing)")}
                className="btn-secondary mt-8 w-full text-[length:var(--text-small)]"
              >
                Get a Quote
              </button>
            </BlurReveal>

            {/* Enterprise */}
            <BlurReveal delay={0.3} className="kit-card flex flex-col p-6 lg:p-8">
              <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-wider">ENTERPRISE</span>
              <div className="mt-4">
                <span className="text-[length:var(--text-h2)] font-heading font-light text-foreground block">Custom Pricing</span>
              </div>
              <p className="mt-3 text-[length:var(--text-small)] text-muted-foreground leading-relaxed flex-grow">
                Full-scale systems architecture for complex business operations.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-border pt-6 text-[length:var(--text-small)] text-foreground">
                <li className="flex items-start gap-2.5 text-accent font-medium"><span className="font-mono">✓</span> Everything in Advanced</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Custom system architecture</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> API integrations</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Ongoing optimization and support</li>
                <li className="flex items-start gap-2.5"><span className="text-accent font-mono">✓</span> Dedicated systems consultant</li>
              </ul>
              <button
                onClick={() => handleSelectPackage("Systems & Automation: Enterprise (Custom Pricing)")}
                className="btn-secondary mt-8 w-full text-[length:var(--text-small)]"
              >
                Get a Quote
              </button>
            </BlurReveal>
          </div>

          <p className="text-center font-mono text-[length:var(--text-small)] text-muted-foreground max-w-[50rem] mx-auto">
            Systems & Automation engagements may include initial setup/build fees, monthly platform fees, management fees, and usage-based fees. Final pricing is determined based on scope, functionality, usage, and ongoing management requirements.
          </p>
        </div>
      </section>

      {/* 4. Marketing & Advertising */}
      <section id="marketing-advertising" data-drift="close" className="relative py-[var(--section-space)] border-t border-border/40">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center kit-card p-6 lg:p-12">
            <div>
              <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                MARKETING & ADVERTISING
              </BlurReveal>

              <BlurReveal as="h2" delay={0.05} className="mt-3 text-[length:var(--text-h1)] font-heading font-light">
                Data-Driven Campaigns Built for Customer Acquisition
              </BlurReveal>

              <BlurReveal as="p" delay={0.15} className="mt-4 text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
                Custom engagement pricing for market research, advertising management, creative production, customer acquisition and campaign optimization.
              </BlurReveal>

              <BlurReveal as="div" delay={0.25} className="mt-6 inline-block border border-border bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] px-4 py-2">
                <span className="font-mono text-[length:var(--text-small)] text-muted-foreground uppercase tracking-wider">Pricing: Custom Engagement</span>
              </BlurReveal>

              <BlurReveal as="div" delay={0.35} className="mt-8">
                <button
                  onClick={() => handleSelectPackage("Marketing & Advertising (Custom Engagement)")}
                  className="btn-primary text-[length:var(--text-small)]"
                >
                  Request Marketing Quote
                </button>
              </BlurReveal>
            </div>

            <div className="space-y-3">
              {[
                { title: "Market Research & Intelligence", desc: "Target audience analysis, competitive benchmarking, and growth positioning." },
                { title: "Google Ads & Meta Ads Management", desc: "Multi-channel advertising campaign setup, audience targeting, and ROI tracking." },
                { title: "Commercial & Creative Production", desc: "High-converting ad creative, video assets, graphics, and landing page copy." },
                { title: "Customer Acquisition & Lead Funnels", desc: "Architecting end-to-end client acquisition funnels and automated nurturing." },
                { title: "Campaign Optimization & Analytics", desc: "Continuous testing, bid management, conversion rate optimization, and transparent reporting." },
              ].map((item, idx) => (
                <BlurReveal key={item.title} delay={0.08 * idx} className="flex items-start gap-4 border border-border/80 bg-[color-mix(in_srgb,var(--background)_60%,transparent)] p-4">
                  <span className="font-mono text-accent text-[length:var(--text-small)]">{`[ 0${idx + 1} ]`}</span>
                  <div>
                    <h4 className="font-heading font-light text-foreground text-[length:var(--text-h3)]">{item.title}</h4>
                    <p className="text-[length:var(--text-small)] text-muted-foreground mt-0.5 leading-normal">{item.desc}</p>
                  </div>
                </BlurReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Custom Projects */}
      <section id="custom-projects" data-drift="galaxy" className="relative py-[var(--section-space)] border-t border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-4 kit-card p-[1.375rem] lg:p-8">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              CUSTOM PROJECTS
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light">
              Need Something Specific? We Build It.
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="max-w-[44rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              Not every business fits a package. We scope and price custom projects based on your specific needs, timeline, and goals.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Business Process Audit",
                desc: "A comprehensive review of your current operations with a prioritized improvement roadmap.",
              },
              {
                title: "Launch Support",
                desc: "End-to-end support for new product, service, or business launches.",
              },
              {
                title: "Team Buildout",
                desc: "Hiring coordination, onboarding systems, and team structure design.",
              },
              {
                title: "Rebrand & Repositioning",
                desc: "Strategic and operational support for business rebrands and market repositioning.",
              },
              {
                title: "Event & Conference Management",
                desc: "Full-service planning and execution for business events, conferences, and retreats.",
              },
              {
                title: "Special Initiatives",
                desc: "One-time projects scoped to your specific business challenge or opportunity.",
              },
            ].map((proj, idx) => (
              <BlurReveal key={proj.title} delay={0.08 * idx} className="kit-card flex flex-col justify-between p-6">
                <div>
                  <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">{proj.title}</h3>
                  <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">{proj.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <span className="font-mono text-[11px] text-muted-foreground uppercase">Individually Scoped</span>
                  <button
                    onClick={() => handleSelectPackage(`Custom Project: ${proj.title}`)}
                    className="btn-link text-[length:var(--text-small)]"
                  >
                    Request Project Quote →
                  </button>
                </div>
              </BlurReveal>
            ))}
          </div>

          <BlurReveal delay={0.3} className="kit-card flex flex-col sm:flex-row items-center justify-between p-6 gap-4">
            <div>
              <h4 className="font-heading font-light text-[length:var(--text-h3)]">Not Sure What You Need?</h4>
              <p className="text-[length:var(--text-small)] text-muted-foreground mt-1">Let's talk. We'll help you identify the right support and build a plan that fits.</p>
            </div>
            <button
              onClick={() => handleSelectPackage("Custom Projects Consultation")}
              className="btn-secondary shrink-0 text-[length:var(--text-small)]"
            >
              Discuss Your Project
            </button>
          </BlurReveal>
        </div>
      </section>

      {/* 6. FULL SCALE — Our Flagship Partnership */}
      <section id="full-scale" data-drift="hero" className="relative py-[calc(var(--section-space)*1.1)] border-t border-border/40">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent mb-3">
                FLAGSHIP PARTNERSHIP — FULL SCALE
              </BlurReveal>

              <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h1)] font-heading font-light leading-[var(--heading-leading)] text-foreground">
                You Lead the Business. We Power Everything Behind It.
              </BlurReveal>

              <BlurReveal as="div" delay={0.15} className="mt-6 space-y-4 text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
                <p>
                  Full Scale combines executive assistance, administration, operations, project management, marketing, advertising, social media, creative production, consulting, CRM, AI, automation and digital infrastructure into one integrated partnership.
                </p>
                <p className="text-foreground font-normal">
                  We become the machine behind your business, allowing you to focus on leadership, opportunity and growth.
                </p>
              </BlurReveal>

              <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap items-center gap-6">
                <div className="border-l-2 border-accent pl-4 py-1">
                  <span className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">Pricing Structure</span>
                  <span className="text-[length:var(--text-h3)] font-heading font-light text-accent">Custom Engagement</span>
                </div>
                <button
                  onClick={() => handleSelectPackage("FULL SCALE — Flagship Partnership")}
                  className="btn-primary text-[length:var(--text-small)]"
                >
                  Schedule a Private Consultation
                </button>
              </BlurReveal>
            </div>

            <div className="lg:col-span-5 relative">
              <BlurReveal delay={0.2} className="kit-card relative p-4">
                <div className="absolute top-4 left-4 z-10">
                  <span className="font-mono text-[11px] uppercase text-accent tracking-wider bg-background/90 px-2.5 py-1 border border-border">
                    UNIFIED BUSINESS ECOSYSTEM
                  </span>
                </div>
                <UnifiedDepartmentSculpture />
                <p className="text-center font-mono text-[11px] text-muted-foreground mt-2">
                  Interconnected gold particle sculpture representing multiple business departments operating as one unified ecosystem.
                </p>
              </BlurReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Disclaimer Callout */}
      <section className="relative py-8 border-y border-border/40">
        <div className="mx-auto w-[var(--container)] text-center">
          <p className="font-mono text-[length:var(--text-small)] text-muted-foreground max-w-[56rem] mx-auto leading-relaxed">
            All pricing is subject to agreed scope, complexity and resources. Third-party expenses, software subscriptions, advertising spend and travel are separate unless included in the engagement agreement.
          </p>
        </div>
      </section>

      {/* Consultation Form Section */}
      <section id="contact" data-drift="hero" className="relative py-[var(--section-space)]">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center">
          <ConsultationForm initialPlan={selectedPackage} showHighLevelEmbed={true} />
        </div>
      </section>

      {/* Pricing FAQ Section */}
      <section id="pricing-faq" data-drift="stars" className="relative py-[var(--section-space)] border-t border-border/40">
        <FaqPaperAccordion
          title="Plans & Pricing FAQ"
          items={[
            {
              title: "How do monthly support hours work?",
              description: "Monthly support packages provide dedicated execution hours billed on a simple monthly cadence. Your dedicated professional or team integrates into your workflows. Hours are allocated per calendar month.",
            },
            {
              title: "Can we customize or scale our package as we grow?",
              description: "Absolutely. All DCG engagements can scale fluidly up or down as your operational demand changes. You can adjust package tiers or request custom capacity with notice.",
            },
            {
              title: "Are software subscriptions and ad spend included?",
              description: "All third-party expenses, software subscriptions, advertising spend, and travel fees are separate unless explicitly scoped into your custom engagement agreement.",
            },
            {
              title: "What is the onboarding timeline for new engagements?",
              description: "Most support packages and systems projects can be onboarded within 3 to 7 business days following your initial consultation and scope alignment.",
            },
          ]}
        />
      </section>
    </>
  );
}

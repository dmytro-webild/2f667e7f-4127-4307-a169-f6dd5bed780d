import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import UnifiedDepartmentSculpture from "@/components/sections/pricing/UnifiedDepartmentSculpture";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import SEO from "@/components/SEO";
import { trackPricingInterest, trackCtaClick } from "@/utils/analytics";

export default function PricingPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"dedicated" | "social" | "systems" | "custom">("dedicated");

  const handleSelectPlan = (planName: string) => {
    trackPricingInterest(planName);
    trackCtaClick(`Select Plan: ${planName}`, "/contact");
    navigate(`/contact?plan=${encodeURIComponent(planName)}`);
  };

  return (
    <>
      <SEO
        title="Plans & Pricing | Dedicated Executive Support & Business Automation | The DCG Team"
        description="Transparent plans and custom engagement models for executive support, social media management, systems automation, and turnkey Full Scale partnerships."
        keywords="business support pricing, executive assistant plans, virtual assistant cost, social media management pricing, CRM automation plans, full scale partnership"
        canonicalPath="/pricing"
      />

      <ParticleDriftStage variant="drift" />

      {/* Hero Section */}
      <section id="pricing-hero" data-drift="hero" className="relative py-[calc(var(--section-space)*1.1)] border-b border-border/40">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-4">
            TRANSPARENT ENGAGEMENT MODELS
          </BlurReveal>

          <BlurReveal as="h1" delay={0.05} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light leading-[var(--heading-leading)] text-foreground">
            Structured Support for Growing Organizations.
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[42rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            Choose from dedicated monthly support tiers, custom project packages, or our turnkey Full Scale partnership. Every plan features U.S.-based execution.
          </BlurReveal>

          {/* Category Tabs */}
          <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap justify-center gap-2 p-1.5 kit-card max-w-fit">
            <button
              onClick={() => setActiveTab("dedicated")}
              className={`px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-all ${
                activeTab === "dedicated"
                  ? "bg-foreground text-background font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Dedicated Support Tiers
            </button>
            <button
              onClick={() => setActiveTab("social")}
              className={`px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-all ${
                activeTab === "social"
                  ? "bg-foreground text-background font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Social Media Packages
            </button>
            <button
              onClick={() => setActiveTab("systems")}
              className={`px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-all ${
                activeTab === "systems"
                  ? "bg-foreground text-background font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Systems & Automation
            </button>
            <button
              onClick={() => setActiveTab("custom")}
              className={`px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-all ${
                activeTab === "custom"
                  ? "bg-foreground text-background font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Custom Projects
            </button>
          </BlurReveal>
        </div>
      </section>

      {/* Flagship Full Scale Banner */}
      <section id="flagship-fullscale" className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto w-[var(--container)]">
          <div className="kit-card relative overflow-hidden p-6 sm:p-10 lg:p-12 border-accent/40 bg-accent/5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-accent border border-accent/30 px-3 py-1 bg-accent/10 inline-block">
                  FLAGSHIP PARTNERSHIP MODEL
                </span>
                <h2 className="text-[length:var(--text-h1)] font-heading font-light text-foreground">
                  FULL SCALE — Powering Everything Behind Your Business
                </h2>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
                  Full Scale combines executive assistance, administration, operations, project management, marketing, advertising, social media, creative production, consulting, CRM, AI, automation and digital infrastructure into one integrated partnership.
                </p>
                <div className="pt-2 flex flex-wrap gap-4 items-center">
                  <button
                    onClick={() => handleSelectPlan("FULL SCALE — Flagship Partnership")}
                    className="btn-primary text-[length:var(--text-small)] px-6 py-3"
                  >
                    Schedule Full Scale Consultation
                  </button>
                  <a href="/full-scale" className="btn-secondary text-[length:var(--text-small)] px-6 py-3">
                    Learn More About Full Scale →
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 relative flex justify-center">
                <div className="w-full max-w-xs aspect-square kit-card relative p-2 overflow-hidden flex items-center justify-center">
                  <UnifiedDepartmentSculpture />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Pricing Tables */}
      <section id="pricing-tables" data-drift="galaxy" className="relative py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)] space-y-16">
          {/* 1. Dedicated Support Tiers */}
          {(activeTab === "dedicated" || activeTab === "custom") && (
            <div id="dedicated-support" className="space-y-6">
              <div className="text-center max-w-[36rem] mx-auto space-y-2">
                <span className="font-mono text-accent text-[length:var(--text-small)]">[ CATEGORY 01 ]</span>
                <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">
                  Dedicated Support Packages
                </h2>
                <p className="text-[length:var(--text-body)] text-muted-foreground">
                  High-touch executive assistance and administrative solutions tailored to your operational volume.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    name: "Foundation",
                    hours: "15 Hours / Month",
                    price: "$675",
                    period: "/ month",
                    desc: "Ideal for business owners needing essential calendar, inbox, and administrative support.",
                    features: [
                      "Dedicated U.S.-based Executive Assistant",
                      "15 hours dedicated execution monthly",
                      "Calendar & inbox governance",
                      "Client outreach & follow-up",
                      "Weekly operational sync",
                    ],
                  },
                  {
                    name: "Growth",
                    hours: "30 Hours / Month",
                    price: "$1,300",
                    period: "/ month",
                    popular: true,
                    desc: "Perfect for scaling leaders requiring active workflow and task management.",
                    features: [
                      "Dedicated U.S.-based Executive Assistant",
                      "30 hours dedicated execution monthly",
                      "Comprehensive calendar & travel prep",
                      "Meeting agendas & minute taking",
                      "Vendor liaison & task tracking",
                      "Dedicated Slack / Teams comms channel",
                    ],
                  },
                  {
                    name: "Executive",
                    hours: "50 Hours / Month",
                    price: "$2,100",
                    period: "/ month",
                    desc: "Robust administrative partnership for high-volume CEOs and multi-department teams.",
                    features: [
                      "Dedicated Executive Assistance Team",
                      "50 hours dedicated execution monthly",
                      "Complex travel & board prep",
                      "Digital filing & CRM database maintenance",
                      "Priority same-day turnarounds",
                      "Direct phone & messaging access",
                    ],
                  },
                  {
                    name: "Enterprise",
                    hours: "Custom Capacity",
                    price: "Custom",
                    period: "tailored scope",
                    desc: "Comprehensive dedicated team capacity engineered for enterprise scale.",
                    features: [
                      "Multiple Dedicated Specialists",
                      "Tailored dedicated execution monthly",
                      "Full cross-functional alignment",
                      "Custom SOP playbook creation",
                      "Quarterly operational review",
                      "Dedicated Account Manager",
                    ],
                  },
                ].map((plan) => (
                  <BlurReveal key={plan.name} className={`kit-card flex flex-col p-6 sm:p-8 relative ${plan.popular ? 'border-accent shadow-lg bg-accent/5' : ''}`}>
                    {plan.popular && (
                      <span className="absolute -top-3 right-6 font-mono text-[10px] uppercase tracking-wider bg-accent text-background px-3 py-1 font-bold">
                        MOST POPULAR
                      </span>
                    )}
                    <span className="font-mono text-accent text-[length:var(--text-small)]">{plan.hours}</span>
                    <h3 className="mt-2 text-[length:var(--text-h2)] font-heading font-light text-foreground">{plan.name}</h3>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-[length:var(--text-h1)] font-heading font-light text-foreground">{plan.price}</span>
                      <span className="text-[length:var(--text-small)] text-muted-foreground">{plan.period}</span>
                    </div>
                    <p className="mt-3 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">{plan.desc}</p>
                    <ul className="mt-6 space-y-2.5 text-[length:var(--text-small)] text-muted-foreground flex-grow border-t border-border/60 pt-4">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span className="text-accent font-mono">✓</span> {feat}
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => handleSelectPlan(`Dedicated Support: ${plan.name} (${plan.price}${plan.period})`)}
                      className={`mt-8 w-full ${plan.popular ? 'btn-primary' : 'btn-secondary'} py-3 text-[length:var(--text-small)]`}
                    >
                      Select {plan.name} Plan
                    </button>
                  </BlurReveal>
                ))}
              </div>
            </div>
          )}

          {/* 2. Social Media Packages */}
          {(activeTab === "social" || activeTab === "custom") && (
            <div id="social-media" className="space-y-6 pt-8 border-t border-border/40">
              <div className="text-center max-w-[36rem] mx-auto space-y-2">
                <span className="font-mono text-accent text-[length:var(--text-small)]">[ CATEGORY 02 ]</span>
                <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">
                  Social Media & Content Packages
                </h2>
                <p className="text-[length:var(--text-body)] text-muted-foreground">
                  Turnkey social management, graphic creation, reels production, and community engagement.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    name: "Presence",
                    price: "$750",
                    period: "/ month",
                    desc: "Maintain a polished, consistent brand presence across core social networks.",
                    features: [
                      "8 custom graphic posts per month",
                      "Management of 2 social platforms",
                      "Copywriting & hashtag optimization",
                      "Monthly content schedule & calendar",
                      "Monthly performance analytics summary",
                    ],
                  },
                  {
                    name: "Growth",
                    price: "$1,250",
                    period: "/ month",
                    popular: true,
                    desc: "Active social management built to drive audience growth and brand authority.",
                    features: [
                      "16 custom graphic posts per month",
                      "4 short-form video reels edited monthly",
                      "Management of 3 social platforms",
                      "Proactive community comment monitoring",
                      "Stories & interactive polling graphics",
                      "Bi-weekly strategic strategy review",
                    ],
                  },
                  {
                    name: "Authority",
                    price: "$2,200",
                    period: "/ month",
                    desc: "High-volume content production and full video management for market leaders.",
                    features: [
                      "24 custom graphic posts per month",
                      "8 short-form video reels edited monthly",
                      "Management of 4 social platforms",
                      "Full community management & DM response",
                      "Custom thumbnail & banner design",
                      "Dedicated Content Strategist",
                    ],
                  },
                ].map((plan) => (
                  <BlurReveal key={plan.name} className={`kit-card flex flex-col p-6 sm:p-8 relative ${plan.popular ? 'border-accent shadow-lg bg-accent/5' : ''}`}>
                    {plan.popular && (
                      <span className="absolute -top-3 right-6 font-mono text-[10px] uppercase tracking-wider bg-accent text-background px-3 py-1 font-bold">
                        RECOMMENDED
                      </span>
                    )}
                    <h3 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">{plan.name}</h3>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-[length:var(--text-h1)] font-heading font-light text-foreground">{plan.price}</span>
                      <span className="text-[length:var(--text-small)] text-muted-foreground">{plan.period}</span>
                    </div>
                    <p className="mt-3 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">{plan.desc}</p>
                    <ul className="mt-6 space-y-2.5 text-[length:var(--text-small)] text-muted-foreground flex-grow border-t border-border/60 pt-4">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span className="text-accent font-mono">✓</span> {feat}
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => handleSelectPlan(`Social Media: ${plan.name} (${plan.price}${plan.period})`)}
                      className={`mt-8 w-full ${plan.popular ? 'btn-primary' : 'btn-secondary'} py-3 text-[length:var(--text-small)]`}
                    >
                      Select {plan.name} Package
                    </button>
                  </BlurReveal>
                ))}
              </div>
            </div>
          )}

          {/* 3. Systems & Automation */}
          {(activeTab === "systems" || activeTab === "custom") && (
            <div id="systems-automation" className="space-y-6 pt-8 border-t border-border/40">
              <div className="text-center max-w-[36rem] mx-auto space-y-2">
                <span className="font-mono text-accent text-[length:var(--text-small)]">[ CATEGORY 03 ]</span>
                <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">
                  Systems, CRM & Automation
                </h2>
                <p className="text-[length:var(--text-body)] text-muted-foreground">
                  Turnkey CRM implementation, custom web development, AI phone solutions, and automated workflows.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    name: "CRM Buildout & Setup",
                    price: "Custom",
                    period: "one-time project",
                    desc: "Complete setup and configuration of HighLevel, HubSpot, or Salesforce CRM systems.",
                    features: [
                      "Pipeline architecture & stage configuration",
                      "Automated lead assignment rules",
                      "Intake forms & calendar integration",
                      "Email & SMS auto-responder triggers",
                      "Team training & video documentation",
                    ],
                  },
                  {
                    name: "AI Phone & Voice Agents",
                    price: "Custom",
                    period: "implementation + host",
                    desc: "24/7 intelligent voice receptionists trained on your business knowledge base.",
                    features: [
                      "Interactive conversational voice flow build",
                      "Automated appointment booking in CRM",
                      "Inbound lead qualification screening",
                      "Call transcripts & sentiment logging",
                      "Continuous voice model optimization",
                    ],
                  },
                  {
                    name: "Custom Web Infrastructure",
                    price: "Custom",
                    period: "project scope",
                    desc: "Modern React & Vite web applications, client portals, and performance landing pages.",
                    features: [
                      "High-converting modern UI/UX design",
                      "3D interactive elements & motion",
                      "Mobile responsive & SEO optimized",
                      "GA4 analytics & lead tracking integration",
                      "Ongoing maintenance & support options",
                    ],
                  },
                ].map((plan) => (
                  <BlurReveal key={plan.name} className="kit-card flex flex-col p-6 sm:p-8">
                    <h3 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">{plan.name}</h3>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-[length:var(--text-h1)] font-heading font-light text-foreground">{plan.price}</span>
                      <span className="text-[length:var(--text-small)] text-muted-foreground">{plan.period}</span>
                    </div>
                    <p className="mt-3 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">{plan.desc}</p>
                    <ul className="mt-6 space-y-2.5 text-[length:var(--text-small)] text-muted-foreground flex-grow border-t border-border/60 pt-4">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span className="text-accent font-mono">✓</span> {feat}
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => handleSelectPlan(`Systems & Automation: ${plan.name}`)}
                      className="mt-8 w-full btn-secondary py-3 text-[length:var(--text-small)]"
                    >
                      Request Systems Scoping
                    </button>
                  </BlurReveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Pricing FAQ */}
      <section id="pricing-faq" data-drift="stars" className="relative py-[var(--section-space)] border-t border-border/40">
        <FaqPaperAccordion
          title="Pricing & Billing FAQ"
          items={[
            {
              title: "Are support hours rolled over to subsequent months?",
              description: "Dedicated monthly support hours are allocated per billing cycle to ensure dedicated team capacity reservation.",
            },
            {
              title: "What is the commitment period for support packages?",
              description: "Our dedicated support packages operate on a flexible month-to-month agreement with 30-day written notice for adjustments.",
            },
            {
              title: "How quickly can we start after selecting a plan?",
              description: "Most support packages and systems projects can be onboarded within 3 to 7 business days following your initial consultation and scope alignment.",
            },
          ]}
        />
      </section>
    </>
  );
}

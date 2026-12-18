import { useState } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";

type Capability = {
  id: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  imageSrc?: string;
};

const CAPABILITIES: Capability[] = [
  {
    id: "consulting",
    number: "01",
    title: "Strategic Business Consulting",
    tagline: "Turn Business Challenges Into Actionable Solutions",
    summary: "Market intelligence, competitive analysis, strategic planning, operational assessments, administrative audits, and executive growth advisory.",
    deliverables: [
      "Business & Operational Assessments",
      "Administrative & Workflow Audits",
      "Competitive Intelligence & Market Analysis",
      "Scaling & Infrastructure Planning",
      "Executive Research & Vendor Selection",
      "Implementation & Execution Roadmaps"
    ]
  },
  {
    id: "operations",
    number: "02",
    title: "Operations & Systems",
    tagline: "Build a Business That Runs Better",
    summary: "Workflow optimization, process design, SOP development, systems integration, CRM organization, and business automation.",
    deliverables: [
      "Workflow & Process Optimization",
      "Standard Operating Procedure (SOP) Creation",
      "CRM Architecture & Organization",
      "Client Onboarding & Offboarding Frameworks",
      "Internal Communications Architecture",
      "Automated Business Dashboards"
    ]
  },
  {
    id: "executive-support",
    number: "03",
    title: "Executive & Administrative Support",
    tagline: "Stay Focused on What Matters Most",
    summary: "High-level dedicated U.S.-based executive assistance: inbox & calendar management, scheduling, travel coordination, meeting agendas & executive correspondence.",
    deliverables: [
      "Executive Calendar & Scheduling Management",
      "Inbox Priority & Email Management",
      "Travel Itinerary & Event Coordination",
      "Meeting Preparation & Agenda Documentation",
      "Executive Correspondence & Briefings",
      "Task & Action-Item Tracking"
    ]
  },
  {
    id: "project-management",
    number: "04",
    title: "Project & Team Management",
    tagline: "Move Priorities From Plan to Completion",
    summary: "End-to-end project planning, cross-functional team coordination, vendor management, milestone tracking, and accountability oversight.",
    deliverables: [
      "Project Roadmap & Milestone Design",
      "Cross-Functional Team Alignment",
      "Vendor & External Partner Management",
      "Status Dashboards & Executive Reporting",
      "Initiative & Product Launch Oversight",
      "Execution Accountability & Follow-up"
    ]
  },
  {
    id: "marketing",
    number: "05",
    title: "Marketing & Digital Solutions",
    tagline: "Strengthen Your Presence. Simplify Your Growth.",
    summary: "Social media strategy, premium content creation, digital presence optimization, email/SMS campaigns, and lead generation pipelines.",
    deliverables: [
      "Multi-Channel Social Media Management",
      "Brand Content Strategy & Creation",
      "Digital Presence & Website Development",
      "Lead Generation & Acquisition Pipelines",
      "Customer Communication Workflows",
      "Email & SMS Campaign Optimization"
    ]
  },
  {
    id: "technology",
    number: "06",
    title: "Technology & Automation Solutions",
    tagline: "Intelligent Infrastructure for Modern Scale",
    summary: "CRM implementation, custom business automation, AI workflow solutions, tech infrastructure, app development, and scheduling automation.",
    deliverables: [
      "Custom CRM Setup & Migration",
      "AI-Powered Phone & Lead-Response Solutions",
      "Workflow & Task Automation Pipelines",
      "Business App & Tool Integration",
      "Automated Scheduling Systems",
      "Digital File Architecture & Cloud Security"
    ]
  }
];

export default function CapabilitiesSection() {
  const [activeTab, setActiveTab] = useState<string>("consulting");

  const activeCapability = CAPABILITIES.find((c) => c.id === activeTab) ?? CAPABILITIES[0];

  return (
    <section id="capabilities" data-drift="hero" aria-label="Our Capabilities" className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-10 lg:gap-12">
        {/* Section Header */}
        <div className="kit-card border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 backdrop-blur-[14px] lg:p-8">
          <div className="flex flex-col gap-3">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary">
              OUR CAPABILITIES
            </BlurReveal>
            <BlurReveal as="h2" words="Six Core Executive Solutions" delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light text-foreground" />
            <BlurReveal as="p" delay={0.12} className="max-w-[38rem] text-balance text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
              The Dean Consulting Group integrates strategic direction, operational workflows, dedicated support, and advanced technology to drive predictable enterprise growth.
            </BlurReveal>
          </div>
        </div>

        {/* Desktop Interactive Tab Selector */}
        <div className="hidden lg:grid lg:grid-cols-6 border border-border bg-card">
          {CAPABILITIES.map((cap) => (
            <button
              key={cap.id}
              onClick={() => setActiveTab(cap.id)}
              className={`flex flex-col p-4 text-left border-r border-border last:border-r-0 transition-all duration-300 cursor-pointer ${
                activeTab === cap.id
                  ? "bg-card border-b-2 border-b-primary text-primary"
                  : "bg-transparent text-muted-foreground hover:bg-card/50 hover:text-foreground"
              }`}
            >
              <span className="font-mono text-xs opacity-70 mb-2">{`[ ${cap.number} ]`}</span>
              <span className="font-sans text-xs uppercase tracking-wider font-semibold line-clamp-2">{cap.title}</span>
            </button>
          ))}
        </div>

        {/* Selected Capability Featured Showcase */}
        <div className="border border-border bg-[color-mix(in_srgb,var(--card)_85%,transparent)] p-6 backdrop-blur-[14px] lg:p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex flex-col gap-4 lg:max-w-[28rem]">
              <span className="font-mono text-xs text-primary tracking-widest uppercase">{`[ ${activeCapability.number} ] · ${activeCapability.tagline}`}</span>
              <h3 className="text-[length:var(--text-h2)] font-light text-foreground">{activeCapability.title}</h3>
              <p className="text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">{activeCapability.summary}</p>
              <div className="pt-4">
                <a href="#contact" className="btn-primary inline-flex">
                  <span>Schedule Consultation</span>
                </a>
              </div>
            </div>

            <div className="flex-1 lg:max-w-[32rem]">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-4">WHAT YOU GET</h4>
              <ul className="grid grid-cols-1 gap-3">
                {activeCapability.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 border-b border-border pb-3 text-[length:var(--text-body)] text-foreground">
                    <span className="size-1.5 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Full 6-Card Grid View */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <DepthTiltCard key={cap.id} maxTilt={5} className="h-full">
              <div className="kit-card flex h-full flex-col justify-between border border-border bg-[color-mix(in_srgb,var(--card)_80%,transparent)] p-6 transition-all duration-300 hover:border-primary hover:bg-card">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between font-mono text-xs text-primary">
                    <span>{`[ ${cap.number} ]`}</span>
                    <span className="uppercase tracking-widest opacity-60">EXECUTIVE CAPABILITY</span>
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-light text-foreground">{cap.title}</h3>
                  <p className="text-[length:var(--text-small)] leading-relaxed text-muted-foreground">{cap.summary}</p>
                </div>

                <div className="mt-8 border-t border-border pt-4 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setActiveTab(cap.id);
                      const el = document.getElementById("capabilities");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="btn-link text-xs uppercase tracking-wider text-primary cursor-pointer"
                  >
                    Explore Deliverables &rarr;
                  </button>
                  <a href="#contact" className="text-xs font-mono text-muted-foreground hover:text-foreground">
                    Request Briefing
                  </a>
                </div>
              </div>
            </DepthTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

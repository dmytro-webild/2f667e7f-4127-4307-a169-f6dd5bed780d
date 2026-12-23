import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import SEO from "@/components/SEO";

export default function SocialMediaContentPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Social Media & Content Strategy",
    "serviceType": "Social Media Management & Creative Production",
    "provider": {
      "@type": "Organization",
      "name": "The Dean Consulting Group",
      "url": "https://thedcgteam.com"
    },
    "description": "Turnkey social strategy, custom photography, short-form reels production, graphic design, content publishing, and community engagement.",
    "areaServed": "United States"
  };

  return (
    <>
      <SEO
        title="Social Media Management & Content Strategy | The DCG Team"
        description="Turnkey social media management, content creation, Instagram reels, video production, graphic design, and brand management for business growth."
        keywords="social media management, social media content strategy, reels production, photography services, brand design, community management, social media scheduling"
        canonicalPath="/services/social-media-content"
        schemaData={serviceSchema}
      />

      <ParticleDriftStage variant="drift" />

      {/* Hero */}
      <section className="relative py-[calc(var(--section-space)*1.1)] border-b border-border/40">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent mb-4">
            DEDICATED SERVICE OFFERING
          </BlurReveal>

          <BlurReveal as="h1" delay={0.05} className="max-w-[24ch] text-balance text-[length:var(--text-h1)] font-light leading-[var(--heading-leading)] text-foreground">
            Social Media & Content Management
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[44rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            Turnkey social strategy, professional creative production, reels editing, consistent posting, and active audience engagement to elevate your online presence.
          </BlurReveal>

          <BlurReveal as="div" delay={0.25} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/contact?plan=Social Media: Growth ($1,250+/month)" className="btn-primary text-[length:var(--text-small)] px-6 py-3">
              Request Social Consultation
            </a>
            <a href="/pricing#social-media" className="btn-secondary text-[length:var(--text-small)] px-6 py-3">
              View Social Packages
            </a>
          </BlurReveal>
        </div>
      </section>

      {/* Solutions */}
      <section className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="flex flex-col gap-3 kit-card p-[1.375rem] lg:p-8 text-center max-w-[38rem] mx-auto">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              CREATIVE CAPABILITIES
            </BlurReveal>
            <BlurReveal as="h2" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-light">
              Consistent. Strategic. On-Brand.
            </BlurReveal>
            <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body)] text-muted-foreground">
              We handle end-to-end content production and management so leadership can focus entirely on operations.
            </BlurReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Content Strategy & Editorial Calendar",
                desc: "Custom content pillars, monthly planning, hashtag strategy, and audience targeting across platforms.",
              },
              {
                title: "Reels & Short-Form Video",
                desc: "Editing high-engaging video clips, adding captions, sound design, and trend alignment for Instagram and TikTok.",
              },
              {
                title: "Graphic Design & Photography",
                desc: "Branded carousel graphics, story assets, promotional banners, and visual asset retouching.",
              },
              {
                title: "Turnkey Publishing & Scheduling",
                desc: "Multi-platform scheduling (LinkedIn, Instagram, Facebook, X) optimized for peak audience activity times.",
              },
              {
                title: "Proactive Community Management",
                desc: "Monitoring comments, answering direct messages, engaging with industry partners, and community building.",
              },
              {
                title: "On-Site Event Content Capture",
                desc: "Optional add-on for on-site travel, conferences, and event content capture by dedicated media team.",
              },
            ].map((item, idx) => (
              <BlurReveal key={item.title} delay={0.08 * idx} className="kit-card flex flex-col p-6">
                <span className="font-mono text-accent text-[length:var(--text-small)]">{`[ 0${idx + 1} ]`}</span>
                <h3 className="mt-3 text-[length:var(--text-h3)] font-heading font-light text-foreground">{item.title}</h3>
                <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">{item.desc}</p>
              </BlurReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-[var(--section-space)]">
        <FaqPaperAccordion
          title="Social Media FAQ"
          items={[
            {
              title: "Which social media platforms do you manage?",
              description: "We manage Instagram, LinkedIn, Facebook, X (Twitter), YouTube Shorts, and TikTok.",
            },
            {
              title: "Do you offer on-site photography and video capture?",
              description: "Yes! We offer a Travel & Day-Of Content capture add-on for conferences, team events, and corporate milestones.",
            },
          ]}
        />
      </section>
    </>
  );
}

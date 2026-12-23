import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import SEO from "@/components/SEO";

export default function PrivacyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy & Data Rights | The Dean Consulting Group"
        description="Read The Dean Consulting Group's Privacy Notice explaining our data protection standards, Google Analytics 4 (G-YD3KZH10M6) measurement disclosures, consent choices, and SMS privacy."
        keywords="privacy policy, data rights, GA4 tracking consent, privacy choices, SMS consent privacy"
        canonicalPath="/privacy"
      />

      <ParticleDriftStage variant="drift" />

      <section id="privacy-hero" data-drift="hero" className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-4">
            LEGAL NOTICE
          </BlurReveal>

          <BlurReveal as="h1" delay={0.05} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light leading-[var(--heading-leading)] text-foreground">
            The Dean Consulting Group Privacy Notice
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[42rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            Effective Date: November 20, 2026 | The Dean Consulting Group ("we," or "us")
          </BlurReveal>
        </div>
      </section>

      <section id="privacy-content" className="relative py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)] max-w-[54rem]">
          <BlurReveal delay={0.1} className="kit-card p-6 sm:p-10 lg:p-12 space-y-8 text-[length:var(--text-body)] text-muted-foreground leading-[1.6]">
            <div>
              <p className="text-foreground">
                At The Dean Consulting Group ("we," or "us"), we value the privacy of individuals who use our websites and related services (collectively, our "Services"). This Privacy Notice explains how we collect, use, and share the personal information of users of our Services ("users," "you," or "your"). By using our Services, you agree to the collection, use, disclosure, and processing of your information as described by this Privacy Notice.
              </p>
              <p className="mt-4">
                Personal information is information that identifies or could be used to identify a specific person. Personal information does not include deidentified information (anonymized or pseudonymized) or aggregated information derived from personal information.
              </p>
            </div>

            {/* GA4 Measurement & Consent Disclosure Box */}
            <div className="border-t border-border/60 pt-8 space-y-4 bg-accent/5 p-6 border border-accent/30">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-accent">Analytics & Google Consent Mode Disclosures</h2>
              <p className="text-foreground">
                We use Google Analytics 4 (GA4 ID: G-YD3KZH10M6) to measure website traffic, user interaction performance, and conversion activity. We respect user privacy choices by enforcing Google Consent Mode v2:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Non-essential analytics storage is disabled by default until explicit consent is granted.</li>
                <li>Advertising personalization features, ad storage, and ad user data remain strictly disabled (<code className="font-mono text-accent">ad_storage: denied</code>, <code className="font-mono text-accent">ad_personalization: denied</code>).</li>
                <li>Form submissions and consultation inquiries are anonymized, and personally identifiable information (PII such as names, emails, and phone numbers) is never transmitted to Google Analytics.</li>
                <li>You can inspect or adjust your cookie consent settings at any time by clicking the <button type="button" onClick={() => window.openDcgPrivacyChoices?.()} className="text-accent underline font-mono text-[11px] uppercase">Privacy Choices</button> link in the website footer.</li>
              </ul>
            </div>

            <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">Information You Provide to Us</h2>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Registration & Consultation Information</h3>
                <p className="mt-2">
                  When you request a private consultation or register for our services, we collect contact information such as your full name, business email address, phone number, company name, and details regarding your operational requirements.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Communications</h3>
                <p className="mt-2">
                  If you contact us directly, we may collect additional information from you so that we can verify your identity, respond to inquiry details, and provide high-touch operational support.
                </p>
              </div>
            </div>

            <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">Information We Collect Automatically When You Use Our Services</h2>
              <p>
                We collect diagnostic metrics and usage information (such as browser type, operating system, pages viewed, and CTA interactions) via privacy-compliant analytics signals to continuously optimize site responsiveness and user experience.
              </p>
            </div>

            <div className="border-t border-border/60 pt-8 space-y-6 bg-accent/5 p-6 border border-accent/30">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-accent">SMS Messaging and Consent Privacy</h2>
              <p className="text-foreground font-medium">
                SMS opt-in consent information and phone numbers collected for SMS messaging will not be sold, rented, or shared with third parties or affiliates for their own marketing or promotional purposes. SMS consent information will not be shared with third parties for their independent marketing.
              </p>
              <p className="mt-2 text-foreground">
                Marketing SMS consent is optional and separate from non-marketing SMS consent. Consent is not required to purchase services. Message and data rates may apply. Reply STOP to opt out of text communications at any time.
              </p>
            </div>
          </BlurReveal>
        </div>
      </section>
    </>
  );
}

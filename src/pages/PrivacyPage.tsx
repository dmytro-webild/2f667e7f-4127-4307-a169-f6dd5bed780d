import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";

export default function PrivacyPage() {
  return (
    <>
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
              <p className="mt-4">
                We may collect a variety of personal information and other information about you or your devices from various sources, as described below.
              </p>
            </div>

            <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">Information You Provide to Us</h2>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Registration Information</h3>
                <p className="mt-2">
                  If you sign up for an account, register to use our Services, or sign up for emails or other updates, we may ask you for basic contact information, such as your name, email address, phone number, and/or mailing address. We may also collect certain demographic information when you register for our Services, including your age, gender, personal interests, income, and/or marital status.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Communications</h3>
                <p className="mt-2">
                  If you contact us directly, we may collect additional information from you. For example, when you reach out to our customer support team, we may ask for your name, email address, mailing address, phone number, or other contact information so that we can verify your identity and communicate with you. We may also store the contents of any message or attachments that you send to us, as well as any information you submit through any of our forms or questionnaires.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Events</h3>
                <p className="mt-2">
                  If you register for an event that we host, whether in-person or online, we may collect relevant information such as your name, address, title, company, phone number, or email address, as well as specific information relevant to the event for which you are registering.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">User Content</h3>
                <p className="mt-2">
                  We may allow you and other Users of our Services to share their own content with others. This may include posts, comments, reviews, or other User-generated content. Unless otherwise noted when creating such content, this information may be shared publicly through our Services.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Payment Information</h3>
                <p className="mt-2">
                  If you make a purchase through our Services, we (or a third-party payment processor acting on our behalf) may collect your payment-related information, such as credit card or other financial information.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Job Applications</h3>
                <p className="mt-2">
                  If you apply for a job with us, we may collect relevant information such as your name, phone number, email address, position, job history, education history, references, a cover letter, and other similar information.
                </p>
              </div>
            </div>

            <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">Information We Collect Automatically When You Use Our Services</h2>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Device Information</h3>
                <p className="mt-2">
                  We may collect information about the devices and software you use to access our Services, such as your IP address, web browser type, operating system version, device identifiers, and other similar information.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Usage Information</h3>
                <p className="mt-2">
                  To help us understand how you use our Services and to help us improve them, we may collect data about your interactions with our Services. This includes, but is not limited to, information such as crash reports, session lengths and times, the specific pages and other content you view, and any searches you conduct on our site.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Cookies and Similar Technologies</h3>
                <p className="mt-2">
                  We and our third-party partners may collect information using cookies, pixel tags, or similar technologies. Cookies are small text files containing a string of alphanumeric characters. We may use both session cookies and persistent cookies. A session cookie disappears after you close your browser. A persistent cookie remains after you close your browser and may be used by your browser on subsequent visits to our Services.
                </p>
              </div>
            </div>

            <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">Information We Receive from Other Sources</h2>
              <p>
                We may receive information about you from other sources, including third parties that help us update, expand, and analyze our records, identify new customers, or detect or prevent fraud. What information we receive from third parties is governed by the privacy settings, policies, and/or procedures of the relevant organizations, and we encourage you to review them.
              </p>
            </div>

            <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">How We Use the Information We Collect</h2>
              <p>We may use the information we collect:</p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>To provide, maintain, improve, and enhance our Services;</li>
                <li>To understand and analyze how you use our Services and develop new products, services, features, and functionality;</li>
                <li>To facilitate purchases of products or services that you order;</li>
                <li>To host events;</li>
                <li>To allow you to share content with other Users of our Services;</li>
                <li>To evaluate and process applications for jobs with us;</li>
                <li>To communicate with you, provide you with updates and other information relating to our Services, provide information that you request, respond to comments and questions, and otherwise provide User support;</li>
                <li>For marketing and advertising purposes, including developing and providing promotional and advertising materials that may be relevant, valuable or otherwise of interest to you;</li>
                <li>To detect and prevent fraud, and respond to trust and safety issues that may arise;</li>
                <li>In connection with generative AI applications;</li>
                <li>For compliance purposes, including enforcing our Terms of Use or other legal rights, or as may be required by applicable laws and regulations or requested by any judicial process or governmental agency; and</li>
                <li>For other purposes for which we provide specific notice at the time the information is collected.</li>
              </ul>
            </div>

            <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">How We Share the Information We Collect</h2>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Service Providers</h3>
                <p className="mt-2">
                  We may share any information we collect with service providers retained in connection with the provision of our Services. These companies are permitted to use this information to help us provide our Services, to improve the services they provide us, and for other purposes disclosed in this Privacy Notice. The general sharing authority in this section does not extend to SMS opt-in consent information or phone numbers collected for SMS messaging. Service providers who assist with SMS message delivery are permitted to process such information solely to deliver messages on our behalf, subject to appropriate confidentiality and data protection obligations, and are not permitted to use it for their own marketing or promotional purposes.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Our Affiliates and Representatives</h3>
                <p className="mt-2">
                  We may share your information with our affiliates, subsidiaries, and representatives as needed to provide our Services. The general sharing authority in this section does not extend to SMS opt-in consent information or phone numbers collected for SMS messaging. Such information is not shared with affiliates, subsidiaries, or representatives for their own independent marketing or promotional purposes.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Other Users</h3>
                <p className="mt-2">
                  Content you post on our websites, including comments, may be displayed to other Users as appropriate.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Our Advertising and Analytics Partners</h3>
                <p className="mt-2">
                  We work with our Service Providers and other analytics and/or advertising partners to collect and process certain analytics data regarding your use of our Services and to conduct advertising via cookies, as detailed below. Our Service Providers and other analytics and/or advertising partners may also collect information about your use of other websites, apps, and online resources. The general sharing authority in this section does not extend to SMS opt-in consent information or phone numbers collected for SMS messaging. Such information is not shared with advertising or analytics partners for their own marketing or promotional use. Parties that may process your information for advertising and analytics purposes include our Service Providers and may also include Google, Meta, LinkedIn, and Microsoft.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">As Required by Law and Similar Disclosures</h3>
                <p className="mt-2">
                  We may access, preserve, and disclose your information if we believe doing so is required or appropriate to: (a) comply with law enforcement requests and legal process, such as a court order or subpoena; (b) respond to your requests; or (c) protect your, our, or others' rights, property, or safety.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Events</h3>
                <p className="mt-2">
                  We may share your information with event partners or co-sponsors to facilitate the events for which you register. The general sharing authority in this section does not extend to SMS opt-in consent information or phone numbers collected for SMS messaging. Such information is not shared with event partners or co-sponsors for their own independent marketing or promotional purposes.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Merger, Sale, or Other Asset Transfers</h3>
                <p className="mt-2">
                  We may transfer your information to service providers, advisors, potential transactional partners, or other third parties in connection with the consideration, negotiation, or completion of a corporate transaction in which we are acquired by or merged with another company or in which we sell, liquidate, or transfer all or a portion of our assets. The use of your information following any of these events will be governed by the same general provisions of this Privacy Notice. The general transfer authority in this section does not authorize the use of SMS opt-in consent information or phone numbers for third-party marketing purposes.
                </p>
              </div>

              <div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">Consent</h3>
                <p className="mt-2">
                  We may also disclose your information with your permission. For SMS messaging, we collect consent separately through optional, unchecked consent checkboxes on our website contact form. Consent to receive marketing messages is separate from consent to receive non-marketing messages such as appointment reminders and service updates. Consent to receive SMS messages is not required as a condition of purchasing or receiving our services.
                </p>
              </div>
            </div>

            <div className="border-t border-border/60 pt-8 space-y-6 bg-accent/5 p-6 border border-accent/30">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-accent">SMS Messaging and Consent Privacy</h2>
              <p className="text-foreground font-medium">
                SMS opt-in consent information and phone numbers collected for SMS messaging will not be sold, rented, or shared with third parties or affiliates for their own marketing or promotional purposes. SMS consent information will not be shared with third parties for their independent marketing. We may use service providers acting on our behalf to deliver text messages, subject to appropriate confidentiality and data protection requirements.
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

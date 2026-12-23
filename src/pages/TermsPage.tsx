import BlurReveal from "@/components/kit/BlurReveal";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import SEO from "@/components/SEO";

export default function TermsPage() {
  return (
    <>
      <SEO
        title="Terms of Use | The Dean Consulting Group"
        description="Read The Dean Consulting Group's Terms of Use governing site usage, services, user content standards, and legal rights."
        keywords="terms of use, terms and conditions, legal terms, the dean consulting group"
        canonicalPath="/terms"
      />

      <ParticleDriftStage variant="drift" />

      <section id="terms-hero" data-drift="hero" className="relative py-[var(--section-space)] border-b border-border/40">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-4">
            LEGAL TERMS
          </BlurReveal>

          <BlurReveal as="h1" delay={0.05} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light leading-[var(--heading-leading)] text-foreground">
            The Dean Consulting Group Terms of Use
          </BlurReveal>

          <BlurReveal as="p" delay={0.15} className="mt-6 max-w-[42rem] text-balance text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            Last updated: November 20, 2026 | Governing jurisdiction: State of Arizona
          </BlurReveal>
        </div>
      </section>

      <section id="terms-content" className="relative py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)] max-w-[54rem]">
          <BlurReveal delay={0.1} className="kit-card p-6 sm:p-10 lg:p-12 space-y-8 text-[length:var(--text-body)] text-muted-foreground leading-[1.6]">
            <div>
              <p className="text-foreground">
                The Dean Consulting Group ("we," "us," or "our") owns and operates thedcgteam.com and other sites linking to these Terms of Use (individually, the "Site", and collectively, the "Sites"). Through the Sites, The Dean Consulting Group provides various offerings, information, and resources related to the products and services available on our Sites (each a "Service" and collectively, the "Services"). References to the Sites include the Services.
              </p>
              <p className="mt-4">
                The Dean Consulting Group may change, suspend, modify, or discontinue all or any part of the Sites in its sole discretion with or without notice. The Dean Consulting Group is not liable if all or any part of a Site is, for any reason, unavailable at any time or for any period. The Dean Consulting Group reserves the right to block or deny access to any of the Sites to anyone at any time for any reason. The Dean Consulting Group is not obligated to correct or update any information or content on the Sites.
              </p>
            </div>

            <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">General Terms</h2>
              <p>
                These terms of use (together with any additional terms, as described below) ("Terms of Use") are an agreement between The Dean Consulting Group and the individuals that use the Sites ("users," "you," or "your"). The Terms of Use govern your access to and use of the Sites. Subject to your full and ongoing compliance with these Terms of Use, The Dean Consulting Group hereby grants you a limited and revocable right to access and use the Sites, solely for their intended purposes. If you use or access the Sites on behalf of a business or other entity, you must have authority to bind that business/entity. In such case, the term "you" includes the business/entity and any of its agents that use or access the Sites. By using or accessing the Sites, you represent and warrant that you are of legal age to accept these Terms of Use and form a binding contract with The Dean Consulting Group.
              </p>
              <p className="font-medium text-foreground bg-foreground/5 p-4 border-l-2 border-accent">
                IF YOU ARE UNDER THE AGE OF 18 (A MINOR), YOUR PARENT OR LEGAL GUARDIAN MUST READ AND CONSENT TO THE TERMS OF USE BEFORE YOU USE THE SITES. BY PERMITTING A MINOR TO USE THE SITES, THE MINOR'S PARENT OR GUARDIAN BECOMES SUBJECT TO THE TERMS OF USE AND AGREES TO BE RESPONSIBLE FOR THE MINOR'S ACTIVITIES ON THE SITES.
              </p> <p>
                We may now or in the future offer multiple platforms (the "The Dean Consulting Group Platforms") through our Sites for use in accessing our Services. To use the Platforms, you must adhere to any additional terms and conditions specific to each Platform, as identified below and/or presented to you at the time you use the Platforms. Certain offerings on the Sites may be free of charge or offered for a fee, and we reserve the right to change what Services are offered free of charge or for a fee, and the fees charged for any given Service.
              </p> <p className="font-medium text-foreground">
                PLEASE READ THE TERMS OF USE CAREFULLY. BY ACCESSING ANY PAGES ON THE SITES; CREATING AN ACCOUNT; USING ANY SERVICES MADE AVAILABLE THROUGH THE SITES; POSTING, SUBMITTING, TRANSMITTING, OR UPLOADING ANY INFORMATION OR CONTENT THROUGH THE SITES; OR USING ANY PLATFORM, YOU EXPRESSLY AGREE THAT YOU HAVE READ, UNDERSTAND, AND AGREE TO THE TERMS OF USE AND ANY APPLICABLE POLICIES AND DISCLAIMERS REFERENCED HEREIN OR ON THE SITES. DO NOT USE THE SITES IF YOU DO NOT AGREE TO THE TERMS OF USE AND ALL APPLICABLE POLICIES AND DISCLAIMERS.
              </p>
            </div> <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">Changes to the Terms of Use</h2>
              <p>
                As stated above, The Dean Consulting Group reserves the right to update or modify the Terms of Use at any time, with or without prior notice. Any such changes will become effective upon the earlier of (i) the first time you use the Sites or Services with actual notice of the change(s), or (ii) 30 days after the change(s) are publicly posted on the Sites. Disputes arising under these Terms will be resolved in accordance with the version of the Terms of Use in place at the time the dispute arose. We use reasonable efforts to ensure that the Terms of Use identify the last date of update.
              </p>
              <p>
                In the case of material changes to the Terms, The Dean Consulting Group will make reasonable efforts to notify you of the change, such as by sending an email to any address we have on file, displaying a pop-up window on the Sites, or other similar mechanism. We encourage you to review the Terms of Use frequently to stay informed of any changes.
              </p>
            </div> <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">Account Access and Security</h2>
              <p>
                You may be required to register and create an account to access some content and functionality on the Sites and/or Platforms. You may be required to provide personal information, such as an email and password, to create an account, as described in our Privacy Notice.
              </p>
              <p>
                You are responsible for maintaining the confidentiality of your account, password, and other information. By creating an account, you agree that such account is intended for your use only, and you agree not to allow any other person to access it. You agree to notify The Dean Consulting Group immediately if you become aware of any unauthorized access to or use of your account. You may be required to log out from your account at the end of each session. You should use caution when accessing your account from a public or shared computer so that others are not able to view or access your information. The Dean Consulting Group may disable an account at any time in its sole discretion. Circumventing account access controls may be a violation of law.
              </p>
              <p>
                Any information you provide to The Dean Consulting Group must be correct, current, and complete. Our use of your information is governed by our Privacy Notice. By providing us with personal information, you consent to our use of such information as described in our Privacy Notice.
              </p>
            </div> <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">User Content</h2>
              <p>
                The Sites may now or in the future contain Services that use information you have provided to The Dean Consulting Group and that allow you and others to post, submit, publish, display, or otherwise transmit ("post") various information and materials ("User Content"), which may include answers in response to questions, comments, documents, and other similar content. Other than personally identifiable information that you provide to us and except as expressly provided in these Terms of Use or the policies applicable to any The Dean Consulting Group Platform, User Content is and will be considered non-confidential and non-proprietary. You retain ownership rights in and to your User Content, and by posting User Content to the Sites, you hereby grant The Dean Consulting Group an unrestricted, non-exclusive, perpetual, royalty-free, worldwide, transferable, sublicensable, and irrevocable license and right, but not an obligation, to use, edit, alter, copy, reproduce, disclose, display, publish, prepare derivative works from, perform, market, distribute, exhibit, broadcast, or otherwise use such User Content and derivatives thereof, in whole or in part, and in any form, media, or technology now known or hereafter developed.
              </p>
              <p>
                The Dean Consulting Group is under no obligation to use, return, review, or respond to User Content. You understand and acknowledge that you are responsible for any User Content you post. By providing User Content, you represent and warrant that: (a) you own or control all rights in and to such User Content, (b) you have the right to grant The Dean Consulting Group the license to such User Content that is described above, and (c) the User Content you provide does and will comply with these Terms of Use, including the Content Standards below.
              </p>
            </div> <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">Reliance on Posted Information</h2>
              <p>
                The Sites may include content provided by persons or entities other than The Dean Consulting Group ("third parties"). Other than content provided by The Dean Consulting Group, all statements and/or opinions expressed, including all articles, responses to questions, and other content are solely the opinions and the responsibility of the party providing those materials. The Dean Consulting Group is not responsible for the content of any materials provided by third parties, and The Dean Consulting Group does not warrant the accuracy, completeness, or reliability of any such information. Information provided by The Dean Consulting Group on the Sites is informational only. The Dean Consulting Group does not guarantee the accuracy of information provided on the Sites.
              </p>
            </div> <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">Content Standards</h2>
              <p>
                You agree that you will not post any User Content that (a) infringes on or violates any intellectual property rights, (b) fails to comply with applicable laws and regulations, or (c) contains any expressions of hate, abuse, offensive images or conduct, or any similar content. Without limiting the foregoing, User Content must not:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>contain any defamatory, libelous, slanderous, obscene, indecent, abusive, offensive, harassing, violent, hateful, inflammatory, sexually explicit, pornographic, or otherwise objectionable material;</li>
                <li>promote violence or discrimination based on race, ethnicity, sex, religion, nationality, disability, sexual orientation, gender identity, or age;</li>
                <li>violate any person's or entity's legal rights (including intellectual property rights, moral rights, and rights of publicity and privacy);</li>
                <li>impersonate any person or entity or misrepresent your identity or affiliation;</li>
                <li>appear as if it is posted by or endorsed by The Dean Consulting Group if this is not the case;</li>
                <li>be likely to or designed to deceive any person or entity;</li>
                <li>contain any material that is unlawful or could result in civil or criminal liability; or</li>
                <li>incite, advocate, promote, contribute to, enable, or assist any illegal or unlawful activity.</li>
              </ul>
            </div>

            <div className="border-t border-border/60 pt-8 space-y-6">
              <h2 className="text-[length:var(--text-h2)] font-heading font-light text-foreground">Governing Law and Jurisdiction</h2>
              <p>
                You agree that all matters relating to the Sites and these Terms of Use and any dispute or claim arising therefrom or related thereto (in each case, including non-contractual disputes or claims), shall be governed by and construed in accordance with the internal laws of the State of Arizona without giving effect to any choice or conflict of law provision or rule (whether of the State of Arizona or any other jurisdiction).
              </p>
            </div>
          </BlurReveal>
        </div>
      </section>
    </>
  );
}

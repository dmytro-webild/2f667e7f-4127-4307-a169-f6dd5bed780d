import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="The Dean Consulting Group"
          navItems={[
            {
              name: "Overview",
              href: "#home"
            },
            {
              name: "Story",
              href: "#story"
            },
            {
              name: "Capabilities",
              href: "#capabilities"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Consultation",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="The Dean Consulting Group"
          note="Strategic intelligence, marketing, administrative support, operations, and technology solutions for forward-thinking enterprises."
          columns={[
            {
              title: "Capabilities",
              links: [
                {
                  text: "Strategic Consulting",
                  href: "#capabilities"
                },
                {
                  text: "Operations & Scale",
                  href: "#capabilities"
                },
                {
                  text: "Technology Solutions",
                  href: "#capabilities"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "Transformation Story",
                  href: "#story"
                },
                {
                  text: "Philosophy",
                  href: "#about"
                },
                {
                  text: "Executive Pricing",
                  href: "#pricing"
                },
                {
                  text: "Advisory FAQ",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Private Consultation",
                  href: "#contact"
                },
                {
                  text: "LinkedIn",
                  href: "#"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 The Dean Consulting Group. All rights reserved."
        />
      </footer>
    </div>
  );
}

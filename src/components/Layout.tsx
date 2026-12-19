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
              name: "Home",
              href: "/"
            },
            {
              name: "Services",
              href: "/services"
            },
            {
              name: "Plans & Pricing",
              href: "/pricing"
            },
            {
              name: "Full Scale",
              href: "/full-scale"
            },
            {
              name: "About",
              href: "/about"
            },
            {
              name: "Let's Talk",
              href: "/contact"
            }
          ]}
          primaryButton={{
            text: "Schedule a Private Consultation",
            href: "/contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="The Dean Consulting Group"
          note="Strategy | Operations | Growth."
          headline="Let's Build What's Next Together."
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "/"
                },
                {
                  text: "Services",
                  href: "/services"
                },
                {
                  text: "Plans & Pricing",
                  href: "/pricing"
                },
                {
                  text: "Full Scale Partnership",
                  href: "/full-scale"
                },
                {
                  text: "About DCG",
                  href: "/about"
                },
                {
                  text: "Let's Talk",
                  href: "/contact"
                }
              ]
            },
            {
              title: "Primary Capabilities",
              links: [
                {
                  text: "Executive & Admin Support",
                  href: "/services#capabilities"
                },
                {
                  text: "Operations & Systems",
                  href: "/services#capabilities"
                },
                {
                  text: "Project & Team Management",
                  href: "/services#capabilities"
                },
                {
                  text: "Marketing & Advertising",
                  href: "/services#capabilities"
                },
                {
                  text: "Social Media & Content",
                  href: "/services#capabilities"
                },
                {
                  text: "AI, Automation & Tech",
                  href: "/services#capabilities"
                },
                {
                  text: "Business Consulting",
                  href: "/services#capabilities"
                },
                {
                  text: "Specialized Support",
                  href: "/services#capabilities"
                }
              ]
            },
            {
              title: "Consultation & Legal",
              links: [
                {
                  text: "Schedule a Private Consultation",
                  href: "/contact"
                },
                {
                  text: "Client Inquiry Form",
                  href: "/contact"
                },
                {
                  text: "Privacy Policy",
                  href: "/privacy"
                },
                {
                  text: "Terms of Use",
                  href: "/terms"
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

import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Red Rock Groundworks"
          navItems={[
            {
              name: "Services",
              href: "#platform"
            },
            {
              name: "Solutions",
              href: "#gallery-notch-cases"
            },
            {
              name: "Testimonials",
              href: "#testimonial-notch-video-1"
            },
            {
              name: "FAQ",
              href: "#faq-lime-accordion-1"
            }
          ]}
          primaryButton={{
            text: "Get an Estimate",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Call Us",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Red Rock Groundworks LLC"
          note="Professional groundworks, dirt work, basement waterproofing, and custom drainage solutions for lasting foundation protection."
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Dirt Work & Grading",
                  href: "#platform"
                },
                {
                  text: "Basement Waterproofing",
                  href: "#platform"
                },
                {
                  text: "French & Storm Drains",
                  href: "#platform"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "Our Track Record",
                  href: "#metrics-notch-odometer"
                },
                {
                  text: "Testimonials",
                  href: "#testimonial-notch-video-1"
                },
                {
                  text: "FAQ",
                  href: "#faq-lime-accordion-1"
                },
                {
                  text: "Get in Touch",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "Facebook",
              href: "#"
            },
            {
              text: "LinkedIn",
              href: "#"
            }
          ]}
          copyright="© 2026 Red Rock Groundworks LLC. All rights reserved."
          legal="Privacy Policy, Terms of Service"
        />
      </footer>
    </div>
  );
}

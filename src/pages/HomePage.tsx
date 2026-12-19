import HeroSequenceTyped from "@/components/sections/hero/HeroSequenceTyped";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryNotchCases from "@/components/sections/gallery/GalleryNotchCases";
import MetricsNotchOdometer from "@/components/sections/metrics/MetricsNotchOdometer";
import TestimonialNotchVideo from "@/components/sections/testimonial/TestimonialNotchVideo";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <LoaderNotchSplit
        brand="Red Rock Groundworks LLC"
      />

      <div id="home" data-webild-section="HeroSequenceTyped" data-webild-section-id="HeroSequenceTyped-1" data-section="home" data-scene>
        <HeroSequenceTyped
          label="Red Rock Groundworks"
          title="Keep Your Property Dry"
          lines={[
            "Precision dirt work.",
            "Proven french drains.",
            "Dry basements for good."
          ]}
          primaryButton={{
            text: "Inquire Now",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View Our Services",
            href: "#platform"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/close-up-construction-site-excavator_1112-1210.jpg"
          imageAlt="excavator digging at construction site"
          introDelay={2.1}
          scrollHint="Scroll to explore"
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Our Expertise"
          title="Dirt Work and Waterproofing Solutions"
          description="We combine heavy-duty machinery with masonry expertise to solve complex grading and drainage challenges."
          items={[
            {
              label: "Grading",
              title: "Grading & Excavating",
              description: "Precision site preparation to ensure perfect soil levels and property drainage for your home.",
              imageSrc: "https://img.b2bpic.net/free-photo/heavy-excavator-digging-day-light_23-2149194829.jpg",
              imageAlt: "Heavy excavator for digging on day light",
              cta: {
                text: "Get Estimate",
                href: "#contact"
              }
            },
            {
              label: "Waterproofing",
              title: "Basement Waterproofing",
              description: "Complete protection against leaks, moisture, and foundation water intrusion to keep your basement dry.",
              imageSrc: "https://img.b2bpic.net/free-photo/photo-ground-texture-pattern_58702-13426.jpg",
              imageAlt: "close up of ground texture",
              cta: {
                text: "Get Estimate",
                href: "#contact"
              }
            },
            {
              label: "Drainage",
              title: "Stormwater & Drains",
              description: "Custom stormwater solutions and French drain installations to protect your basement and surrounding yard.",
              imageSrc: "https://img.b2bpic.net/free-photo/construction-site-with-old-pipes-dug-out_23-2148254078.jpg",
              imageAlt: "Construction site with old pipes dug out",
              cta: {
                text: "Get Estimate",
                href: "#contact"
              }
            },
            {
              label: "Masonry",
              title: "Masonry Repairs",
              description: "Professional masonry work and foundation wall reinforcement designed to keep structural ground intact.",
              imageSrc: "https://img.b2bpic.net/free-photo/bricklaying-construction-worker-building-brick-wall_1150-14757.jpg",
              imageAlt: "Bricklaying. Construction worker building a brick wall.",
              cta: {
                text: "Get Estimate",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="gallery-notch-cases" data-webild-section="GalleryNotchCases" data-webild-section-id="GalleryNotchCases-1" data-section="gallery-notch-cases">
        <GalleryNotchCases
          label="Comprehensive Services"
          title="Every Aspect of Ground & Foundation Protection"
          ariaLabel="Groundworks and waterproofing services showcase"
          items={[
            {
              title: "Grading Services",
              tag: "Dirt Work",
              meta: "Site Prep",
              description: "Levelling and contouring soil to ensure proper water runoff away from your property foundation.",
              imageSrc: "https://img.b2bpic.net/free-photo/scene-construction-site-with-equipment_23-2151317297.jpg",
              imageAlt: "Scene of construction site with equipment",
              href: "#contact"
            },
            {
              title: "Excavation Work",
              tag: "Excavation",
              meta: "Foundation",
              description: "Precision foundation digging, trenching, and ground clearing tailored for residential site preparation.",
              imageSrc: "https://img.b2bpic.net/free-photo/heavy-machinery-used-construction-industry-engineering_23-2151307786.jpg",
              imageAlt: "Heavy machinery used in construction industry and engineering",
              href: "#contact"
            },
            {
              title: "Basement Waterproofing",
              tag: "Waterproofing",
              meta: "Sealing",
              description: "Exterior foundation sealing and protective moisture barriers to keep basements dry year round.",
              imageSrc: "https://img.b2bpic.net/free-photo/worker-performs-overhaul-roof-residential-building_181624-61003.jpg",
              imageAlt: "Worker performs overhaul of the roof of a residential building",
              href: "#contact"
            },
            {
              title: "Masonry Repair",
              tag: "Masonry",
              meta: "Restoration",
              description: "Expert structural brickwork, block repairs, and foundation wall reinforcement for lasting strength.",
              imageSrc: "https://img.b2bpic.net/free-photo/bricklayer-worker-installing-brick-masonry-exterior-wall-with-trowel-putty-knife_1150-10143.jpg",
              imageAlt: "Bricklayer worker installing brick masonry on exterior wall with trowel putty knife",
              href: "#contact"
            },
            {
              title: "French Drain Systems",
              tag: "Drainage",
              meta: "Subsurface",
              description: "Subsurface french drain installations to collect and channel groundwater safely away from structure.",
              imageSrc: "https://img.b2bpic.net/free-photo/cement-crossed-by-diagonal-line-pebbles-stone_158595-6388.jpg",
              imageAlt: "Cement crossed by a diagonal line of pebbles stone",
              href: "#contact"
            },
            {
              title: "Stormwater Management",
              tag: "Stormwater",
              meta: "Management",
              description: "Storm drain infrastructure and heavy rainfall yard drainage solutions to prevent standing water.",
              imageSrc: "https://img.b2bpic.net/free-photo/landscape-puddle-water-grassy-field-with-dried-brown-trees-side_181624-15742.jpg",
              imageAlt: "Landscape of a puddle of water on a grassy field with dried brown trees in the side",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="metrics-notch-odometer" data-webild-section="MetricsNotchOdometer" data-webild-section-id="MetricsNotchOdometer-1" data-section="metrics-notch-odometer">
        <MetricsNotchOdometer
          label="Why Us"
          title="Built for Results"
          context="Delivering exceptional groundworks and basement waterproofing solutions across every project."
          items={[
            {
              value: 100,
              suffix: "%",
              label: "Satisfaction Rate"
            },
            {
              value: 15,
              suffix: "+",
              label: "Years Experience"
            },
            {
              value: 500,
              suffix: "+",
              label: "Houses Secured"
            }
          ]}
          ariaLabel="Key performance metrics for Red Rock Groundworks LLC"
        />
      </div>

      <div id="testimonial-notch-video-1" data-webild-section="TestimonialNotchVideo" data-webild-section-id="TestimonialNotchVideo-1" data-section="testimonial-notch-video-1">
        <TestimonialNotchVideo
          label="Client Stories"
          quote="Red Rock fixed our flooded basement and installed French drains. Our ground stays dry even after heavy rainfall."
          name="Olivia Hughes"
          role="Homeowner"
          company="Residential Property"
          avatarSrc="https://img.b2bpic.net/free-photo/close-up-young-woman-garden_329181-16531.jpg"
          imageSrc="https://img.b2bpic.net/free-photo/heavy-excavator-digging-day-light-outdoors_23-2149194803.jpg"
          imageAlt="Heavy excavator for digging on day light outdoors"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Helpful Info"
          title="Frequently Asked Questions"
          description="Have questions about your project?"
          contactLabel="Still Have Questions?"
          contactTitle="Speak with our site excavation and waterproofing team."
          contactButton={{
            text: "Contact Us",
            href: "#contact"
          }}
          items={[
            {
              title: "What is the best way to stop basement water?",
              description: "The most effective method is usually a combination of exterior excavation, foundation sealing, and installing a French drain."
            },
            {
              title: "Do you perform site grading?",
              description: "Yes, we specialize in precise site grading to ensure proper slope and drainage away from structures."
            },
            {
              title: "How do I get an estimate?",
              description: "Simply contact us through the form below or call us, and we will arrange a site visit."
            },
            {
              title: "What drainage systems do you install?",
              description: "We install French drains, stormwater management systems, catch basins, and discharge lines to direct water away from foundation walls."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Get in Touch"
          title="Protect Your Property and Foundation"
          description="Schedule a free site assessment for excavation, waterproofing, or drainage solutions."
          itemsTitle="What happens next"
          items={[
            "We review your site details",
            "We schedule an on-site estimate",
            "You receive a clear scope of work"
          ]}
          note="Free no-obligation estimate"
          topics={[
            "Dirt Work & Grading",
            "Basement Waterproofing",
            "Stormwater & Drainage",
            "Foundation Masonry"
          ]}
          submitText="Request Inspection"
          labels={{
            name: "Full name",
            role: "Property type",
            phone: "Phone number",
            email: "Email address",
            company: "Property address",
            topic: "Primary service needed"
          }}
          placeholders={{
            name: "Your full name",
            role: "Residential or commercial",
            phone: "+00 000 000 000",
            email: "hello@example.com",
            company: "Street address or city",
            topic: "Select a groundworks service"
          }}
          successText="Thank you. Our team will contact you shortly to confirm your project details."
          sendingText="Sending inquiry..."
          errorText="Submission failed, please try calling us directly."
        />
      </div>
    </>
  );
}

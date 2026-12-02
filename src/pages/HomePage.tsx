import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import StatementHighlightQuote from "@/components/sections/statement/StatementHighlightQuote";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import GalleryRadialArc from "@/components/sections/gallery/GalleryRadialArc";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

const HERO_VW_TYPE3_URL = "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796201598853-2ppr709w.jpg";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="Keeping Air-Cooled Alive"
          description="Sydney's classic VW workshop specialising in Type 3, Beetle, and Kombi restoration, service, and custom mechanical work."
          stats={[
            {
              value: "2014",
              label: "Established"
            },
            {
              value: "100%",
              label: "Air-Cooled"
            }
          ]}
          imageSrc={HERO_VW_TYPE3_URL}
          imageAlt="Burgundy VW Type 3 Fastback classic air-cooled car at South City Customs"
          primaryButton={{
            text: "Book a service",
            href: "#cta-checker-flag-1"
          }}
          secondaryButton={{
            text: "Call the shop",
            href: "tel:0295550192"
          }}
        />
      </div>

      <div id="statement-highlight-quote-1" data-webild-section="StatementHighlightQuote" data-webild-section-id="StatementHighlightQuote-1" data-section="statement-highlight-quote-1">
        <StatementHighlightQuote
          parts={[
            {
              text: "Wrenching on classic Volkswagens in Sydney since 2014, we treat every flat-four engine with genuine precision."
            },
            {
              text: "We keep air-cooled history alive",
              highlight: true
            },
            {
              text: "with an enduring passion for rare Type 3 Fastbacks, Notchbacks, Beetles, and Kombis."
            }
          ]}
          author={{
            name: "Liam Hayes",
            role: "Founder & Master Mechanic"
          }}
          photos={[
            {
              imageSrc: HERO_VW_TYPE3_URL,
              imageAlt: "Burgundy VW Type 3 Fastback classic air-cooled car at South City Customs"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "classic air cooled volkswagen beetle engine restoration workshop"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="Proper workshop service"
          items={[
            {
              title: "Engine Rebuilds",
              description: "Full teardowns, machining, and precision assemblies for all air-cooled flat-fours.",
              meta: "Custom quote",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "classic air cooled volkswagen flat four engine rebuild"
            },
            {
              title: "Carb Tuning",
              description: "Single and dual-carburettor jetting, linkage setup, and synchronization.",
              meta: "From $280",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "vintage volkswagen dual carburetor engine tuning"
            },
            {
              title: "Suspension & Brakes",
              description: "Beam drop, beam narrowing, disc brake upgrades, and complete system overhauls.",
              meta: "From $450",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "lowered classic volkswagen beetle front beam suspension"
            },
            {
              title: "Electrical Conversions",
              description: "Complete rewiring and clean 6V to 12V conversions for modern reliability.",
              meta: "From $650",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "vintage volkswagen beetle dashboard gauges wiring"
            },
            {
              title: "Rust Repair",
              description: "Hand-crafted metalwork, floor pan replacements, and structural body restoration.",
              meta: "Custom quote",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/mechanic-repairing-bicycle_23-2148138412.jpg",
              imageAlt: "Mechanic repairing a bicycle"
            },
            {
              title: "Roadworthy Prep",
              description: "Comprehensive safety checks and pink slip inspections for NSW registration.",
              meta: "From $120",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/male-female-mechanics-working-shop-car_23-2150170015.jpg",
              imageAlt: "Male and female mechanics working in the shop on a car"
            },
            {
              title: "Parts Sourcing",
              description: "Hunting down rare NOS and hard-to-find components for Type 3, Beetle, and Kombi.",
              meta: "Custom search",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/composition-different-car-accessories_23-2149030399.jpg",
              imageAlt: "Composition of different car accessories"
            }
          ]}
          viewText="Details"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryRadialArc" data-webild-section-id="GalleryRadialArc-1" data-section="gallery" data-gallery>
        <GalleryRadialArc
          title="Projects"
          items={[
            {
              imageSrc: HERO_VW_TYPE3_URL,
              imageAlt: "Burgundy VW Type 3 Fastback South City Customs build"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-hugs-kisses-stunning-woman-standing-before-bus_1304-5372.jpg",
              imageAlt: "Man hugs and kisses stunning woman standing before a bus"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "vintage orange volkswagen beetle classic custom"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "classic blue volkswagen type 3 squareback wagon"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "vintage red volkswagen type 3 notchback coupe"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-white-car-exiting-car-wash_23-2148321832.jpg",
              imageAlt: "Beautiful white car exiting car wash"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "custom vintage volkswagen kombi camper bus"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "classic burgundy volkswagen type 3 fastback side profile"
            }
          ]}
        />
      </div>

      <div id="testimonial-highlight-skip" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="testimonial-highlight-skip">
        <TestimonialHighlightSkip
          title="Word from the driveways"
          ariaLabel="Customer testimonials for South City Customs"
          items={[
            {
              name: "Liam Hayes",
              role: "1968 Type 3 Fastback owner",
              quote: "Finally found a garage that knows the twin-carb setup on a Type 3 inside out. *Runs like a dream.*",
              imageSrc: HERO_VW_TYPE3_URL,
              imageAlt: "Burgundy VW Type 3 Fastback owner"
            },
            {
              name: "Katie Graham",
              role: "1974 VW Beetle owner",
              quote: "Honest advice, fair pricing, and they *converted my 6V electricals* so it starts every single morning.",
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "happy owner of classic volkswagen beetle"
            },
            {
              name: "Tyler Carter",
              role: "1966 Split-Screen Kombi owner",
              quote: "They sourced *genuine NOS trim pieces* I thought were impossible to find anywhere in Australia.",
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "classic volkswagen split screen kombi owner"
            },
            {
              name: "Imogen Okafor",
              role: "1971 Type 3 Notchback owner",
              quote: "The only workshop in Sydney I trust with my Notchback. *True old-school mechanics* who care.",
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "classic volkswagen type 3 notchback owner"
            },
            {
              name: "Owen Price",
              role: "1969 Squareback owner",
              quote: "Sorted out my floor pan rust and *dialled in twin carbs* perfectly. Outstanding workshop craft.",
              imageSrc: "https://img.b2bpic.net/free-photo/repairmen-examining-wheel-structure_23-2147897944.jpg?_wi=1",
              imageAlt: "classic volkswagen type 3 squareback owner"
            }
          ]}
        />
      </div>

      <div id="faq-highlight-rows" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="faq-highlight-rows">
        <FaqHighlightRows
          title="Before you visit"
          ariaLabel="Frequently asked questions"
          items={[
            {
              title: "Do you work on modern water-cooled Volkswagens?",
              description: "No. Our Alexandria workshop is strictly equipped for classic air-cooled engines and vintage chassis, including Beetle, Kombi, and Type 3 models."
            },
            {
              title: "Can you source original parts for Type 3 models?",
              description: "Yes. We maintain a trusted international and local network to hunt down hard-to-find rare components for Type 3 Fastbacks, Squarebacks, Notchbacks, Beetles, and Kombis."
            },
            {
              title: "Do you perform NSW pink slip safety inspections?",
              description: "Yes. We conduct official roadworthy pink slip inspections tailored for classic vehicles, ensuring your air-cooled VW is safe and road ready."
            },
            {
              title: "Can you convert vintage 6V electrical systems to 12V?",
              description: "We perform complete 6V to 12V electrical conversions including upgraded alternators, starters, relays, and wiper motors while keeping the interior looking period correct."
            },
            {
              title: "How long does a typical air-cooled engine rebuild take?",
              description: "Turnaround times depend on parts availability and machining requirements. Contact our workshop directly to discuss your build specifications and timeline."
            }
          ]}
        />
      </div>

      <div id="cta-checker-flag-1" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="cta-checker-flag-1">
        <CtaCheckerFlag
          title="Ready to get your classic air-cooled VW running right?"
          primaryCta={{
            text: "Email the shop",
            href: "mailto:hello@southcitycustoms.com.au"
          }}
          secondaryCta={{
            text: "Call (02) 9555 0192",
            href: "tel:0295550192"
          }}
        />
      </div>
    </>
  );
}

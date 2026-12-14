import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { JOURNEY_MILESTONES } from "../data/journey";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/MotionPrimitives";

export function JourneyPage() {
  return (
    <div data-testid="v13-journey-page">
      <PageHero
        title="Our Journey"
        subtitle="Milestones"
        backgroundImage="/assets/parkhills.jpg"
      />

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="flex gap-8 lg:gap-16 mb-16">
            <div className="hidden md:flex flex-col items-center">
              <span
                className="text-[11px] tracking-[0.3em] uppercase text-[#C4A265]"
                style={{ writingMode: "vertical-lr" }}
              >
                SINCE 2001
              </span>
              <div className="w-[1px] bg-[#C4A265] flex-1 mt-4 min-h-[120px]" />
            </div>

            <div className="flex-1">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#0A0A0A] mb-8 leading-[1.05] relative inline-block pr-6">
                Over Two Decades of Building Trust
                <span className="absolute bottom-3 -right-2 w-2 h-2 rounded-full bg-[#C4A265]" />
              </h2>
              <p className="text-[#4A4A4A] leading-relaxed text-justify">
                From laying the foundation of Gillco Valley in 2004 to unveiling
                ultra-luxury residences at Meraqui and developing a 200-acre
                industrial corridor, every milestone reflects our enduring commitment
                to Punjab&apos;s urban transformation.
              </p>
            </div>
          </div>

          <div className="relative pl-6 md:pl-10 border-l border-[#C4A265]/40 space-y-12">
            {JOURNEY_MILESTONES.map((item, idx) => (
              <Reveal key={item.year} delay={idx * 0.04}>
                <div className="relative">
                  <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-3 h-3 rounded-full bg-[#C4A265] ring-4 ring-white" />
                  <span className="text-xs uppercase tracking-[0.25em] text-[#C4A265] font-medium block mb-1">
                    {item.year}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#0A0A0A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A4A4A] leading-relaxed mb-2">
                    {item.desc}
                  </p>
                  {item.link && (
                    <Link
                      to={item.link}
                      className="inline-flex items-center gap-2 mt-2 text-[11px] uppercase tracking-[0.25em] text-[#0A4F3B] hover:gap-3 transition-all duration-300 group"
                      data-testid={`v13-journey-link-${item.year}`}
                    >
                      <span className="border-b border-[#0A4F3B]/40 group-hover:border-[#0A4F3B] pb-0.5">
                        View Project
                      </span>
                      <ArrowRight size={12} className="text-[#C4A265]" />
                    </Link>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

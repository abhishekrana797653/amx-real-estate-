import { useEffect, useRef } from "react";
import { PageHero } from "../components/PageHero";
import { ShieldCheck, Sparkles, Handshake, Building2 } from "lucide-react";

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Trust & Integrity",
    desc: "Every foundation we lay begins with transparency, ethical commitments, and enduring relationships.",
  },
  {
    icon: Building2,
    title: "Quality Craftsmanship",
    desc: "Disciplined execution and thoughtful architectural detailing that stand the test of generations.",
  },
  {
    icon: Handshake,
    title: "People First",
    desc: "Communities shaped around real families, belonging, and shared growth across the Tricity region.",
  },
  {
    icon: Sparkles,
    title: "Long-Term Value",
    desc: "Balanced design, functionality, and sustained appreciation for homeowners and stakeholders alike.",
  },
];

export function AboutPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      if (!sectionRef.current || !cardRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.max(0, Math.min(1, 1 - rect.top / (0.6 * vh)));
      const scale = 0.88 + 0.12 * progress;
      const radius = 24 - 24 * progress;
      cardRef.current.style.transform = `scale(${scale})`;
      cardRef.current.style.borderRadius = `${radius}px`;
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div data-testid="v13-about-page">
      <PageHero
        title="About Gillco"
        subtitle="Our Legacy"
        backgroundImage="/assets/hero-skyline.jpg"
      />

      <section className="bg-white pt-24 lg:pt-32 pb-16 lg:pb-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="flex gap-8 lg:gap-16">
            <div className="hidden md:flex flex-col items-center">
              <span
                className="text-[11px] tracking-[0.3em] uppercase text-[#C4A265]"
                style={{ writingMode: "vertical-lr" }}
              >
                GILLCO GROUP
              </span>
              <div className="w-[1px] bg-[#C4A265] flex-1 mt-4 min-h-[120px]" />
            </div>

            <div className="flex-1">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#0A0A0A] mb-12 lg:mb-14 leading-[1.05] relative inline-block pr-6">
                We Build Dreams
                <span className="absolute bottom-3 -right-2 w-2 h-2 rounded-full bg-[#C4A265]" />
              </h2>

              <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <div className="lg:col-span-8 space-y-6">
                  <p className="text-[#4A4A4A] leading-relaxed text-justify">
                    Gillco Group is a name synonymous with a legacy of trust,
                    disciplined growth, and enduring value creation, firmly
                    anchored in the ethos of Punjab. Established in 2001 by Mr.
                    Ranjit Singh Gill and Mrs. Paramjit Gill, the Group was
                    founded on a clear strategic vision: to unlock land
                    potential and develop integrated communities that address
                    the evolving aspirations of modern India. What began as a
                    focused initiative has since evolved into a diversified real
                    estate enterprise, built on the principles of reliability,
                    quality and long-term stakeholder value.
                  </p>
                  <p className="text-[#4A4A4A] leading-relaxed text-justify">
                    Under the present leadership, Gillco has accelerated its
                    trajectory, expanding across residential and commercial
                    segments while consistently enhancing execution standards.
                    The Group&apos;s developments reflect a calibrated approach
                    that balances design, functionality and investment
                    viability. Today, Gillco&apos;s sustained growth is
                    underpinned by the trust of its customers and partners,
                    bolstering its position as a leader in North India&apos;s
                    real estate landscape.
                  </p>
                </div>

                <div className="lg:col-span-4 lg:pl-8 lg:border-l lg:border-[#C4A265]/30">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-7xl lg:text-8xl text-[#0A0A0A] font-light leading-none">
                      25
                    </span>
                    <span className="font-display text-4xl lg:text-5xl text-[#C4A265] font-light leading-none">
                      +
                    </span>
                  </div>
                  <div className="w-10 h-[1px] bg-[#C4A265] mt-5 mb-4" />
                  <div className="text-[11px] uppercase tracking-[0.3em] text-[#4A4A4A] mb-6">
                    Years of Excellence
                  </div>
                  <p className="font-display text-sm text-[#6a6a6a] italic leading-relaxed">
                    Building enduring spaces and integrated communities across
                    Punjab and North India since 2001.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Scroll Scale Band */}
      <section
        ref={sectionRef}
        className="pt-4 pb-20 lg:pb-32 bg-white"
        data-testid="v13-core-values-section"
      >
        <div
          ref={cardRef}
          className="max-w-7xl mx-auto px-6 lg:px-12 overflow-hidden will-change-transform bg-[#0A4F3B] text-white py-16 md:py-24"
          style={{ transform: "scale(0.88)", borderRadius: "24px" }}
        >
          <div className="text-center mb-14">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C4A265] block mb-3">
              Foundation of Gillco
            </span>
            <h3 className="font-display text-3xl sm:text-5xl font-light">
              Our Core Values
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="border border-[#C4A265]/30 p-7 bg-white/5"
                >
                  <Icon size={28} className="text-[#C4A265] mb-5" />
                  <h4 className="font-display text-2xl font-light mb-3">
                    {val.title}
                  </h4>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

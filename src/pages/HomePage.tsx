import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { ANNOUNCEMENTS, MILESTONES } from "../data/navigation";
import { Magnetic } from "../components/CustomCursor";
import { PromoPopup } from "../components/PromoPopup";
import {
  GoldRule,
  MilestoneCounter,
  Reveal,
  SplitText,
} from "../components/MotionPrimitives";

export function HomePage() {
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const featuredSectionRef = useRef<HTMLElement>(null);
  const featuredImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      if (featuredImgRef.current && featuredSectionRef.current) {
        const rect = featuredSectionRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.max(0, Math.min(1, 1 - rect.top / (0.5 * vh)));
        const scale = 0.88 + 0.12 * progress;
        const radius = 20 - 20 * progress;
        featuredImgRef.current.style.transform = `scale(${scale})`;
        featuredImgRef.current.style.borderRadius = `${radius}px`;
      }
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

  const marqueeItems = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

  return (
    <>
      <PromoPopup />

      {/* Sticky Fullscreen Architectural Cinema Hero */}
      <section
        className="relative h-screen min-h-[700px] overflow-hidden bg-[#0A4F3B]"
        style={{ position: "sticky", top: 0, zIndex: 1 }}
        data-testid="v13-hero-section"
      >
        <div
          ref={heroMediaRef}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src="/assets/hero-skyline.jpg"
            alt="Gillco Group Skyline"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="relative w-full h-full object-cover"
          >
            <source src="/assets/home_banner_video.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/55" />

        {/* Subtle Hero Crest Watermark */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pointer-events-none">
          <span className="text-[11px] uppercase tracking-[0.4em] text-[#C4A265] mb-4">
            Punjab&apos;s Premier Real Estate Legacy
          </span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-white tracking-wide drop-shadow-md">
            We Build Dreams
          </h1>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
          <div className="w-6 h-10 border-2 border-white/45 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/85 rounded-full v13-scroll-bob" />
          </div>
        </div>
      </section>

      {/* Main Content Sliding Over Sticky Hero */}
      <div className="relative z-10 bg-white">
        {/* About / Introduction Section */}
        <section className="about-section" data-testid="v13-about-section">
          <div className="section-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
              <div>
                <Reveal>
                  <span
                    className="about-label"
                    style={{ color: "#C4A265" }}
                  >
                    Introduction
                  </span>
                </Reveal>

                <h2 className="about-title">
                  <SplitText text="The Gillco Group" />
                </h2>

                <GoldRule
                  className="h-[3px] w-16 bg-[#C4A265] mb-8 mt-2"
                  delay={0.3}
                />

                <Reveal delay={0.2}>
                  <p className="about-text mb-8 text-justify">
                    Gillco Group stands as a legacy of trust, disciplined growth,
                    and enduring value, deeply rooted in the ethos of Punjab.
                    Founded in 2001 by Mr. Ranjit Singh Gill and Mrs. Paramjit
                    Gill, the Group was established with a clear vision to
                    unlock land potential and create integrated communities for
                    modern India.
                  </p>
                </Reveal>

                <Reveal delay={0.3}>
                  <p className="about-text mb-10 text-justify">
                    Under the present leadership, Gillco has evolved into a
                    diversified real estate enterprise, delivering residential
                    and commercial developments defined by quality, reliability,
                    thoughtful design, and long-term value creation for
                    customers and partners — bolstering its position as a leader
                    in North India&apos;s real estate landscape.
                  </p>
                </Reveal>

                <Reveal delay={0.4}>
                  <Magnetic>
                    <Link
                      to="/about"
                      className="btn-secondary"
                      data-testid="v13-about-cta"
                    >
                      Discover Our Legacy <ArrowRight size={16} />
                    </Link>
                  </Magnetic>
                </Reveal>
              </div>

              <div
                className="grid grid-cols-2 gap-4"
                data-testid="v13-milestones"
              >
                {MILESTONES.map((item, idx) => (
                  <Reveal
                    key={item.label}
                    delay={idx * 0.15}
                    direction="scale"
                  >
                    <div className="milestone-counter h-full">
                      <div className="milestone-number">
                        <MilestoneCounter
                          end={item.number}
                          suffix={item.suffix}
                        />
                      </div>
                      <div className="milestone-label">{item.label}</div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Project Showcase */}
        <section
          ref={featuredSectionRef}
          className="py-24 md:py-32 bg-[#f8f6f2]"
          data-testid="v13-featured-section"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mb-16">
            <Reveal>
              <div className="text-center">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <GoldRule className="w-12 h-[2px] bg-[#C4A265]" />
                  <span className="text-xs uppercase tracking-[0.2em] text-[#C4A265] font-medium">
                    Signature Development
                  </span>
                  <GoldRule className="w-12 h-[2px] bg-[#C4A265]" delay={0.1} />
                </div>
                <h2 className="font-display text-3xl md:text-4xl text-[#1a1a1a]">
                  <SplitText text="Featured Project" />
                </h2>
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <div
              ref={featuredImgRef}
              className="w-full overflow-hidden will-change-transform max-h-[680px]"
              style={{ transform: "scale(0.88)", borderRadius: "20px" }}
            >
              <img
                className="w-full h-[460px] md:h-[620px] object-cover block"
                src="/assets/meraqui-hero.jpg"
                alt="Meraqui by Gillco"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            <Reveal delay={0.2}>
              <div className="relative max-w-6xl mx-auto px-6 md:px-12 -mt-[60px] md:-mt-[80px] z-10">
                <div className="bg-white shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#C4A265]/25 px-8 md:px-12 lg:px-16 py-4">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-[1px] bg-[#C4A265]" />
                      <span className="text-[11px] uppercase tracking-[0.3em] text-[#C4A265] font-medium">
                        Ultra Luxe Residential
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#4a4a4a]">
                      <MapPin size={15} className="text-[#C4A265]" />
                      <span className="font-display text-[15px]">
                        Sector 126, Mohali, Punjab
                      </span>
                    </div>
                  </div>

                  <div className="px-8 md:px-12 lg:px-16 py-8 md:py-10">
                    <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-[#0A0A0A] font-light leading-[1.05] mb-2">
                      <SplitText text="Meraqui by Gillco" delay={0.15} />
                      <span className="inline-block w-2 h-2 rounded-full bg-[#C4A265] ml-2 align-middle mb-2" />
                    </h3>
                    <div className="w-14 h-[2px] bg-[#C4A265] mb-5" />

                    <Reveal delay={0.3}>
                      <p className="text-[15px] md:text-base text-[#4a4a4a] leading-[1.75] max-w-3xl mb-7 text-justify">
                        Indulge in the art of refined living at{" "}
                        <b>Meraqui by Gillco</b>, an upcoming residential
                        masterpiece in Sector 126, Mohali. A haven of refined
                        spaces, Meraqui features 444 exquisitely designed 3 &amp; 4
                        BHK luxury residences, spanning six residential towers,
                        as well as a premium commercial space — offering a
                        perfect blend of comfort, style and convenience.
                      </p>
                    </Reveal>

                    <div
                      className="border-t border-[#C4A265]/25 pt-6 mb-7"
                      data-testid="v13-meraqui-stats"
                    >
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
                        {[
                          { value: "12", label: "Acres" },
                          { value: "6", label: "Towers" },
                          { value: "3 / 4", label: "BHK Residences" },
                          { value: "444", label: "Residences" },
                        ].map((stat, idx) => (
                          <Reveal key={stat.label} delay={0.3 + idx * 0.1}>
                            <div className="group">
                              <div className="font-display text-3xl md:text-4xl lg:text-5xl text-[#0A0A0A] font-light leading-none mb-2 whitespace-nowrap group-hover:text-[#0A4F3B] transition-colors duration-500">
                                {stat.value}
                              </div>
                              <div className="w-10 h-[1px] bg-[#C4A265] mb-2 group-hover:w-20 transition-all duration-500" />
                              <div className="text-[11px] uppercase tracking-[0.25em] text-[#4a4a4a]">
                                {stat.label}
                              </div>
                            </div>
                          </Reveal>
                        ))}
                      </div>
                    </div>

                    <Reveal delay={0.5}>
                      <div className="flex flex-wrap gap-4">
                        <Magnetic>
                          <Link
                            to="/meraqui"
                            className="inline-flex items-center gap-3 bg-[#0A4F3B] text-white tracking-[0.2em] uppercase text-xs px-8 py-4 hover:bg-[#0d6b4f] transition-all duration-300"
                            data-testid="v13-featured-cta"
                          >
                            Explore Meraqui <ArrowRight size={14} />
                          </Link>
                        </Magnetic>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Corporate Announcements Infinite Marquee */}
        <section
          className="bg-[#f8f6f2] border-y border-[#C4A265]/20 py-5 lg:py-6 overflow-hidden"
          data-testid="v13-announcements-section"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center gap-6 lg:gap-10">
            <div className="flex items-center gap-3 flex-shrink-0 pr-6 lg:pr-10 border-r border-[#C4A265]/30">
              <span className="w-2 h-2 rounded-full bg-[#C4A265] animate-pulse" />
              <span className="text-[10px] lg:text-[11px] tracking-[0.3em] uppercase text-[#C4A265] font-medium whitespace-nowrap">
                Corporate Announcements
              </span>
            </div>

            <div
              className="relative flex-1 overflow-hidden"
              data-testid="v13-marquee-track"
            >
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 z-10 bg-gradient-to-r from-[#f8f6f2] to-transparent" />
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 z-10 bg-gradient-to-l from-[#f8f6f2] to-transparent" />
              <div className="v13-marquee flex items-center gap-12 whitespace-nowrap">
                {marqueeItems.map((item, idx) => (
                  <Link
                    key={`${item.date}-${idx}`}
                    to="/spotlight"
                    className="group inline-flex items-center gap-4 text-sm text-[#1a1a1a]/80 hover:text-[#0A4F3B] transition-colors duration-300"
                    data-testid={`v13-marquee-item-${idx % ANNOUNCEMENTS.length}`}
                  >
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#C4A265] font-medium">
                      {item.date}
                    </span>
                    <span className="font-light">{item.title}</span>
                    <span className="inline-block w-1 h-1 rounded-full bg-[#C4A265]/50 ml-2" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

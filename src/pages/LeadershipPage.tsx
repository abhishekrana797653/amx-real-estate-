import { useEffect, useRef } from "react";
import { EXECUTIVE_TEAM, LEADERS, type LeaderProfile } from "../data/leadership";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/MotionPrimitives";

function LeaderBlock({ leader }: { leader: LeaderProfile }) {
  const sectionRef = useRef<HTMLElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      if (!sectionRef.current || !imgWrapRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.max(0, Math.min(1, 1 - rect.top / (0.5 * vh)));
      const scale = 0.88 + 0.12 * progress;
      const radius = 20 - 20 * progress;
      imgWrapRef.current.style.transform = `scale(${scale})`;
      imgWrapRef.current.style.borderRadius = `${radius}px`;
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

  const isRight = leader.side === "right";

  return (
    <section ref={sectionRef} className="py-16 lg:py-24 bg-[#f8f6f2]/60 border-b border-[#C4A265]/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div
          className={`grid lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
            isRight ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <div className="lg:col-span-5">
            <div
              ref={imgWrapRef}
              className="overflow-hidden shadow-lg will-change-transform bg-[#0A4F3B]"
              style={{ transform: "scale(0.88)", borderRadius: "20px" }}
            >
              <img
                src={leader.image}
                alt={leader.name}
                className="w-full h-[420px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="font-display text-5xl text-[#C4A265] leading-none block mb-2">
              &ldquo;
            </span>
            <p className="font-display text-2xl sm:text-3xl text-[#0A0A0A] italic leading-snug mb-6">
              {leader.quote}
              <span className="text-[#C4A265] not-italic">&rdquo;</span>
            </p>
            <div className="w-12 h-[2px] bg-[#C4A265] mb-6" />

            {leader.bio.map((paragraph, idx) => (
              <p
                key={idx}
                className="font-body text-sm text-[#4A4A4A] leading-relaxed mb-5 text-justify"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-8">
              <h3 className="font-display text-2xl text-[#C4A265]">
                {leader.name}
              </h3>
              <p className="font-body text-sm text-[#4A4A4A] mt-1">
                {leader.title}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LeadershipPage() {
  return (
    <div data-testid="v13-leadership-page">
      <PageHero
        title="Leadership"
        subtitle="Meet Our Team"
        backgroundImage="/assets/hero-skyline.jpg"
      />

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <span className="font-body text-xs tracking-[0.2em] uppercase text-[#C4A265] mb-4 block">
            Our Leaders
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#0A0A0A]">
            Guiding Gillco&apos;s Vision
          </h2>
          <div className="w-16 h-0.5 bg-[#C4A265] mx-auto mt-6" />
        </div>
      </section>

      {LEADERS.map((leader) => (
        <LeaderBlock key={leader.name} leader={leader} />
      ))}

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="font-body text-xs tracking-[0.2em] uppercase text-[#C4A265] mb-4 block">
              The Glorious Gillco Team
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#0A0A0A]">
              The Pillars of Excellence
            </h2>
            <div className="w-16 h-0.5 bg-[#C4A265] mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-2 gap-16 lg:mx-28">
            {EXECUTIVE_TEAM.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 0.15}>
                <div className="bg-white border border-gray-100 overflow-hidden group shadow-sm">
                  <div className="overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-[320px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="font-display text-2xl text-[#C4A265] mb-1">
                      {member.name}
                    </h3>
                    <p className="font-body text-xs uppercase tracking-wider text-[#4A4A4A] mb-4">
                      {member.title}
                    </p>
                    <p className="font-body text-sm text-[#4A4A4A] leading-relaxed text-justify">
                      {member.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

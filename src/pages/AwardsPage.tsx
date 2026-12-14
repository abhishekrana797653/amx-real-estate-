import { Calendar } from "lucide-react";
import { AWARDS, type AwardItem } from "../data/awards";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/MotionPrimitives";

function PublicationBadge({
  name,
  variant,
}: {
  name: string;
  variant: AwardItem["pubStyle"];
}) {
  const base = "inline-block transition-all duration-500";
  switch (variant) {
    case "forbes":
      return (
        <span
          className={`${base} font-display text-2xl lg:text-[26px] text-[#1a1a1a]/75 group-hover:text-[#1a1a1a] font-bold italic`}
        >
          {name}
        </span>
      );
    case "ht":
      return (
        <span
          className={`${base} font-display text-[13px] lg:text-sm text-[#1a1a1a]/75 group-hover:text-[#1a1a1a] uppercase font-semibold tracking-[0.18em]`}
        >
          {name}
        </span>
      );
    case "sans-bold":
      return (
        <span
          className={`${base} text-[13px] lg:text-sm text-[#1a1a1a]/75 group-hover:text-[#1a1a1a] uppercase font-black tracking-wider`}
        >
          {name}
        </span>
      );
    case "myfm":
      return (
        <span className={`${base} inline-flex items-center gap-1.5`}>
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border-[1.5px] border-[#1a1a1a]/60 text-[10px] font-bold text-[#1a1a1a]/75">
            MY
          </span>
          <span className="text-xs font-bold tracking-wider uppercase text-[#1a1a1a]/75">
            FM
          </span>
        </span>
      );
    default:
      return (
        <span
          className={`${base} text-xs uppercase tracking-[0.25em] font-semibold text-[#1a1a1a]/70`}
        >
          {name}
        </span>
      );
  }
}

export function AwardsPage() {
  return (
    <div data-testid="v13-awards-page">
      <PageHero
        title="Awards & Recognitions"
        subtitle="Our Achievements"
        backgroundImage="/assets/meraqui-hero.jpg"
      />

      <section className="bg-white pt-24 lg:pt-32 pb-24 lg:pb-32">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="flex gap-8 lg:gap-16 mb-20 lg:mb-28">
            <div className="hidden md:flex flex-col items-center">
              <span
                className="text-[11px] tracking-[0.3em] uppercase text-[#C4A265]"
                style={{ writingMode: "vertical-lr" }}
              >
                RECOGNITIONS
              </span>
              <div className="w-[1px] bg-[#C4A265] flex-1 mt-4 min-h-[120px]" />
            </div>

            <div className="flex-1">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#0A0A0A] mb-12 lg:mb-16 leading-[1.05] relative inline-block pr-6">
                A Legacy of
                <br />
                Honours &amp; Distinctions
                <span className="absolute bottom-3 -right-2 w-2 h-2 rounded-full bg-[#C4A265]" />
              </h2>

              <p className="text-[#4A4A4A] leading-relaxed mb-6 text-justify">
                For over two decades, Gillco Group has been honoured with some of
                the most prestigious accolades from leading institutions across
                India. Each recognition is more than an award — it is a testament
                to the resilience, foresight and unwavering pursuit of
                excellence that have come to define our craft in real estate.
              </p>
              <p className="text-[#4A4A4A] leading-relaxed text-justify">
                From Forbes and Hindustan Times to Asia One, India Today and MY
                FM, these honours mark moments of validation along a journey
                shaped by purpose. They reflect not just what we have built, but
                how — through enduring values, visionary leadership and a deep
                commitment to communities and the families who call Gillco home.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#C4A265]/40 to-transparent hidden md:block" />
            <div className="divide-y divide-gray-100">
              {AWARDS.map((award, index) => (
                <Reveal key={`${award.title}-${index}`} delay={index * 0.04}>
                  <div
                    className="group py-8 md:pl-10 grid md:grid-cols-12 gap-6 items-center hover:bg-[#f8f6f2]/50 transition-colors px-4"
                    data-testid={`v13-award-timeline-${index}`}
                  >
                    <div className="md:col-span-2 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C4A265] font-medium">
                      <Calendar size={14} />
                      <span>{award.year}</span>
                    </div>
                    <div className="md:col-span-7">
                      <h3 className="font-display text-2xl text-[#0A0A0A] group-hover:text-[#0A4F3B] transition-colors mb-1">
                        {award.title}
                      </h3>
                      <p className="text-sm text-[#4A4A4A]">{award.desc}</p>
                    </div>
                    <div
                      className="md:col-span-3 md:text-right"
                      data-testid={`v13-award-pub-${index}`}
                    >
                      <PublicationBadge
                        name={award.pub}
                        variant={award.pubStyle}
                      />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

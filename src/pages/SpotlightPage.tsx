import { ArrowRight } from "lucide-react";
import { SPOTLIGHT_ITEMS } from "../data/spotlight";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/MotionPrimitives";

export function SpotlightPage() {
  const featured = SPOTLIGHT_ITEMS[0];
  const rest = SPOTLIGHT_ITEMS.slice(1);

  return (
    <div data-testid="v13-spotlight-page">
      <PageHero
        title="Press & Media"
        subtitle="In the Spotlight"
        backgroundImage="/assets/meraqui-hero.jpg"
      />

      <section className="bg-white pt-24 lg:pt-32 pb-16 lg:pb-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="flex gap-8 lg:gap-16">
            <div className="hidden md:flex flex-col items-center">
              <span
                className="text-[11px] tracking-[0.3em] uppercase text-[#C4A265]"
                style={{ writingMode: "vertical-lr" }}
              >
                PRESS OF HONOUR
              </span>
              <div className="w-[1px] bg-[#C4A265] flex-1 mt-4 min-h-[120px]" />
            </div>

            <div className="flex-1">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#0A0A0A] mb-10 lg:mb-12 leading-[1.05] relative inline-block pr-6">
                Success is Cherished
                <br />
                When Shared
                <span className="absolute bottom-3 -right-2 w-2 h-2 rounded-full bg-[#C4A265]" />
              </h2>
              <p className="text-[#4A4A4A] leading-relaxed max-w-3xl text-justify">
                We have stood the test of time and emerged as an award-winning
                real estate developer. Over the last two decades, we have grown
                as a big Punjabi family — where promises, commitments and
                responsibilities towards the people who placed their trust in us
                have come to fruition. Here is a glimpse of our communities&apos;
                accolades, and the moments that shaped our story.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f2] py-20 lg:py-24 border-y border-[#C4A265]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-[10px] uppercase tracking-[0.4em] text-[#C4A265] mb-8 font-medium">
            Featured Story
          </div>
          <a
            href={featured.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            data-testid="v13-spotlight-featured"
          >
            <div className="lg:col-span-7 overflow-hidden bg-[#ece6d8]">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-1000"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#0A4F3B] bg-white px-3 py-1 border border-[#0A4F3B]/20">
                  {featured.tag}
                </span>
                <span className="text-[11px] uppercase tracking-[0.3em] text-[#C4A265]">
                  {featured.date}
                </span>
              </div>
              <h3 className="font-display text-3xl lg:text-5xl text-[#0A0A0A] font-light leading-[1.1] mb-5 group-hover:text-[#0A4F3B] transition-colors duration-500">
                {featured.title}
              </h3>
              <div className="w-14 h-[2px] bg-[#C4A265] mb-5 group-hover:w-24 transition-all duration-500" />
              <p className="text-[15px] text-[#4A4A4A] leading-[1.85] mb-6 text-justify">
                {featured.excerpt}
              </p>
              <span className="inline-flex items-center gap-2 text-[#0A4F3B] text-sm font-medium group-hover:gap-3 transition-all">
                Read More <ArrowRight size={14} />
              </span>
            </div>
          </a>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12 lg:mb-16">
            <div>
              <div className="text-[10px] uppercase tracking-[0.4em] text-[#C4A265] mb-3 font-medium">
                In the Media
              </div>
              <h3 className="font-display text-3xl lg:text-4xl text-[#0A0A0A] font-light leading-tight">
                More from Our Press Coverage
              </h3>
            </div>
            <div className="hidden lg:block w-24 h-[1px] bg-[#C4A265]/40 mb-3" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9">
            {rest.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col bg-white border border-[#C4A265]/15 hover:border-[#C4A265] transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(196,162,101,0.25)] overflow-hidden h-full"
                  data-testid={`v13-spotlight-card-${idx}`}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#f8f6f2]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 lg:p-7 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-[9px] uppercase tracking-[0.3em] text-[#0A4F3B] bg-[#0A4F3B]/10 px-2 py-1 border border-[#0A4F3B]/15">
                        {item.tag}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.3em] text-[#C4A265]">
                        {item.date}
                      </span>
                    </div>
                    <h4 className="font-display text-xl lg:text-2xl text-[#0A0A0A] font-light leading-[1.2] mb-3 group-hover:text-[#0A4F3B] transition-colors duration-500">
                      {item.title}
                    </h4>
                    <div className="w-10 h-[1px] bg-[#C4A265] mb-4 group-hover:w-16 transition-all duration-500" />
                    <p className="text-sm text-[#4A4A4A] leading-relaxed mb-5 flex-1 text-justify">
                      {item.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 text-[#0A4F3B] text-sm font-medium group-hover:gap-3 transition-all self-start">
                      Read More <ArrowRight size={14} />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from "react";
import { Play, X } from "lucide-react";
import { HUMAN_STORIES } from "../data/culture";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/MotionPrimitives";

export function HumansPage() {
  const [videoId, setVideoId] = useState<string | null>(null);

  return (
    <div data-testid="v13-humans-page">
      <PageHero
        title="Humans of Gillco"
        subtitle="Stories That Inspire"
        backgroundImage="/assets/villas.jpg"
      />

      <section className="bg-white pt-24 lg:pt-32 pb-16 lg:pb-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="flex gap-8 lg:gap-16">
            <div className="hidden md:flex flex-col items-center">
              <span
                className="text-[11px] tracking-[0.3em] uppercase text-[#C4A265]"
                style={{ writingMode: "vertical-lr" }}
              >
                OUR STORIES
              </span>
              <div className="w-[1px] bg-[#C4A265] flex-1 mt-4 min-h-[120px]" />
            </div>

            <div className="flex-1">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#0A0A0A] mb-10 lg:mb-12 leading-[1.05] relative inline-block pr-6">
                Stories of
                <br />
                Courage, Character &amp; Inspiration
                <span className="absolute bottom-3 -right-2 w-2 h-2 rounded-full bg-[#C4A265]" />
              </h2>
              <p className="text-[#4A4A4A] leading-relaxed max-w-3xl text-justify">
                Beyond the walls and skylines, Gillco is built of people —
                resilient, inspiring, and remarkable. Their stories are the heart
                of who we are. From war veterans and entrepreneurs to mothers,
                fighters and dreamers, each voice here reflects the courage and
                character of the communities we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="bg-white pb-24 lg:pb-32"
        data-testid="humans-stories-section"
      >
        <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#C4A265]/40 to-transparent" />

          <div className="space-y-24 lg:space-y-32">
            {HUMAN_STORIES.map((story, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <Reveal key={story.name} delay={0.1}>
                  <div
                    className={`grid lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                      reversed ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                    data-testid={`humans-story-${idx}`}
                  >
                    <div className="lg:col-span-5">
                      <button
                        type="button"
                        onClick={() => setVideoId(story.videoId)}
                        className="group relative w-full overflow-hidden shadow-lg block text-left"
                        data-testid={`humans-portrait-${idx}`}
                      >
                        <img
                          src={story.image}
                          alt={story.name}
                          className="w-full h-[360px] object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                          <div className="w-14 h-14 rounded-full bg-white/85 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-white transition-all duration-500 shadow-xl">
                            <Play
                              size={18}
                              className="text-[#0A4F3B] ml-1"
                              fill="#0A4F3B"
                            />
                          </div>
                        </div>
                      </button>
                    </div>

                    <div className="lg:col-span-7">
                      <span className="text-[10px] uppercase tracking-[0.4em] text-[#C4A265] block mb-4 font-medium">
                        In Their Words &nbsp;&middot;&nbsp; Story{" "}
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h4 className="font-display text-3xl lg:text-5xl text-[#0A0A0A] font-light leading-[1.05] mb-5">
                        {story.name}
                      </h4>
                      <div className="h-[2px] w-14 bg-[#C4A265] mb-6" />
                      <p className="text-[15px] text-[#4A4A4A] leading-[1.85] mb-7 max-w-xl text-justify">
                        {story.brief}
                      </p>
                      <button
                        type="button"
                        onClick={() => setVideoId(story.videoId)}
                        className="inline-flex items-center gap-3 bg-[#0A4F3B] text-white tracking-[0.2em] uppercase text-xs px-8 py-4 hover:bg-[#0d6b4f] transition-all duration-300"
                        data-testid={`humans-cta-${idx}`}
                      >
                        <Play size={14} fill="#fff" /> Watch the Story
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {videoId && (
        <div
          className="fixed inset-0 z-[500] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          data-testid="v13-humans-video-modal"
        >
          <div className="relative w-full max-w-4xl aspect-video bg-black shadow-2xl">
            <button
              type="button"
              onClick={() => setVideoId(null)}
              aria-label="Close video modal"
              className="absolute -top-11 right-0 text-white hover:text-[#C4A265] flex items-center gap-1 text-sm"
            >
              Close <X size={20} />
            </button>
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title="Humans of Gillco Story"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}

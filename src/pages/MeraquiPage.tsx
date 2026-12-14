import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowLeft, ArrowRight, Calendar, Compass, MapPin, Phone, Mail, Search } from "lucide-react";
import {
  AMENITIES,
  ARCHITECTURE_VIEWS,
  LOCATION_DISTANCES,
  MAESTROS,
  MERAQUI_INFO,
  RESIDENCE_PLANS,
} from "../data/meraqui";
import { SiteVisitModal } from "../components/SiteVisitModal";
import "../styles/meraqui.css";

gsap.registerPlugin(ScrollTrigger);

export function MeraquiPage() {
  const [introSeen, setIntroSeen] = useState(true);
  const [leavingIntro, setLeavingIntro] = useState(false);
  const [activeMaestro, setActiveMaestro] = useState(0);
  const [activePlanId, setActivePlanId] = useState(RESIDENCE_PLANS[0].id);
  const [amenityQuery, setAmenityQuery] = useState("");
  const [showVirtualTour, setShowVirtualTour] = useState(false);
  const [siteVisitOpen, setSiteVisitOpen] = useState(false);

  const [enquiryForm, setEnquiryForm] = useState({ name: "", phone: "", email: "" });
  const [enquiryStatus, setEnquiryStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const progressRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onScroll = () => {
      const y = window.scrollY;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${range > 0 ? Math.min(1, y / range) : 0})`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const el = locationRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setShowVirtualTour(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dismissIntro = () => {
    setLeavingIntro(true);
    try {
      window.sessionStorage.setItem("meraqui-intro-seen", "1");
    } catch {
      // Ignore
    }
    window.setTimeout(() => setIntroSeen(true), 680);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const filteredAmenities = AMENITIES.filter(
    (a) =>
      a.title.toLowerCase().includes(amenityQuery.toLowerCase()) ||
      a.note.toLowerCase().includes(amenityQuery.toLowerCase())
  );

  const activePlan =
    RESIDENCE_PLANS.find((p) => p.id === activePlanId) ?? RESIDENCE_PLANS[0];
  const currentMaestro = MAESTROS[activeMaestro];

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiryForm.name.trim() || !enquiryForm.phone.trim()) return;
    setEnquiryStatus("sending");
    try {
      const res = await fetch("/s2s/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...enquiryForm,
          project: "Meraqui by Gillco",
          subject: "Meraqui Enquiry",
          leadSource: "gillcomeraqui_clone",
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setEnquiryStatus("sent");
      setEnquiryForm({ name: "", phone: "", email: "" });
    } catch {
      setEnquiryStatus("error");
    }
  };

  return (
    <div className="mrq-page min-h-screen">
      {/* Greek Entry Gate */}
      {!introSeen && (
        <div
          className={`mrq-intro ${leavingIntro ? "is-leaving" : ""}`}
          id="welcome"
          role="dialog"
          aria-modal="true"
          aria-label="Meraqui"
        >
          <div className="mrq-intro-grain" aria-hidden="true" />
          <div className="mrq-intro-frame" aria-hidden="true">
            <span className="mrq-intro-frame-t" />
            <span className="mrq-intro-frame-b" />
            <span className="mrq-intro-frame-l" />
            <span className="mrq-intro-frame-r" />
          </div>

          <div className="relative z-10 text-center px-6">
            <div className="w-24 h-24 mx-auto mb-6 border border-[#c69b57]/60 rounded-full flex items-center justify-center bg-white/50">
              <span className="mrq-display text-4xl text-[#885e24]">M</span>
            </div>
            <div className="mrq-display text-3xl sm:text-4xl tracking-[0.55em] text-[#57534a] pl-[0.55em]">
              MERAQUI
            </div>
            <div className="flex items-center justify-center gap-4 mt-4 text-[11px] uppercase tracking-[0.32em] text-[#885e24]">
              <span className="w-10 h-px bg-[#c69b57]" />
              <span>{MERAQUI_INFO.tagline}</span>
              <span className="w-10 h-px bg-[#c69b57]" />
            </div>

            <button
              type="button"
              onClick={dismissIntro}
              className="mt-10 inline-flex items-center gap-4 border border-[#c69b57] bg-white/75 backdrop-blur-sm rounded-full px-8 py-3.5 text-xs uppercase tracking-[0.24em] text-[#262421] hover:bg-[#c69b57] hover:text-white transition-all duration-500"
            >
              <span>Explore</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Meraqui Fixed Header */}
      <header className="mrq-header">
        <div className="mrq-shell flex items-center justify-between h-20 gap-6">
          <div className="flex items-center gap-5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#6c665b] hover:text-[#885e24] transition-colors"
            >
              <ArrowLeft size={14} /> AMX Group
            </Link>
            <span className="hidden sm:block w-px h-6 bg-[#c69b57]/40" />
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="mrq-display text-xl tracking-[0.25em] text-[#3f3b33]"
            >
              MERAQUI
            </button>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-[12px] font-medium uppercase tracking-[0.18em]">
            {[
              { id: "ethos", label: "Ethos" },
              { id: "maestros", label: "Maestros" },
              { id: "architecture", label: "Architecture" },
              { id: "amenities", label: "Amenities" },
              { id: "residences", label: "Residences" },
              { id: "location", label: "Location" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="hover:text-[#885e24] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:block text-right text-[11px] tracking-wider text-[#6c665b]">
            <span className="block text-[9px] uppercase tracking-[0.2em] text-[#885e24]">
              Punjab RERA
            </span>
            PBRERA-SAS81-PR1390-062026
          </div>
        </div>
        <div
          ref={progressRef}
          className="mrq-header__progress"
          style={{ transform: "scaleX(0)" }}
        />
      </header>

      {/* Hero Scene */}
      <section className="relative min-h-[100svh] flex items-center pt-24 pb-16 overflow-hidden bg-[#f5f0e6]">
        <img
          src="/assets/meraqui-hero.jpg"
          alt="Meraqui by Gillco Architecture"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="mrq-shell relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="mrq-eyebrow flex items-center gap-4 mb-6">
              <span className="w-8 h-px bg-[#c69b57]" />
              <span>An AMX Group Project</span>
            </div>
            <h1 className="mrq-display text-6xl sm:text-7xl lg:text-[7.5rem] text-[#885e24] leading-[0.94] mb-6">
              MERAQUI
            </h1>
            <div className="h-px w-[61.8%] bg-[#c69b57] mb-7" />
            <p className="mrq-display text-2xl sm:text-4xl text-[#57534a] mb-5">
              Majestic. Mesmerising. Marvellous.
            </p>
            <p className="text-base text-[#3f3b33] max-w-xl leading-relaxed mb-9">
              3 &amp; 4 BHK residences from 3,150 to 4,550 sq. ft. at Sector 126,
              Airport Road, Mohali. 444 ultra-luxe homes across 12 acres and 6
              sculptural towers.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => scrollToSection("enquire")}
                className="bg-[#57534a] text-white px-8 py-4 text-xs uppercase tracking-[0.22em] hover:bg-[#c69b57] hover:text-[#262421] transition-colors inline-flex items-center gap-3"
              >
                Enquire Now <ArrowRight size={14} />
              </button>
              <button
                type="button"
                onClick={() => setSiteVisitOpen(true)}
                className="border border-[#c69b57] text-[#3f3b33] px-8 py-4 text-xs uppercase tracking-[0.22em] hover:bg-[#c69b57]/15 transition-colors inline-flex items-center gap-3"
              >
                <Calendar size={14} /> Book a Site Visit
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden border border-[#c69b57]/40 shadow-2xl">
              <img
                src="/assets/meraqui-hero.jpg"
                alt="Meraqui by Gillco Dusk Exterior"
                className="w-full h-[460px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 01 — The Ethos */}
      <section id="ethos" className="mrq-band bg-[#fefefe]">
        <div className="mrq-shell grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="mrq-eyebrow block mb-4">01 — The ethos</span>
            <h2 className="mrq-display text-4xl sm:text-5xl lg:text-6xl text-[#3f3b33] mb-6">
              A masterpiece inspired by the{" "}
              <span className="text-[#a37530]">Greek art of living</span>
            </h2>
            <p className="text-base text-[#3f3b33] leading-relaxed mb-5">
              <em className="text-[#885e24] not-italic font-medium">Meraki (μεράκι)</em>{" "}
              — to do a thing with soul, creativity and love; to leave something
              of yourself in the work.
            </p>
            <p className="text-sm text-[#6c665b] leading-relaxed">
              Over 70% open landscaped space, low-density dual-core towers,
              Mivan structural precision, and classical proportions crafted for
              generations.
            </p>
          </div>
          <div className="lg:col-span-6">
            <img
              src="/assets/meraqui-pool.jpg"
              alt="Meraqui Greek Inspired Living"
              className="w-full h-[400px] object-cover border border-[#c69b57]/30"
            />
          </div>
        </div>
      </section>

      {/* 02 — The Maestros */}
      <section id="maestros" className="mrq-band bg-[#f3efe6]">
        <div className="mrq-shell">
          <div className="grid lg:grid-cols-12 gap-8 mb-14 items-end">
            <div className="lg:col-span-5">
              <span className="mrq-eyebrow block mb-3">02 — The maestros</span>
              <h2 className="mrq-display text-4xl sm:text-5xl text-[#3f3b33]">
                Six studios behind one address
              </h2>
            </div>
            <p className="lg:col-span-7 text-sm text-[#6c665b] max-w-xl">
              Select a maestro to inspect their discipline, credentials, and
              signature landmarks across India and the world.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 divide-y divide-[#57534a]/15 border-y border-[#57534a]/15">
              {MAESTROS.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveMaestro(idx)}
                  className={`w-full text-left py-5 px-4 flex items-center justify-between transition-colors ${
                    activeMaestro === idx ? "bg-white/75" : "hover:bg-white/40"
                  }`}
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#885e24] block mb-1">
                      {m.discipline}
                    </span>
                    <span className="mrq-display text-2xl text-[#3f3b33]">
                      {m.name}
                    </span>
                  </div>
                  <span className="text-xs uppercase tracking-widest text-[#6c665b]">
                    {m.firm}
                  </span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-6 bg-[#fefefe] p-8 sm:p-10 border border-[#c69b57]/30 shadow-sm">
              <span className="mrq-eyebrow block mb-2">
                {currentMaestro.discipline} · {currentMaestro.firm}
              </span>
              <h3 className="mrq-display text-3xl sm:text-4xl text-[#3f3b33] mb-4">
                {currentMaestro.name}
              </h3>
              <p className="text-sm text-[#3f3b33] leading-relaxed mb-6">
                {currentMaestro.credential}
              </p>
              {currentMaestro.quote && (
                <blockquote className="mrq-display italic text-xl text-[#885e24] border-l-2 border-[#c69b57] pl-4 mb-6">
                  &ldquo;{currentMaestro.quote}&rdquo;
                </blockquote>
              )}
              {currentMaestro.works.length > 0 && (
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#6c665b] block mb-3">
                    Notable Works
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {currentMaestro.works.map((w) => (
                      <span
                        key={w}
                        className="text-xs px-3 py-1.5 bg-[#f3efe6] text-[#3f3b33]"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 03 — The Architecture */}
      <section id="architecture" className="mrq-band bg-[#141311] text-[#fefefe]">
        <div className="mrq-shell">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#dcb87c] block mb-3">
            03 — The architecture
          </span>
          <h2 className="mrq-display text-4xl sm:text-5xl mb-12">
            Views of what gets built
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {ARCHITECTURE_VIEWS.map((view) => (
              <div
                key={view.title}
                className="group border border-white/10 overflow-hidden bg-white/[0.02]"
              >
                <div className="overflow-hidden">
                  <img
                    src={view.image}
                    alt={view.title}
                    className="w-full h-[290px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mrq-display text-2xl text-[#dcb87c] mb-1">
                    {view.title}
                  </h3>
                  <p className="text-sm text-white/70">{view.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — The Amenities */}
      <section
        id="amenities"
        className="mrq-band bg-[#141311] text-[#fefefe] border-t border-white/10"
      >
        <div className="mrq-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#dcb87c] block mb-3">
                04 — The amenities
              </span>
              <h2 className="mrq-display text-4xl sm:text-5xl">
                Twelve curated lifestyle experiences
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50"
              />
              <input
                type="text"
                value={amenityQuery}
                onChange={(e) => setAmenityQuery(e.target.value)}
                placeholder="Filter amenities..."
                className="w-full bg-white/5 border border-white/15 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#c69b57]"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAmenities.map((item) => (
              <div
                key={item.title}
                className="border border-white/10 p-6 hover:border-[#c69b57]/60 transition-colors bg-white/[0.02]"
              >
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#dcb87c] block mb-2">
                  {item.category}
                </span>
                <h3 className="mrq-display text-2xl mb-2">{item.title}</h3>
                <p className="text-xs text-white/65 leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — The Residences (Floor Plans) */}
      <section id="residences" className="mrq-band bg-[#f3efe6]">
        <div className="mrq-shell">
          <div className="mb-12">
            <span className="mrq-eyebrow block mb-3">05 — The residences</span>
            <h2 className="mrq-display text-4xl sm:text-5xl text-[#3f3b33]">
              Expansive 3+1 &amp; 4+1 BHK Configurations
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 mb-10">
            {RESIDENCE_PLANS.map((plan) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => setActivePlanId(plan.id)}
                className={`px-5 py-3 text-xs uppercase tracking-[0.2em] border transition-colors ${
                  activePlanId === plan.id
                    ? "bg-[#57534a] text-white border-[#57534a]"
                    : "bg-white/70 text-[#3f3b33] border-[#57534a]/20 hover:border-[#c69b57]"
                }`}
              >
                {plan.config} · {plan.type} ({plan.area.toLocaleString()} sq.ft)
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-center bg-[#fefefe] p-8 sm:p-12 border border-[#c69b57]/30">
            <div className="lg:col-span-6">
              {/* Crisp Architectural Floor Plan Schematic */}
              <svg
                viewBox="0 0 500 340"
                className="w-full h-auto border border-[#57534a]/20 bg-[#f8f6f2]"
              >
                <rect x="20" y="20" width="460" height="300" fill="none" stroke="#57534a" strokeWidth="2" />
                <rect x="20" y="20" width="160" height="140" fill="none" stroke="#c69b57" strokeWidth="1.2" />
                <rect x="180" y="20" width="160" height="180" fill="none" stroke="#57534a" strokeWidth="1.2" />
                <rect x="340" y="20" width="140" height="140" fill="none" stroke="#c69b57" strokeWidth="1.2" />
                <rect x="20" y="160" width="160" height="160" fill="none" stroke="#57534a" strokeWidth="1.2" />
                <rect x="180" y="200" width="300" height="120" fill="none" stroke="#c69b57" strokeWidth="1.2" />
                <text x="100" y="95" textAnchor="middle" fill="#57534a" fontSize="11" letterSpacing="2">MASTER SUITE</text>
                <text x="260" y="110" textAnchor="middle" fill="#57534a" fontSize="11" letterSpacing="2">LIVING PAVILION</text>
                <text x="410" y="95" textAnchor="middle" fill="#57534a" fontSize="11" letterSpacing="2">BEDROOM II</text>
                <text x="100" y="245" textAnchor="middle" fill="#57534a" fontSize="11" letterSpacing="2">KITCHEN &amp; SERVANT</text>
                <text x="330" y="265" textAnchor="middle" fill="#885e24" fontSize="11" letterSpacing="2">EXTENDED SKY DECK</text>
              </svg>
            </div>

            <div className="lg:col-span-6">
              <span className="mrq-eyebrow block mb-2">
                {activePlan.config} · {activePlan.variant}
              </span>
              <h3 className="mrq-display text-4xl text-[#3f3b33] mb-2">
                {activePlan.area.toLocaleString()} Sq. Ft.
              </h3>
              <p className="text-sm text-[#6c665b] mb-6">
                {activePlan.dimensions}
              </p>
              <ul className="space-y-3 mb-8">
                {activePlan.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-3 text-sm text-[#3f3b33]"
                  >
                    <span className="w-2 h-2 bg-[#c69b57]" />
                    {h}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setSiteVisitOpen(true)}
                className="bg-[#57534a] text-white px-7 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-[#c69b57] hover:text-[#262421] transition-colors"
              >
                Request Floor Plan Brochure
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 06 — The Location */}
      <section ref={locationRef} id="location" className="mrq-band bg-[#fefefe]">
        <div className="mrq-shell grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="mrq-eyebrow block mb-3">06 — The location</span>
            <h2 className="mrq-display text-4xl sm:text-5xl text-[#3f3b33] mb-6">
              Sector 126, PR-7 Airport Road, Mohali
            </h2>
            <p className="text-sm text-[#6c665b] leading-relaxed mb-8">
              Positioned directly on the 200-ft-wide Airport Road with seamless
              access to Chandigarh, IT City, and the International Airport.
            </p>
            <div className="divide-y divide-[#57534a]/15 border-y border-[#57534a]/15">
              {LOCATION_DISTANCES.map((d) => (
                <div
                  key={d.place}
                  className="py-4 flex items-center justify-between text-sm"
                >
                  <span className="text-[#3f3b33]">{d.place}</span>
                  <span className="font-medium text-[#885e24]">{d.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#f3efe6] p-8 border border-[#c69b57]/30">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#885e24] mb-4">
                <MapPin size={14} /> Connectivity Corridor
              </div>
              <svg viewBox="0 0 460 280" className="w-full h-auto">
                <line x1="40" y1="220" x2="420" y2="60" stroke="#c69b57" strokeWidth="4" />
                <circle cx="220" cy="144" r="10" fill="#57534a" />
                <circle cx="220" cy="144" r="18" fill="none" stroke="#c69b57" strokeWidth="1.5" />
                <text x="242" y="148" fill="#3f3b33" fontSize="12" fontWeight="600">MERAQUI (SEC 126)</text>
                <circle cx="380" cy="77" r="6" fill="#885e24" />
                <text x="350" y="58" fill="#6c665b" fontSize="10">CHANDIGARH AIRPORT (7m)</text>
                <circle cx="95" cy="197" r="6" fill="#885e24" />
                <text x="45" y="250" fill="#6c665b" fontSize="10">MOHALI / KHARAR HIGHWAY</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Virtual Tour Pill (only while #location is in view) */}
      <div
        className={`mrq-vt-pill ${
          showVirtualTour
            ? "opacity-100 translate-y-0 visible"
            : "opacity-0 translate-y-6 invisible pointer-events-none"
        }`}
      >
        <button
          type="button"
          onClick={() => setSiteVisitOpen(true)}
          className="flex items-center gap-3 rounded-full border border-[#c69b57] bg-[#241f1b]/95 text-[#fefefe] px-5 py-3 text-[11px] uppercase tracking-[0.22em] shadow-2xl hover:bg-[#c69b57] hover:text-[#262421] transition-colors"
        >
          <span>Virtual Tour</span>
          <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center">
            <Compass size={13} />
          </span>
        </button>
      </div>

      {/* Golden Ratio Footer (#enquire) */}
      <footer id="enquire" className="bg-[#57534a] text-[#fefefe]">
        <div className="mrq-shell mrq-band">
          <div className="grid lg:grid-cols-[1fr_1.618fr] gap-14 items-start">
            <div>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#dcb87c] block mb-4">
                Private Enquiry
              </span>
              <h2 className="mrq-display text-4xl sm:text-5xl mb-6">
                Begin a conversation
              </h2>
              <div className="space-y-3 text-sm text-white/80 mb-8">
                <p className="flex items-center gap-2">
                  <MapPin size={15} className="text-[#dcb87c]" />{" "}
                  {MERAQUI_INFO.address}
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={15} className="text-[#dcb87c]" />{" "}
                  <a href={`tel:${MERAQUI_INFO.phoneHref}`}>
                    {MERAQUI_INFO.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail size={15} className="text-[#dcb87c]" />{" "}
                  <a href={`mailto:${MERAQUI_INFO.email}`}>
                    {MERAQUI_INFO.email}
                  </a>
                </p>
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#dcb87c]">
                {MERAQUI_INFO.rera}
              </p>
            </div>

            <form
              onSubmit={handleEnquirySubmit}
              className="bg-black/15 p-8 border border-[#c69b57]/30 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={enquiryForm.name}
                  onChange={(e) =>
                    setEnquiryForm({ ...enquiryForm, name: e.target.value })
                  }
                  className="bg-transparent border-b border-white/25 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#c69b57]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number *"
                  value={enquiryForm.phone}
                  onChange={(e) =>
                    setEnquiryForm({ ...enquiryForm, phone: e.target.value })
                  }
                  className="bg-transparent border-b border-white/25 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#c69b57]"
                />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                value={enquiryForm.email}
                onChange={(e) =>
                  setEnquiryForm({ ...enquiryForm, email: e.target.value })
                }
                className="w-full bg-transparent border-b border-white/25 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#c69b57]"
              />

              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="submit"
                  disabled={enquiryStatus === "sending"}
                  className="bg-[#c69b57] text-[#262421] py-4 px-5 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#dcb87c] transition-colors"
                >
                  {enquiryStatus === "sending"
                    ? "Sending..."
                    : enquiryStatus === "sent"
                      ? "Enquiry Sent"
                      : "Send Enquiry"}
                </button>
                <button
                  type="button"
                  onClick={() => setSiteVisitOpen(true)}
                  className="border border-[#c69b57] text-white py-4 px-5 text-xs uppercase tracking-[0.2em] hover:bg-[#c69b57] hover:text-[#262421] transition-colors"
                >
                  Book a Site Visit
                </button>
              </div>
              {enquiryStatus === "error" && (
                <p className="text-xs text-red-300">
                  Something went wrong. Please call {MERAQUI_INFO.phone}.
                </p>
              )}
            </form>
          </div>

          <div className="border-t border-white/15 mt-16 pt-8">
            <p className="text-[11px] leading-relaxed text-white/55 max-w-4xl">
              {MERAQUI_INFO.disclaimer}
            </p>
          </div>
        </div>
      </footer>

      <SiteVisitModal
        open={siteVisitOpen}
        onClose={() => setSiteVisitOpen(false)}
      />
    </div>
  );
}

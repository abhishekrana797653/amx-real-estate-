import { useEffect, useState } from "react";
import { X, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function PromoPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("v13-popup-dismissed")) {
        return;
      }
    } catch {
      // Ignore storage errors
    }
    const timer = window.setTimeout(() => setOpen(true), 2900);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      window.sessionStorage.setItem("v13-popup-dismissed", "1");
    } catch {
      // Ignore
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] p-4 animate-[fadeIn_0.35s_ease]">
      <div className="relative bg-white rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl">
        <button
          type="button"
          onClick={close}
          aria-label="Close announcement"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0A0A0A] flex items-center justify-center shadow"
        >
          <X size={20} />
        </button>

        <div className="grid md:grid-cols-12 items-stretch">
          <div className="md:col-span-7">
            <img
              src="/assets/meraqui-hero.jpg"
              alt="Meraqui by Gillco — Sector 126, Mohali"
              className="w-full h-64 md:h-full object-cover"
            />
          </div>
          <div className="md:col-span-5 p-8 flex flex-col justify-center bg-[#f8f6f2]">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C4A265] font-medium mb-3">
              Signature New Launch
            </span>
            <h3 className="font-display text-3xl text-[#0A0A0A] leading-tight mb-3">
              Meraqui by AMX Group
            </h3>
            <p className="text-sm text-[#4A4A4A] leading-relaxed mb-6">
              444 ultra-luxe 3 &amp; 4 BHK residences across 12 acres in Sector
              126, Airport Road, Mohali.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/projects/meraqui"
                onClick={close}
                className="inline-flex items-center gap-2 bg-[#0A4F3B] text-white text-xs uppercase tracking-[0.2em] px-5 py-3 hover:bg-[#0d6b4f] transition-colors"
              >
                Explore Project <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

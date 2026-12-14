import { useState } from "react";
import { X } from "lucide-react";

const TIME_SLOTS = ["10:00 AM", "12:00 PM", "02:30 PM", "04:30 PM", "06:00 PM"];

export function SiteVisitModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [slot, setSlot] = useState("12:00 PM");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
  });

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      setError("Please fill your name, phone, and email.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/s2s/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          project: "Meraqui by Gillco",
          subject: "Meraqui Site Visit Booking",
          leadSource: "gillcomeraqui_clone",
          message: `Preferred Date: ${form.date || "Flexible"} | Time Slot: ${slot}`,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setSubmitted(true);
    } catch {
      setError("Could not schedule right now. Please call +91 75290 19797.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-6 bg-black/70 backdrop-blur-md">
      <div className="relative w-full max-w-[600px] bg-[#57534a] text-[#fefefe] border border-[#c69b57]/50 p-8 shadow-2xl">
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          aria-label="Close site visit modal"
          className="absolute right-5 top-5 w-9 h-9 border border-white/25 flex items-center justify-center hover:bg-[#c69b57] hover:text-[#3f3b33] transition-colors"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="text-center py-10">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#dcb87c] block mb-3">
              Private Tour Confirmed
            </span>
            <h3 className="mrq-display text-4xl mb-4">We Await Your Arrival</h3>
            <p className="text-sm text-white/75 mb-8">
              Our relationship director will confirm your visit for{" "}
              <strong className="text-[#dcb87c]">{slot}</strong> shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="border border-[#c69b57] bg-[#c69b57] text-[#3f3b33] px-8 py-3 text-xs uppercase tracking-[0.22em] font-semibold"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#dcb87c] block mb-2">
              Private Viewing · Sector 126, Mohali
            </span>
            <h3 className="mrq-display text-3xl sm:text-4xl mb-2">
              Book a Site Visit
            </h3>
            <p className="text-xs text-white/70 mb-6">
              Experience the residences, clubhouse pavilion, and podium gardens
              in person.
            </p>

            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-white/65 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent border-b border-white/25 py-2 text-sm text-white focus:outline-none focus:border-[#c69b57]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-white/65 mb-1">
                  Phone *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-transparent border-b border-white/25 py-2 text-sm text-white focus:outline-none focus:border-[#c69b57]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-white/65 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent border-b border-white/25 py-2 text-sm text-white focus:outline-none focus:border-[#c69b57]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-white/65 mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full bg-transparent border-b border-white/25 py-2 text-sm text-white focus:outline-none focus:border-[#c69b57]"
                />
              </div>
            </div>

            <div className="mb-6">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-white/65 mb-2">
                Preferred Time Slot
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {TIME_SLOTS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSlot(t)}
                    className={`border py-2 text-[11px] tracking-wider transition-colors ${
                      slot === t
                        ? "border-[#c69b57] bg-[#c69b57]/20 text-[#dcb87c]"
                        : "border-white/20 text-white/80 hover:border-[#c69b57]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="text-xs text-red-300 mb-3">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full border border-[#c69b57] bg-[#c69b57] text-[#3f3b33] py-3.5 text-xs font-semibold uppercase tracking-[0.24em] hover:bg-transparent hover:text-white transition-colors"
            >
              {submitting ? "Scheduling..." : "Confirm Private Viewing"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

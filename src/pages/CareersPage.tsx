import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Upload, X } from "lucide-react";
import { PageHero } from "../components/PageHero";

const BENEFITS = [
  "Competitive Salary",
  "Health Insurance",
  "Performance Bonuses",
  "Professional Development",
  "Work-Life Balance",
  "Growth Opportunities",
];

export function CareersPage() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "General Application",
    note: "",
    resumeName: "",
    resumeContentBase64: "",
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      setForm((prev) => ({
        ...prev,
        resumeName: file.name.replace(/[^a-zA-Z0-9.-]/g, ""),
        resumeContentBase64: base64,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError("Please fill all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/s2s/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: "Gillco Careers- Resume",
          name: form.name,
          email: form.email,
          phone: form.phone,
          position: form.position,
          body: form.note,
          emailAttachments: form.resumeName
            ? [
                {
                  fileName: form.resumeName,
                  content: form.resumeContentBase64,
                },
              ]
            : [],
        }),
      });
      if (!res.ok) throw new Error("Failed to submit");
      setModalOpen(false);
      navigate("/thankyou", { state: { project: "Careers Application" } });
    } catch {
      setError("Failed to submit application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="v13-careers-page">
      <PageHero
        title="Careers"
        subtitle="Join Our Team"
        backgroundImage="/assets/industrial-park.jpg"
      />

      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-body text-xs tracking-[0.2em] uppercase text-[#C4A265] mb-4 block">
                Work With Us
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#0A0A0A] mb-6">
                Build Your Career at Gillco
              </h2>
              <div className="w-16 h-0.5 bg-[#C4A265] mb-8" />
              <p className="font-body text-base text-[#4A4A4A] leading-relaxed mb-6">
                At Gillco Group, we believe our people are our greatest asset.
                We&apos;re always looking for talented individuals who share our
                passion for excellence and our commitment to building
                communities.
              </p>
              <p className="font-body text-base text-[#4A4A4A] leading-relaxed mb-8">
                Join Punjab&apos;s leading real estate developer and be part of a
                legacy that builds dreams.
              </p>

              <h3 className="font-display text-xl text-[#0A0A0A] mb-4">
                Why Join Us?
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {BENEFITS.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#C4A265]" />
                    <span className="font-body text-sm text-[#4A4A4A]">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <img
                src="/assets/parkhills.jpg"
                alt="Gillco Team"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center bg-white p-10 border border-gray-100">
            <p className="font-body text-[#4A4A4A] mb-8 max-w-2xl mx-auto">
              We&apos;re always looking for exceptional talent. Send us your
              resume and we&apos;ll keep you in mind for future opportunities.
            </p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-3 bg-[#0A4F3B] text-white px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-[#0d6b4f] transition-colors"
            >
              Submit Your Resume <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-[500] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-5 bg-[#0A4F3B] text-white">
              <h3 className="font-display text-2xl font-light">
                Apply to Gillco Group
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close careers modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#4A4A4A] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4A4A4A] mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4A4A4A] mb-1">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#4A4A4A] mb-1">
                  Department / Role
                </label>
                <input
                  type="text"
                  value={form.position}
                  onChange={(e) =>
                    setForm({ ...form, position: e.target.value })
                  }
                  className="w-full border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#4A4A4A] mb-1">
                  Resume (PDF / DOC)
                </label>
                <label className="flex items-center gap-3 border border-dashed border-[#C4A265] px-4 py-3 text-sm text-[#4A4A4A] hover:bg-[#f8f6f2] transition-colors">
                  <Upload size={16} className="text-[#C4A265]" />
                  <span>
                    {form.resumeName || "Choose resume file (optional)"}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              {error && <p className="text-xs text-red-600">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#0A4F3B] hover:bg-[#0d6b4f] text-white text-xs uppercase tracking-[0.2em] py-3.5 transition-colors disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Application"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

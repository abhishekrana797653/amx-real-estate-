import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RefreshCw, X } from "lucide-react";

function generateCaptcha() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export function EnquiryModal({
  open,
  onClose,
  projectName,
}: {
  open: boolean;
  onClose: () => void;
  projectName: string;
}) {
  const navigate = useNavigate();
  const [captcha, setCaptcha] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    city: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = "Name is required";
    if (!form.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Invalid email format";
    }
    if (!form.phone.trim()) nextErrors.phone = "Phone is required";
    if (captchaInput.trim().toUpperCase() !== captcha) {
      nextErrors.captcha = "Invalid captcha";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const leadSource =
        new URLSearchParams(window.location.search).get("utm_source") ||
        "website";
      const response = await fetch("/s2s/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          project: projectName,
          subject: `${projectName}-Lead`,
          leadSource,
          date: new Date().toLocaleDateString("en-GB"),
        }),
      });
      if (!response.ok) throw new Error("Submission failed");
      onClose();
      navigate("/thankyou", { state: { project: projectName } });
    } catch {
      setErrors({ submit: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[500] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-[#0A4F3B] text-white">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C4A265] block">
              Project Enquiry
            </span>
            <h3 className="font-display text-2xl font-light">{projectName}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-white/80 hover:text-white p-1"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block mb-1.5 text-xs uppercase tracking-wider text-[#4A4A4A]">
                Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                placeholder="Your full name"
              />
              {errors.name && (
                <p className="text-xs text-red-600 mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block mb-1.5 text-xs uppercase tracking-wider text-[#4A4A4A]">
                Email *
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="text-xs text-red-600 mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block mb-1.5 text-xs uppercase tracking-wider text-[#4A4A4A]">
                Phone *
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                placeholder="+91 98765 43210"
              />
              {errors.phone && (
                <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="block mb-1.5 text-xs uppercase tracking-wider text-[#4A4A4A]">
                City
              </label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                placeholder="Mohali / Chandigarh"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1.5 text-xs uppercase tracking-wider text-[#4A4A4A]">
              Verification Captcha *
            </label>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 bg-[#f8f6f2] border border-[#C4A265]/40 font-mono tracking-[0.3em] text-sm font-semibold text-[#0A4F3B] select-none">
                {captcha}
              </div>
              <button
                type="button"
                onClick={() => setCaptcha(generateCaptcha())}
                className="p-2 text-[#4A4A4A] hover:text-[#0A4F3B]"
                aria-label="Refresh captcha"
              >
                <RefreshCw size={16} />
              </button>
              <input
                type="text"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
                className="flex-1 border border-gray-200 px-3.5 py-2 text-sm focus:outline-none focus:border-[#0A4F3B]"
                placeholder="Enter code"
              />
            </div>
            {errors.captcha && (
              <p className="text-xs text-red-600 mt-1">{errors.captcha}</p>
            )}
          </div>

          {errors.submit && (
            <p className="text-sm text-red-600">{errors.submit}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#0A4F3B] hover:bg-[#0d6b4f] text-white text-xs uppercase tracking-[0.2em] py-4 transition-colors disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Enquiry"}
          </button>
        </form>
      </div>
    </div>
  );
}

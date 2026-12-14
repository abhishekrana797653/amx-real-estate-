import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, Mail, MapPin, Phone, RefreshCw } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { PROJECTS_LIST } from "../data/projects";

function makeCaptcha() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export function ContactPage() {
  const navigate = useNavigate();
  const [captcha, setCaptcha] = useState(makeCaptcha);
  const [captchaInput, setCaptchaInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    project: "General Enquiry",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) {
      next.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Invalid email format";
    }
    if (!form.phone.trim()) next.phone = "Phone is required";
    if (captchaInput.trim().toUpperCase() !== captcha) {
      next.captcha = "Invalid captcha";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      const leadSource =
        new URLSearchParams(window.location.search).get("utm_source") ||
        "contact_page";
      const res = await fetch("/s2s/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          subject: `${form.project}-Lead`,
          leadSource,
          date: new Date().toLocaleDateString("en-GB"),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      navigate("/thankyou", { state: { project: form.project } });
    } catch {
      setErrors({ submit: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="v13-contact-page">
      <PageHero
        title="Contact Us"
        subtitle="Get In Touch"
        backgroundImage="/assets/hero-skyline.jpg"
      />

      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="font-body text-xs tracking-[0.2em] uppercase text-[#C4A265] mb-4 block">
                Reach Out
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#0A0A0A] mb-6">
                We&apos;d Love to Hear From You
              </h2>
              <div className="w-16 h-0.5 bg-[#C4A265] mb-8" />
              <p className="font-body text-base text-[#4A4A4A] leading-relaxed mb-12">
                Whether you&apos;re looking for your dream home, a commercial
                space, or have questions about our projects, our team is here to
                help.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#C4A265]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#C4A265]" size={20} />
                  </div>
                  <div>
                    <h4 className="font-display text-xl text-[#0A0A0A] mb-1">
                      Head Office
                    </h4>
                    <p className="text-sm text-[#4A4A4A]">
                      GILLCO DEVELOPERS AND BUILDERS PRIVATE LIMITED, SCO 53-54,
                      Sector-127, Gillco Valley, Kharar, Mohali, Punjab 140301
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#C4A265]/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#C4A265]" size={20} />
                  </div>
                  <div>
                    <h4 className="font-display text-xl text-[#0A0A0A] mb-1">
                      Telephone
                    </h4>
                    <a
                      href="tel:+917529019797"
                      className="text-sm text-[#4A4A4A] hover:text-[#0A4F3B]"
                    >
                      +91 75290 19797
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#C4A265]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#C4A265]" size={20} />
                  </div>
                  <div>
                    <h4 className="font-display text-xl text-[#0A0A0A] mb-1">
                      Email
                    </h4>
                    <a
                      href="mailto:helpdesk@gillcogroup.com"
                      className="text-sm text-[#4A4A4A] hover:text-[#0A4F3B]"
                    >
                      helpdesk@gillcogroup.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#C4A265]/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="text-[#C4A265]" size={20} />
                  </div>
                  <div>
                    <h4 className="font-display text-xl text-[#0A0A0A] mb-1">
                      Business Hours
                    </h4>
                    <p className="text-sm text-[#4A4A4A]">
                      Monday – Saturday: 9:00 AM – 6:00 PM | Sunday: By
                      Appointment
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#f8f6f2] p-8 lg:p-10 border border-[#C4A265]/20">
              <h3 className="font-display text-3xl text-[#0A0A0A] mb-6">
                Send Us a Message
              </h3>
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                data-testid="v13-contact-form"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4A4A4A] mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full bg-white border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4A4A4A] mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full bg-white border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4A4A4A] mb-1.5">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="w-full bg-white border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4A4A4A] mb-1.5">
                      City
                    </label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) =>
                        setForm({ ...form, city: e.target.value })
                      }
                      className="w-full bg-white border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4A4A4A] mb-1.5">
                    Interested Project
                  </label>
                  <select
                    value={form.project}
                    onChange={(e) =>
                      setForm({ ...form, project: e.target.value })
                    }
                    className="w-full bg-white border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                  >
                    <option value="General Enquiry">General Enquiry</option>
                    {PROJECTS_LIST.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4A4A4A] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full bg-white border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A4F3B]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4A4A4A] mb-1.5">
                    Verification Captcha *
                  </label>
                  <div className="flex items-center gap-3">
                    <div className="px-4 py-2 bg-white border border-[#C4A265]/50 font-mono tracking-[0.25em] text-sm font-semibold text-[#0A4F3B] select-none">
                      {captcha}
                    </div>
                    <button
                      type="button"
                      onClick={() => setCaptcha(makeCaptcha())}
                      aria-label="Refresh captcha"
                      className="p-2 text-[#4A4A4A] hover:text-[#0A4F3B]"
                    >
                      <RefreshCw size={16} />
                    </button>
                    <input
                      type="text"
                      value={captchaInput}
                      onChange={(e) => setCaptchaInput(e.target.value)}
                      placeholder="Enter code"
                      className="flex-1 bg-white border border-gray-200 px-3.5 py-2 text-sm focus:outline-none focus:border-[#0A4F3B]"
                    />
                  </div>
                  {errors.captcha && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.captcha}
                    </p>
                  )}
                </div>

                {errors.submit && (
                  <p className="text-xs text-red-600">{errors.submit}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#0A4F3B] hover:bg-[#0d6b4f] text-white text-xs uppercase tracking-[0.2em] py-4 transition-colors disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Submit Enquiry"}
                </button>
              </form>
            </div>
          </div>

          <div className="mt-16 h-[380px] border border-gray-200 overflow-hidden">
            <iframe
              title="Gillco Group Head Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3429.146907052943!2d76.6570703!3d30.7423747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fef58b22a65dd%3A0x7796aaf1a413402d!2sGillco%20Group!5e0!3m2!1sen!2sin!4v1780648691309!5m2!1sen!2sin"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

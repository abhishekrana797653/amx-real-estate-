import { Link, useLocation } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";

export function ThankYouPage() {
  const location = useLocation();
  const project = (location.state as { project?: string } | null)?.project;

  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-[#f8f6f2] px-6 py-24">
      <div className="max-w-xl w-full bg-white p-10 md:p-14 text-center shadow-lg border border-[#C4A265]/25">
        <CheckCircle2 size={52} className="text-[#0A4F3B] mx-auto mb-6" />
        <span className="text-[11px] uppercase tracking-[0.3em] text-[#C4A265] block mb-3">
          Submission Confirmed
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-[#0A0A0A] mb-4">
          Thank You
        </h1>
        <div className="w-14 h-[2px] bg-[#C4A265] mx-auto mb-6" />
        <p className="text-sm text-[#4A4A4A] leading-relaxed mb-8">
          We have received your{" "}
          {project ? (
            <strong className="text-[#0A0A0A]">{project}</strong>
          ) : (
            "enquiry"
          )}{" "}
          submission. A representative from Gillco Group will reach out to you
          shortly.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-3 bg-[#0A4F3B] text-white tracking-[0.2em] uppercase text-xs px-8 py-4 hover:bg-[#0d6b4f] transition-colors"
        >
          Back to Home <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

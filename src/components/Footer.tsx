import { useRef } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

export function Footer() {
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--sx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--sy", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      className="relative"
      style={{
        background:
          "radial-gradient(600px circle at var(--sx, 50%) var(--sy, 50%), rgba(196, 162, 101, 0.08), transparent 60%)",
      }}
    >
      <footer className="footer" data-testid="v13-footer">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            <Reveal delay={0}>
              <div>
                <img
                  className="h-14 sm:h-16 object-contain"
                  src="/gillco-logo-white.svg"
                  alt="Gillco Group"
                />
                <p className="footer-text mt-6">
                  With over 25 years of excellence, Gillco Group stands as
                  Punjab&apos;s leading luxury real estate developer. We Build
                  Dreams.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <h4 className="footer-title">Quick Links</h4>
                <nav>
                  <Link to="/about" className="footer-link">
                    About Us
                  </Link>
                  <Link to="/projects" className="footer-link">
                    Projects
                  </Link>
                  <Link to="/spotlight" className="footer-link">
                    Spotlight
                  </Link>
                  <Link to="/careers" className="footer-link">
                    Careers
                  </Link>
                  <Link to="/contact" className="footer-link">
                    Contact
                  </Link>
                </nav>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div>
                <h4 className="footer-title">Projects</h4>
                <nav>
                  <Link to="/projects/residential" className="footer-link">
                    Residential
                  </Link>
                  <Link to="/projects/industrial" className="footer-link">
                    Industrial
                  </Link>
                </nav>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div>
                <h4 className="footer-title">Contact Us</h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={18}
                      className="text-[#C4A265] mt-1 flex-shrink-0"
                    />
                    <a
                      href="https://maps.google.com/?q=Gillco+Group+SCO+53-54+Sector-127+Gillco+Valley+Kharar+Mohali"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-text !max-w-none hover:text-[#C4A265] transition-colors"
                    >
                      GILLCO DEVELOPERS AND BUILDERS PRIVATE LIMITED, SCO 53-54,
                      Sector-127, Kharar, Mohali
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone
                      size={18}
                      className="text-[#C4A265] flex-shrink-0"
                    />
                    <a href="tel:+917529019797" className="footer-link !p-0">
                      +91 75290 19797
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={18} className="text-[#C4A265] flex-shrink-0" />
                    <a
                      href="mailto:helpdesk@gillcogroup.com"
                      className="footer-link !p-0"
                    >
                      helpdesk@gillcogroup.com
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="footer-divider" />

          <div className="footer-bottom">
            <p className="footer-copyright">
              © {new Date().getFullYear()} GILLCO DEVELOPERS AND BUILDERS PRIVATE
              LIMITED. All Rights Reserved.
            </p>
            <div className="flex gap-2">
              <a
                href="https://mindspan.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-copyright hover:text-[#C4A265] transition-colors"
              >
                Crafted By Mindspan &nbsp;|
              </a>
              <a
                href="http://www.maxreach.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-copyright hover:text-[#C4A265] transition-colors"
              >
                MaxReach
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, X } from "lucide-react";
import { NAV_ITEMS } from "../data/navigation";
import { Magnetic } from "./CustomCursor";

export function Navbar({ isHomePage = false }: { isHomePage?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const useDarkNavText = !isHomePage || scrolled;

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          useDarkNavText
            ? "bg-white/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
        data-testid="v13-navigation"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <div data-testid="v13-nav-logo">
              <Link to="/" aria-label="Go to Home">
                <img
                  className="h-12 sm:h-14 object-contain"
                  src={
                    useDarkNavText
                      ? "/gillco-logo-original.svg"
                      : "/gillco-logo-white.svg"
                  }
                  alt="Gillco Group"
                />
              </Link>
            </div>

            <Magnetic>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="p-2 group"
                aria-label="Open navigation menu"
                data-testid="v13-hamburger-btn"
              >
                <div className="flex flex-col gap-[6px]">
                  <span
                    className={`block w-7 h-[2px] transition-all duration-300 group-hover:bg-[#C4A265] group-hover:w-5 ${
                      useDarkNavText ? "bg-[#0A0A0A]" : "bg-white"
                    }`}
                  />
                  <span
                    className={`block w-5 h-[2px] transition-all duration-300 group-hover:bg-[#C4A265] group-hover:w-7 ${
                      useDarkNavText ? "bg-[#0A0A0A]" : "bg-white"
                    }`}
                  />
                  <span
                    className={`block w-7 h-[2px] transition-all duration-300 group-hover:bg-[#C4A265] group-hover:w-5 ${
                      useDarkNavText ? "bg-[#0A0A0A]" : "bg-white"
                    }`}
                  />
                </div>
              </button>
            </Magnetic>
          </div>
        </div>
      </nav>

      {/* Fullscreen Editorial Overlay Menu */}
      <div
        className={`fixed inset-0 z-[200] transition-all duration-700 ${
          menuOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 bg-white transition-opacity duration-500 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`relative z-10 h-full flex flex-col transition-all duration-700 overflow-y-auto ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex items-center justify-between px-6 md:px-12 lg:px-20 h-20 lg:h-24 shrink-0">
            <Link to="/" aria-label="Go to Home" onClick={() => setMenuOpen(false)}>
              <img
                className="h-12 sm:h-14 object-contain"
                src="/gillco-logo-original.svg"
                alt="Gillco Group"
              />
            </Link>
            <Magnetic>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="w-12 h-12 rounded-full border border-[#0A0A0A]/15 hover:border-[#C4A265] flex items-center justify-center transition-all duration-300"
                aria-label="Close menu"
                data-testid="v13-close-menu"
              >
                <X size={18} className="text-[#0A0A0A]" />
              </button>
            </Magnetic>
          </div>

          <div className="flex-1 flex items-center justify-center py-8">
            <div className="text-center space-y-1 max-w-lg w-full px-6">
              {NAV_ITEMS.map((item, idx) => {
                const isExpanded = openDropdown === item.label;
                return (
                  <div
                    key={item.label}
                    style={{
                      opacity: menuOpen ? 1 : 0,
                      transform: menuOpen ? "translateY(0)" : "translateY(30px)",
                      transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${
                        0.1 + idx * 0.06
                      }s`,
                    }}
                  >
                    <div className="flex items-center justify-center gap-3 py-1">
                      <Link
                        to={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="font-display block text-3xl md:text-4xl lg:text-5xl font-light text-[#1a1a1a] hover:text-[#0A4F3B] transition-colors duration-300"
                        data-testid={item.testId}
                      >
                        {item.label}
                      </Link>
                      {item.dropdown && (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenDropdown(isExpanded ? null : item.label)
                          }
                          aria-label={`Toggle ${item.label} submenu`}
                          className="text-[#1a1a1a]/35 hover:text-[#0A4F3B] transition-colors p-1"
                        >
                          <ChevronDown
                            size={20}
                            className={`transition-transform duration-300 ${
                              isExpanded ? "rotate-180 text-[#0A4F3B]" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {item.dropdown && isExpanded && (
                      <div className="py-2 space-y-1.5">
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.href}
                            to={sub.href}
                            onClick={() => setMenuOpen(false)}
                            className="block text-sm uppercase tracking-[0.2em] text-[#4A4A4A] hover:text-[#C4A265] transition-colors py-1"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="px-6 md:px-12 lg:px-20 py-8 flex flex-wrap justify-center gap-8 text-sm text-[#1a1a1a]/45 shrink-0"
            style={{
              opacity: menuOpen ? 1 : 0,
              transition: "opacity 0.5s ease 0.5s",
            }}
          >
            <a
              href="tel:+917529019797"
              className="hover:text-[#0A4F3B] transition-colors"
            >
              +91 75290 19797
            </a>
            <a
              href="mailto:helpdesk@gillcogroup.com"
              className="hover:text-[#0A4F3B] transition-colors"
            >
              helpdesk@gillcogroup.com
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

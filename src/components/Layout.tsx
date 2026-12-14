import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { CurtainReveal } from "./CurtainReveal";
import { CustomCursor } from "./CustomCursor";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";

export function Layout({
  children,
  isHomePage = false,
}: {
  children: ReactNode;
  isHomePage?: boolean;
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={`v13-root min-h-screen ${isHomePage ? "" : "pt-20 lg:pt-24"}`}>
      <CurtainReveal />
      <CustomCursor />
      <ScrollProgressBar />
      <Navbar isHomePage={isHomePage} />
      <main key={pathname}>{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

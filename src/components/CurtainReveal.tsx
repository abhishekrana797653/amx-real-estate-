import { useEffect, useState } from "react";

type Stage = "show" | "fadeLogo" | "open" | "done";

export function CurtainReveal() {
  const [stage, setStage] = useState<Stage>(() => {
    if (typeof window !== "undefined") {
      try {
        if (window.sessionStorage.getItem("v13-intro-shown")) {
          return "done";
        }
      } catch {
        // Ignore storage restrictions
      }
    }
    return "show";
  });

  useEffect(() => {
    if (stage === "done") return;
    const t1 = window.setTimeout(() => setStage("fadeLogo"), 900);
    const t2 = window.setTimeout(() => setStage("open"), 1350);
    const t3 = window.setTimeout(() => {
      setStage("done");
      try {
        window.sessionStorage.setItem("v13-intro-shown", "1");
      } catch {
        // Ignore storage restrictions
      }
    }, 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [stage]);

  if (stage === "done") return null;

  const isOpen = stage === "open";
  const showLogo = stage === "show";

  return (
    <div
      className="fixed inset-0 z-[500] pointer-events-none overflow-hidden"
      data-testid="v13-curtain-reveal"
    >
      <div
        className="absolute inset-x-0 top-0 h-1/2 bg-[#0A4F3B]"
        style={{
          transform: isOpen ? "translateY(-100%)" : "translateY(0)",
          transition: "transform 1.2s cubic-bezier(0.76, 0, 0.24, 1)",
          willChange: "transform",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0A4F3B]"
        style={{
          transform: isOpen ? "translateY(100%)" : "translateY(0)",
          transition: "transform 1.2s cubic-bezier(0.76, 0, 0.24, 1)",
          willChange: "transform",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <img
          src="/gillco-logo-white.svg"
          alt="Gillco Group"
          draggable={false}
          className="w-[240px] sm:w-[300px] lg:w-[360px] h-auto block select-none"
          style={{
            opacity: showLogo ? 1 : 0,
            transition: "opacity 0.5s ease",
          }}
        />
      </div>
    </div>
  );
}

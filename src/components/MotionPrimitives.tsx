import { useEffect, useRef, useState, type ReactNode } from "react";

export function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "scale" | "none";
  className?: string;
}) {
  const [ref, inView] = useInView(0.12);

  let hiddenTransform = "translateY(50px)";
  if (direction === "scale") hiddenTransform = "scale(0.92)";
  if (direction === "none") hiddenTransform = "none";

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView
          ? direction === "scale"
            ? "scale(1)"
            : "translateY(0)"
          : hiddenTransform,
        transition: `opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export function SplitText({
  text,
  delay = 0,
}: {
  text: string;
  delay?: number;
}) {
  const [ref, inView] = useInView(0.15);
  const words = text.split(" ");
  let charIndex = 0;

  return (
    <span ref={ref} className="inline" aria-label={text}>
      {words.map((word, wIdx) => (
        <span
          key={`${word}-${wIdx}`}
          className="inline-block whitespace-nowrap"
          style={{ marginRight: "0.25em" }}
        >
          {word.split("").map((char, cIdx) => {
            const currentDelay = delay + charIndex * 0.04;
            charIndex += 1;
            return (
              <span
                key={`${char}-${cIdx}`}
                className="inline-block"
                style={{
                  transform: inView
                    ? "translateY(0) rotateX(0deg)"
                    : "translateY(105%) rotateX(-80deg)",
                  opacity: inView ? 1 : 0,
                  transition: `all 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${currentDelay}s`,
                  transformOrigin: "center bottom",
                }}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

export function GoldRule({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const [ref, inView] = useInView(0.2);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: inView ? "scaleX(1)" : "scaleX(0)",
        transformOrigin: "left center",
        transition: `transform 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    />
  );
}

export function MilestoneCounter({
  end,
  suffix = "",
}: {
  end: string;
  suffix?: string;
}) {
  const [value, setValue] = useState(0);
  const [ref, inView] = useInView(0.2);

  useEffect(() => {
    if (!inView) return;
    const target = parseInt(end.replace(/,/g, ""), 10);
    const start = Date.now();
    const duration = 2600;
    let rafId = 0;

    const tick = () => {
      const progress = Math.min((Date.now() - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.floor(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, end]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

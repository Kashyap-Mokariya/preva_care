import React, { useEffect, useMemo, useRef, useState } from "react";

type Feature = {
  id: number;
  title: string;
  body: string;
  gradient: string;
};

const FEATURES: Feature[] = [
  {
    id: 1, title: "Seamless Performance",
    body: "Experience buttery-smooth interactions powered by our optimized rendering engine and smart caching.",
    gradient: "bg-[radial-gradient(120%_120%_at_50%_0%,#ff6ba1_0%,#7a4dff_45%,#4f46e5_100%)]",
  },
  {
    id: 2, title: "Smart Suggestions",
    body: "AI-assisted tips anticipate your next action, helping you move faster with fewer taps.",
    gradient: "bg-[radial-gradient(120%_120%_at_50%_0%,#60a5fa_0%,#8b5cf6_50%,#ef4444_100%)]",
  },
  {
    id: 3, title: "Privacy First",
    body: "On-device encryption keeps your data safe. You control what's shared and when.",
    gradient: "bg-[radial-gradient(120%_120%_at_50%_0%,#fda4af_0%,#818cf8_40%,#10b981_100%)]",
  },
  {
    id: 4, title: "Works Everywhere",
    body: "Responsive by design. Enjoy a consistent experience on phones, tablets, and desktops.",
    gradient: "bg-[radial-gradient(120%_120%_at_50%_0%,#34d399_0%,#60a5fa_45%,#9333ea_100%)]",
  },
  {
    id: 5, title: "Battery Friendly",
    body: "Power-aware algorithms adapt to your device to maximize battery life.",
    gradient: "bg-[radial-gradient(120%_120%_at_50%_0%,#fb7185_0%,#a78bfa_45%,#3b82f6_100%)]",
  },
];

function useScrollFeatureSync({ wrapperRef, count }: { wrapperRef: React.RefObject<HTMLDivElement | null>, count: number }): [number, React.Dispatch<React.SetStateAction<number>>] {
  const [active, setActive] = useState<number>(0);

  useEffect(() => {
    const onScroll = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const rect = wrapper.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(Math.max(-rect.top / vh, 0), count);
      const idx = Math.min(Math.floor(progress), count - 1);
      setActive(idx);
    };

    const onResize = () => onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [wrapperRef, count]);

  return [active, setActive];
}

function PhoneMock({ gradient }: { gradient: string }) {
  return (
    <div className="relative mx-auto h-[620px] xl:h-[620px] lg:h-[470px] md:h-[520px] sm:h-[220px] w-[320px] sm:w-[320px] md:w-[320px] lg:w-[260px] xl:w-[320px] select-none">
      <div className="absolute inset-0 rounded-[44px] bg-neutral-900 shadow-[0_0_0_2px_rgba(0,0,0,0.6),0_20px_60px_rgba(0,0,0,0.35)]" />
      <div className={`absolute inset-[6px] rounded-[38px] overflow-hidden ${gradient}`}>
        <div className="absolute inset-0 opacity-80" />
      </div>
      <div className="absolute left-1/2 top-2 h-5 w-24 sm:w-32 md:w-36 -translate-x-1/2 rounded-b-2xl bg-neutral-900" />
      <div className="absolute bottom-2 left-1/2 h-2 w-2/3 -translate-x-1/2 rounded-full bg-white/10" />
    </div>
  );
}

function FeatureList({ features, active, onSelect }: { features: Feature[], active: number, onSelect: (i: number) => void }) {
  return (
    <ul className="space-y-6">
      {features.map((f, i) => (
        <li
          key={f.id}
          className="group flex items-start gap-4 cursor-pointer"
          onClick={() => onSelect(i)}
        >
          <span
            className={`mt-1 h-8 w-1 rounded-full transition-all ${active === i ? "bg-blue-500" : "bg-neutral-300 dark:bg-neutral-700"
              }`}
          />
          <div>
            <div
              className={`text-sm sm:text-base font-medium transition-colors ${active === i ? "text-blue-600" : "text-neutral-700 dark:text-neutral-200"
                }`}
            >
              Feature {i + 1} : {f.title}
            </div>
            <div className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
              {f.body}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [active] = useScrollFeatureSync({
    wrapperRef,
    count: FEATURES.length,
  });

  const wrapperHeight = useMemo(
    () => `calc(${FEATURES.length + 1} * 100vh)`,
    []
  );

  const goTo = (idx: number) => {
    const clamped = Math.max(0, Math.min(FEATURES.length - 1, idx));
    const top =
      window.scrollY +
      (wrapperRef.current?.getBoundingClientRect().top ?? 0) +
      clamped * window.innerHeight +
      1;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const onPrev = () => goTo(active - 1);
  const onNext = () => goTo(active + 1);

  return (
    <div className="bg-white text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100">
      {/* Intro: Full screen */}
      <section className="flex flex-col justify-center items-center min-h-screen w-full mx-auto max-w-5xl px-6">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-center">Product Highlights</h1>
        <p className="mt-4 max-w-2xl text-neutral-600 dark:text-neutral-400 text-center">
          Scroll down to explore features. The showcase below becomes sticky and
          auto-advances each feature as you continue scrolling. You can also
          click items or use the arrows.
        </p>
      </section>

      {/* Sticky Feature Showcase: Full screen per feature */}
      <section ref={wrapperRef} style={{ height: wrapperHeight }}>
        <div className="sticky top-0 h-screen w-full">
          <div className="mx-auto h-full max-w-7xl grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6 sm:gap-10 px-2 sm:px-6">
            {/* Left: Copy + Arrows */}
            <div className="order-2 md:order-1 flex flex-col justify-center items-start md:items-start px-2 sm:px-0">
              <div className="text-sm font-semibold text-blue-600 mb-2">Feature No. {active + 1} -</div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mb-2">
                {FEATURES[active].title}
              </h2>
              <p className="max-w-md text-neutral-600 dark:text-neutral-300 mb-6">
                {FEATURES[active].body}
              </p>

              <div className="flex items-center gap-4">
                <button
                  onClick={onPrev}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-700 shadow-sm transition active:scale-95 disabled:opacity-40 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
                  disabled={active === 0}
                  aria-label="Previous feature"
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <button
                  onClick={onNext}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-700 shadow-sm transition active:scale-95 disabled:opacity-40 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
                  disabled={active === FEATURES.length - 1}
                  aria-label="Next feature"
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                </button>
              </div>
            </div>

            {/* Center: Phone */}
            <div className="order-1 md:order-2 flex items-center justify-center">
              <PhoneMock gradient={FEATURES[active].gradient} />
            </div>

            {/* Right: Feature list (clickable) */}
            <div className="order-3 px-2 sm:px-0">
              <div className="mb-4 text-lg font-semibold">Feature Showcase</div>
              <FeatureList
                features={FEATURES}
                active={active}
                onSelect={(i) => goTo(i)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Outro: Full screen */}
      <section className="flex flex-col justify-center items-center min-h-screen w-full mx-auto max-w-5xl px-6">
        <h3 className="text-2xl sm:text-3xl font-bold text-center">That's a wrap</h3>
        <p className="mt-4 max-w-2xl text-neutral-600 dark:text-neutral-400 text-center">
          After the fifth feature, the sticky section unpins and the page
          continues to scroll normally. Replace the copy and gradients with your
          real product content or images.
        </p>
      </section>
    </div>
  );
}

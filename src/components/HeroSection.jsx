import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MdArrowForward, MdChevronLeft, MdChevronRight } from "react-icons/md";
import boyWaterCart    from "assets/img/photos/boy-water-cart.jpg";
import childrenWashing from "assets/img/photos/children-washing.jpg";
import girlSmiling     from "assets/img/photos/girl-smiling.jpg";
import girlWaterBarrel from "assets/img/photos/girl-water-barrel.jpg";
import shelterFlag     from "assets/img/photos/shelter-flag.jpg";

// The text covers the left half in English and the right half in Arabic, so each
// direction uses photos whose people are on the other side. `position` picks the
// part to keep on narrow screens; `zoom` moves a centred person away from the text.
const SHELTER = { src: shelterFlag, altKey: "hero.slide_shelter_alt", position: "62% 40%" };
const SLIDES_BY_DIR = {
  ltr: [
    { src: girlSmiling,     altKey: "hero.slide_girl_smiling_alt", position: "78% 30%" },
    { src: girlWaterBarrel, altKey: "hero.slide_girl_barrel_alt",  position: "42% 20%", zoom: true },
    SHELTER,
  ],
  rtl: [
    { src: boyWaterCart,    altKey: "hero.slide_boy_cart_alt", position: "8% 20%" },
    { src: childrenWashing, altKey: "hero.slide_children_alt", position: "40% 60%" },
    SHELTER,
  ],
};
const INTERVAL_MS = 7000;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const HeroSection = () => {
  const { t, i18n } = useTranslation();
  const SLIDES = SLIDES_BY_DIR[i18n.dir()];
  const [index, setIndex]   = useState(0);
  const [paused, setPaused] = useState(prefersReducedMotion());

  const go = useCallback((i) => setIndex((i + SLIDES.length) % SLIDES.length), [SLIDES.length]);
  const next = () => go(index + 1);
  const prev = () => go(index - 1);

  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(() => go(index + 1), INTERVAL_MS);
    return () => clearTimeout(id);
  }, [index, paused, go]);

  return (
    <section
      className="relative isolate h-[88vh] min-h-[580px] max-h-[720px] lg:h-[72vh] lg:min-h-[480px] lg:max-h-[640px] overflow-hidden bg-ink-900"
      aria-roledescription="carousel"
      aria-label={t("hero.carousel_label")}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(prefersReducedMotion())}
    >
      {/* ── Slides ── */}
      {SLIDES.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt={t(s.altKey)}
          aria-hidden={i !== index}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${s.zoom ? "lg:origin-top-left lg:scale-[1.35]" : ""} ${i === index ? "opacity-100" : "opacity-0"}`}
          style={{ objectPosition: s.position }}
          loading={i === 0 ? "eager" : "lazy"}
        />
      ))}

      {/* Overlays keep the text readable on any photo */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-black/85 via-black/55 to-black/10 hidden lg:block" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/90 via-black/60 to-transparent lg:h-40 lg:from-black/60 lg:via-transparent" />

      {/* ── Copy ── */}
      <div className="relative z-10 mx-auto flex h-full max-w-6xl items-end px-6 pb-24 lg:items-center lg:pb-14">
        <div className="max-w-xl text-white" style={{ animation: "fadeUp 0.8s ease both" }}>
          <p className="text-sm font-semibold text-white/85 sm:text-base">{t("hero.tagline")}</p>

          <h1 className="mt-3 font-display text-[2rem] max-[389px]:text-[1.6rem] font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-[clamp(2.5rem,6.2vh,3.75rem)] lg:leading-[1.1]">
            {t("hero.title")}
          </h1>

          <span className="mt-4 block h-[3px] lg:mt-6 w-20 rounded-full bg-brand-bright" />

          <p className="mt-4 text-base leading-snug text-white/90 lg:mt-6 lg:leading-relaxed sm:text-lg">
            {t("hero.subtitle_line1")}
            <br />
            {t("hero.subtitle_line2")}
          </p>

          <Link
            to="/#help"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent-500 lg:mt-8 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/30 transition-all duration-200 ease-in-out hover:bg-accent-600 sm:text-base"
          >
            {t("hero.cta")} <MdArrowForward className="h-5 w-5 rtl:rotate-180" />
          </Link>
        </div>
      </div>

      {/* ── Handwritten quote ── */}
      <figure className="pointer-events-none absolute bottom-[22%] end-[6%] z-10 hidden -rotate-6 text-white lg:block">
        <blockquote className="max-w-[15rem] font-script text-[2rem] font-semibold leading-snug text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
          “{t("hero.quote")}”
        </blockquote>
        <span className="mt-2 block h-px w-24 bg-white/70" />
      </figure>

      {/* ── Controls ── */}
      <button
        type="button"
        onClick={prev}
        aria-label={t("hero.prev_slide")}
        className="absolute bottom-6 start-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 text-white transition-colors duration-200 hover:bg-white/15 sm:start-10"
      >
        <MdChevronLeft className="h-6 w-6 rtl:rotate-180" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label={t("hero.next_slide")}
        className="absolute bottom-6 end-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 text-white transition-colors duration-200 hover:bg-white/15 sm:end-10"
      >
        <MdChevronRight className="h-6 w-6 rtl:rotate-180" />
      </button>

      <p className="absolute bottom-3 left-1/2 z-20 w-[calc(100%-9.5rem)] -translate-x-1/2 text-balance text-center text-sm font-medium leading-5 text-white max-[359px]:text-xs sm:bottom-4">
        {t("hero.photo_caption")}
      </p>

      <div className="absolute bottom-16 left-1/2 sm:bottom-12 z-20 flex -translate-x-1/2 items-center gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => go(i)}
            aria-label={t("hero.go_to_slide", { n: i + 1 })}
            aria-current={i === index}
            className={`h-2 rounded-full border border-white/80 transition-all duration-300 ${i === index ? "w-8 bg-white" : "w-5 bg-transparent hover:bg-white/30"}`}
          />
        ))}
      </div>

      {/* Red progress line for the current slide */}
      <div className="absolute bottom-0 start-0 z-20 h-[3px] w-full bg-white/10">
        <div
          key={`${index}-${paused}`}
          className="h-full bg-brand-bright"
          style={paused ? { width: "18%" } : { animation: `heroProgress ${INTERVAL_MS}ms linear both` }}
        />
      </div>
    </section>
  );
};

export default HeroSection;

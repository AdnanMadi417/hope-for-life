import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MdArrowBack } from "react-icons/md";
import emblem from "assets/logo/emblem.svg";

/** One row of tatreez cross-stitch, the motif from the emblem. Decorative only. */
const TatreezRow = () => (
  <svg viewBox="0 0 120 12" className="h-4 w-40" aria-hidden="true">
    {Array.from({ length: 10 }).map((_, i) => (
      <g key={i} transform={`translate(${i * 12} 0)`} className={i % 2 ? "fill-brand-500" : "fill-accent-500"}>
        <rect x="4" y="0" width="4" height="4" />
        <rect x="0" y="4" width="4" height="4" />
        <rect x="8" y="4" width="4" height="4" />
        <rect x="4" y="8" width="4" height="4" />
      </g>
    ))}
  </svg>
);

/** Branded "page not found" screen, shown inside the public layout. */
const NotFound = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-mist-100">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-16 text-center sm:py-24">
        <p
          className="flex items-center justify-center gap-2 font-display text-[7rem] font-extrabold leading-none text-brand-500 sm:gap-4 sm:text-[11rem]"
          aria-label="404"
        >
          <span aria-hidden="true">4</span>
          <span
            aria-hidden="true"
            className="flex h-[6.5rem] w-[6.5rem] items-center justify-center rounded-full border-[10px] border-brand-500 bg-white sm:h-[10rem] sm:w-[10rem] sm:border-[16px]"
          >
            <img src={emblem} alt="" className="h-3/5 w-3/5 object-contain" />
          </span>
          <span aria-hidden="true">4</span>
        </p>

        <div className="mt-8">
          <TatreezRow />
        </div>

        <h1 className="mt-8 font-display text-3xl font-bold leading-tight text-ink-900 sm:text-4xl">
          {t("notFound.title")}
        </h1>
        <p className="mt-4 max-w-xl text-base text-ink-600 sm:text-lg">{t("notFound.body")}</p>

        <Link
          to="/"
          className="mt-10 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand-500 px-8 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          <MdArrowBack className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          {t("notFound.home")}
        </Link>
      </div>
    </section>
  );
};

export default NotFound;

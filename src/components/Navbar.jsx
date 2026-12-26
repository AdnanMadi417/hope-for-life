import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { setLanguage } from "i18n";
import { MdMenu, MdClose } from "react-icons/md";
import logo from "assets/logo/logo.svg";

const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "ar", label: "العربية" },
];

/** Inline "EN | العربية" switch. */
const LanguageToggle = () => {
  const { t, i18n } = useTranslation();
  const switchTo = (code) => setLanguage(code);
  return (
    <div className="flex items-center gap-1.5 text-xs" role="group" aria-label={t("nav.language")}>
      {LANGUAGES.map((lang, i) => {
        const active = i18n.language?.startsWith(lang.code);
        return (
          <React.Fragment key={lang.code}>
            {i > 0 && <span aria-hidden="true" className="text-ink-300">|</span>}
            <button
              type="button"
              lang={lang.code}
              onClick={() => switchTo(lang.code)}
              aria-pressed={active}
              className={`rounded px-1 py-0.5 transition-colors duration-150 ${
                active ? "font-semibold text-ink-900" : "font-medium text-ink-400 hover:text-ink-700"
              }`}
            >
              {lang.label}
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
};

const Navbar = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => { setMenuOpen(false); }, [location.key]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const LINKS = [
    { to: "/#needs", label: t("nav.needs") },
    { to: "/#story", label: t("nav.about") },
  ];
  const linkClass = "text-sm font-medium text-ink-700 transition-colors duration-150 hover:text-brand-500";

  // The header's one call to action, visible at every screen size.
  const donateButton = (
    <Link
      to="/#help"
      className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full bg-accent-500 px-5 text-sm max-[389px]:px-3 sm:px-6 font-semibold text-white transition-colors duration-150 hover:bg-accent-600"
    >
      {t("nav.donate")}
    </Link>
  );

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-100 bg-white">
      <div className="mx-auto flex h-24 max-w-6xl items-center justify-between gap-6 px-6 max-[389px]:gap-2 max-[389px]:px-4">
        <Link to="/" className="shrink-0" aria-label="Hope for Life">
          <img src={logo} alt="Hope for Life" className="h-9 w-auto max-[389px]:h-8 sm:h-11 object-contain" />
        </Link>

        {/* Desktop */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-8" aria-label={t("common.main_navigation")}>
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className={linkClass}>{l.label}</Link>
          ))}
          <LanguageToggle />
          {donateButton}
        </nav>

        <div className="flex items-center gap-2 max-[389px]:gap-0 lg:hidden">
          {donateButton}

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-slate-100 lg:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={t("common.toggle_menu")}
          aria-expanded={menuOpen}
          aria-controls="public-mobile-menu"
        >
          {menuOpen ? <MdClose className="h-6 w-6" /> : <MdMenu className="h-6 w-6" />}
        </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="public-mobile-menu"
        className={`absolute inset-x-0 top-full grid border-t border-slate-100 bg-white shadow-lg transition-all duration-200 ease-in-out lg:hidden ${
          menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr] border-transparent shadow-none"
        }`}
      >
        <div className={`overflow-hidden ${menuOpen ? "" : "invisible"}`}>
          <nav className="flex flex-col gap-1 px-6 py-4" aria-label={t("common.mobile_navigation")}>
            {LINKS.map((l) => (
              <Link key={l.to} to={l.to} className={`${linkClass} rounded-md px-2 py-3`}>
                {l.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-slate-100 pt-4">
              <LanguageToggle />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

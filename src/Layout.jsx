import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "components/Navbar";

/** Shared frame: menu, page language and direction, tab title, and jumping to sections. */
export default function Layout() {
  const { t, i18n } = useTranslation();
  const { hash, key } = useLocation();
  const lang = i18n.language;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = i18n.dir(lang);
    document.title = t("meta.title");
    document.querySelector('meta[name="description"]')?.setAttribute("content", t("meta.description"));
  }, [lang, i18n, t]);

  // `key` makes a second click on the same menu link work.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash, key]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1"><Outlet /></main>
    </div>
  );
}

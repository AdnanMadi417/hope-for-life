import React from "react";
import { useTranslation } from "react-i18next";
import { FaWhatsapp } from "react-icons/fa";
import { MdMailOutline } from "react-icons/md";
import whatsappQr from "assets/img/whatsapp-qr.svg"; // opens https://wa.me/972592593888 — remake it if the number changes
import { EMAIL, WHATSAPP, WHATSAPP_DISPLAY } from "constants/contact";

const BUTTON =
  "inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full px-7 py-3 text-base font-semibold transition-colors duration-150";

/** How to help: contact the family directly. Payment details can be added here later. */
export default function HelpSection() {
  const { t } = useTranslation();
  return (
    <section id="help" className="scroll-mt-24 bg-mist-100">
      <div className="mx-auto grid max-w-5xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[1.5fr_1fr] lg:items-center">
        <div>
          <h2 className="font-display text-4xl font-bold leading-tight text-ink-900 sm:text-5xl">
            {t("donate.title")}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg">
            {t("donate.body")}
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg">{t("about.cta_desc")}</p>
          <div className="mt-8 flex flex-col items-start gap-4">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                t("donate.message")
              )}`}
              target="_blank"
              rel="noreferrer"
              className={`${BUTTON} bg-brand-500 text-white hover:bg-brand-600`}
            >
              <FaWhatsapp className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span>
                {t("donate.whatsapp")} <bdi dir="ltr">{WHATSAPP_DISPLAY}</bdi>
              </span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className={`${BUTTON} max-w-full border border-brand-500 bg-white text-brand-600 hover:bg-brand-500/5`}
            >
              <MdMailOutline className="h-6 w-6 shrink-0" aria-hidden="true" />
              <bdi dir="ltr" className="min-w-0 break-all">
                {EMAIL}
              </bdi>
            </a>
          </div>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-ink-600">
            {t("donate.safety")}
          </p>
        </div>
        <figure className="w-full max-w-xs rounded-2xl bg-white p-6 text-center lg:justify-self-end">
          <img
            src={whatsappQr}
            alt={t("donate.qr_alt")}
            width="232"
            height="232"
            className="mx-auto h-auto w-full max-w-[232px]"
          />
          <figcaption>
            <p className="mt-3 font-display text-xl font-bold text-ink-900">
              {t("donate.qr_title")}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-600">
              {t("donate.qr_hint")}
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

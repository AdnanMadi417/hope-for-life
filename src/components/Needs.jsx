import React from "react";
import { useTranslation } from "react-i18next";
import { MdOutlineHome, MdOutlineMedicalServices, MdOutlineRestaurant, MdOutlineHandyman } from "react-icons/md";

const NEEDS = [
  { key: "food",      Icon: MdOutlineRestaurant },
  { key: "shelter",   Icon: MdOutlineHome },
  { key: "treatment", Icon: MdOutlineMedicalServices },
  { key: "work",      Icon: MdOutlineHandyman },
];

/** Home: what the family needs now. */
const Needs = () => {
  const { t } = useTranslation();
  return (
    <section id="needs" className="scroll-mt-24 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <h2 className="font-display text-3xl font-bold leading-tight text-ink-900 sm:text-4xl">{t("home.needs_title")}</h2>
        <ul className="divide-y divide-slate-200">
          {NEEDS.map(({ key, Icon }) => (
            <li key={key} className="flex items-start gap-5 py-5 first:pt-0">
              <Icon className="mt-0.5 h-8 w-8 shrink-0 text-brand-500" aria-hidden="true" />
              <div>
                <h3 className="text-xl font-bold text-ink-900">{t(`home.need_${key}`)}</h3>
                <p className="mt-1 text-base leading-relaxed text-ink-600">{t(`home.need_${key}_body`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Needs;

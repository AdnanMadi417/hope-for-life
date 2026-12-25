import React from "react";
import { useTranslation } from "react-i18next";
import KeyWords from "components/KeyWords";

const CHAPTERS = ["before", "war", "father", "hope", "message"];

/** The family's full story: each part has a heading, key words and its text (one string per paragraph). */
const Story = () => {
  const { t } = useTranslation();
  return (
    <section id="story" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-16 sm:py-20">
      <h2 className="font-display text-4xl font-bold leading-tight text-ink-900 sm:text-5xl">{t("about.hero_title")}</h2>
      <p className="mt-6 max-w-3xl font-display text-xl font-semibold leading-relaxed text-ink-900 sm:text-2xl sm:leading-relaxed">{t("about.intro")}</p>
      <div className="mt-6 divide-y divide-slate-200">
        {CHAPTERS.map((c) => (
          <section key={c} className="grid gap-5 py-10 lg:grid-cols-[1fr_1.8fr] lg:gap-14 sm:py-12">
            <h3 className="font-display text-2xl font-bold leading-tight text-ink-900 sm:text-3xl">{t(`about.${c}_title`)}</h3>
            <div>
              <KeyWords k={`about.${c}_words`} />
              <div className="mt-6 max-w-2xl space-y-5 text-base leading-loose text-ink-700 sm:text-lg sm:leading-loose">
                {t(`about.${c}_body`, { returnObjects: true }).map((text) => <p key={text}>{text}</p>)}
              </div>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
};

export default Story;

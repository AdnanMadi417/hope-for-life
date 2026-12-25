import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MdArrowDownward, MdPlayArrow } from "react-icons/md";
import { STORY_VIDEO } from "constants/video";
import shelter from "assets/img/photos/shelter-roof-flag.jpg";

const ACTION = "group mt-8 inline-flex items-center gap-5 rounded-full pe-4 text-lg font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-ink-700";

/** Wide black-and-white banner that opens the story: plays the family's video, or leads to the text. */
const StoryBanner = ({ video = STORY_VIDEO }) => {
  const { t } = useTranslation();
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <section className="bg-black" aria-label={t("banner.title")}>
        <video src={video} controls autoPlay playsInline className="mx-auto max-h-[80vh] min-h-[320px] w-full" />
      </section>
    );
  }

  const Icon = video ? MdPlayArrow : MdArrowDownward;
  const action = (
    <>
      <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-accent-500 transition-colors duration-200 group-hover:bg-accent-600 lg:h-24 lg:w-24">
        <Icon className="h-9 w-9" aria-hidden="true" />
      </span>
      {t(video ? "banner.play" : "banner.read")}
    </>
  );

  return (
    <section className="relative isolate overflow-hidden bg-ink-700">
      {/* The photo fades into the grey: downwards on phones, towards the text on wide screens */}
      <img
        src={shelter}
        alt=""
        loading="lazy"
        className="h-72 w-full object-cover object-[75%_100%] opacity-70 grayscale [mask-image:linear-gradient(to_bottom,#000_60%,transparent)] sm:h-96 lg:absolute lg:inset-y-0 lg:start-0 lg:-z-10 lg:h-full lg:w-[58%] lg:ltr:object-[100%_100%] lg:rtl:object-[54%_100%] lg:[mask-image:linear-gradient(to_right,#000_55%,transparent)] lg:rtl:[mask-image:linear-gradient(to_left,#000_55%,transparent)]"
      />
      <div className="mx-auto flex max-w-6xl px-6 pb-14 pt-4 lg:min-h-[480px] lg:items-center lg:justify-end lg:py-16">
        <div className="w-full text-center lg:w-[46%]">
          <h2 className="text-balance font-display text-3xl font-bold leading-snug text-white sm:text-4xl sm:leading-snug">{t("banner.title")}</h2>
          {video ? (
            <button type="button" onClick={() => setPlaying(true)} className={ACTION}>{action}</button>
          ) : (
            <Link to="/#story" className={ACTION}>{action}</Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default StoryBanner;

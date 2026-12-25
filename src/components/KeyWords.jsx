import React from "react";
import { useTranslation } from "react-i18next";

/** A row of key words. `k` points to a list in the locale files. */
const KeyWords = ({ k, className = "" }) => {
  const { t } = useTranslation();
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {t(k, { returnObjects: true }).map((word) => (
        <li key={word} className="rounded-full bg-brand-500/10 px-4 py-1.5 text-sm font-semibold text-brand-700">{word}</li>
      ))}
    </ul>
  );
};

export default KeyWords;

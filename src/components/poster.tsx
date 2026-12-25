"use client";

import { useState } from "react";

const TINTS = ["bg-stub-pink", "bg-stub-yellow", "bg-stub-mint"];

type Props = {
  src: string;
  title: string;
  /** A thumbnail too small for a title shows its first letter. */
  small?: boolean;
  className?: string;
};

/** A poster, or a card with the title when the outside image server does not answer. */
export function Poster({ src, title, small = false, className = "" }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const tint = TINTS[[...title].reduce((sum, letter) => sum + letter.codePointAt(0)!, 0) % TINTS.length];
    return (
      <div
        role="img"
        aria-label={`${title} 포스터 없음`}
        className={`flex overflow-hidden ${tint} ${small ? "items-center justify-center" : "items-end p-3"} ${className}`}
      >
        <span aria-hidden="true" className={`font-display leading-tight break-keep ${small ? "text-xl" : "text-lg"}`}>
          {small ? [...title][0] : title}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- the files live on an outside server; next/image would copy them through this site
    <img
      src={src}
      alt={`${title} 포스터`}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      // An image that failed before hydration never fires onError.
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0) setFailed(true);
      }}
      className={`bg-line object-cover ${className}`}
    />
  );
}

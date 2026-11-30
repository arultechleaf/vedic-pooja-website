"use client";

import { useState } from "react";

const FALLBACK = "/icons/placeholder.svg";

interface Props {
  src: string; // must be a local path under /public, e.g. /images/home-poojas/x.jpg
  alt: string;
  className?: string;
}

export default function LocalImage({ src, alt, className }: Props) {
  const [current, setCurrent] = useState(src.startsWith("/") ? src : FALLBACK);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={current}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => current !== FALLBACK && setCurrent(FALLBACK)}
    />
  );
}

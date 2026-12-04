"use client";

import { useState } from "react";

/**
 * An <img> for the clinic's own photos (hotlinked from the clinic's Google listing). If
 * the clinic's site ever stops serving an image, the photo hides itself and
 * a neutral placeholder keeps the layout intact — never a broken-image icon.
 */
export function ClinicPhoto({
  src,
  alt,
  width,
  height,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-plum-50 text-sm font-medium text-plum-700 ${className}`}
        role="img"
        aria-label={alt}
      >
        Photo from the clinic
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

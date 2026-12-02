import { useState, type ImgHTMLAttributes } from "react";
import { FALLBACK_IMAGE } from "@/data/seed";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string; alt: string };

/** Image with a fallback so a missing file never shows as broken. */
export function Img({ src, alt, loading, ...rest }: Props) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      {...rest}
      src={failed || !src ? FALLBACK_IMAGE : src}
      alt={alt}
      loading={loading ?? "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

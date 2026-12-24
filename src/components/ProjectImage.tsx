"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { Building2 } from "lucide-react";
import { PROJECT_ASSET_META } from "@/data/imageMeta";

interface ProjectImageProps extends Omit<ImageProps, "placeholder" | "blurDataURL"> {
  src: string;
  fallbackLabel?: string;
}

export default function ProjectImage({
  src,
  alt,
  fallbackLabel,
  className,
  loading = "lazy",
  decoding = "async",
  quality = 75,
  ...rest
}: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);
  const meta = PROJECT_ASSET_META[src];

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex flex-col items-center justify-center bg-[#102A43] text-white/75 p-4 text-center"
      >
        <Building2 className="w-8 h-8 text-[#C83232] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium line-clamp-2">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      loading={rest.priority ? undefined : loading}
      decoding={decoding}
      quality={quality}
      placeholder={meta?.blurDataURL ? "blur" : "empty"}
      blurDataURL={meta?.blurDataURL}
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
}

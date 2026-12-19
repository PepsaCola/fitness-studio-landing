import Image from "next/image";
import type { ImageAsset, Tone } from "@/types";
import { cn } from "@/lib/cn";

interface MediaProps {
  image?: ImageAsset;
  alt: string;
  tone: Tone;
  sizes: string;
  /** Large text shown in the styled placeholder when there is no photo. */
  placeholderLabel?: string;
  preload?: boolean;
  className?: string;
}

const toneGradient: Record<Tone, string> = {
  coral: "from-tone-coral/70 via-tone-coral/10",
  violet: "from-tone-violet/70 via-tone-violet/10",
  orange: "from-tone-orange/70 via-tone-orange/10",
  cyan: "from-tone-cyan/70 via-tone-cyan/10",
  rose: "from-tone-rose/70 via-tone-rose/10",
  steel: "from-tone-steel/70 via-tone-steel/10",
};

/**
 * Photo via next/image, or a decorative gradient placeholder when no photo is set.
 * The parent must be positioned and sized (the image uses `fill`).
 */
export function Media({
  image,
  alt,
  tone,
  sizes,
  placeholderLabel,
  preload = false,
  className,
}: MediaProps) {
  if (image) {
    return (
      <Image
        src={image.src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        loading={preload ? "eager" : "lazy"}
        fetchPriority={preload ? "high" : undefined}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    // No photo yet: purely decorative placeholder, hidden from assistive tech.
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 overflow-hidden bg-linear-to-br to-surface-2",
        toneGradient[tone],
        className,
      )}
    >
      <div className="bg-grid absolute inset-0 opacity-60" />
      {placeholderLabel ? (
        <span className="text-outline absolute right-4 -bottom-4 font-display text-[7rem] leading-none font-bold uppercase opacity-40 select-none sm:text-[9rem]">
          {placeholderLabel}
        </span>
      ) : null}
    </div>
  );
}

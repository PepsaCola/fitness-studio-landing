"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { ImageAsset, Tone } from "@/types";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";

interface ParallaxMediaProps {
  image?: ImageAsset;
  alt: string;
  tone: Tone;
  sizes: string;
  /** Parallax drift ratio (0.65–0.70 delivers deep, cinematic scroll separation). */
  speed?: number;
  /** "top" keeps the hero resting crop accurate at scrollY=0; "center" centers mid-viewport. */
  anchor?: "top" | "center";
  preload?: boolean;
  className?: string;
  imageClassName?: string;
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
 * Full-bleed background media with strong, GPU-composited scroll parallax (`translate3d`).
 * Buffers the layer vertically so deep scroll travel never exposes edges,
 * renders at quality=95 for crisp retina delivery, and disables motion under `prefers-reduced-motion`.
 */
export function ParallaxMedia({
  image,
  alt,
  tone,
  sizes,
  speed = 0.68,
  anchor = "center",
  preload = false,
  className,
  imageClassName,
}: ParallaxMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const layer = layerRef.current;
    if (!container || !layer) return;

    if (reducedMotion) {
      layer.style.transform = "translate3d(0, 0, 0)";
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      let shift: number;
      if (anchor === "top") {
        const maxShift = rect.height * 0.44;
        shift = Math.max(0, Math.min(maxShift, window.scrollY * speed));
      } else {
        const maxShift = rect.height * 0.38;
        const delta = (vh - rect.height) / 2 - rect.top;
        shift = Math.max(-maxShift, Math.min(maxShift, delta * speed));
      }

      layer.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [anchor, reducedMotion, speed]);

  return (
    <div
      ref={containerRef}
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      <div
        ref={layerRef}
        className={cn(
          "absolute inset-x-0 will-change-transform",
          anchor === "top" ? "-top-[45%] bottom-0" : "-top-[40%] -bottom-[40%]",
        )}
      >
        {image ? (
          <Image
            src={image.src}
            alt={alt}
            fill
            sizes={sizes}
            quality={95}
            preload={preload}
            loading={preload ? "eager" : "lazy"}
            fetchPriority={preload ? "high" : undefined}
            className={cn("object-cover", imageClassName)}
          />
        ) : (
          <div
            aria-hidden="true"
            className={cn("absolute inset-0 bg-linear-to-br to-surface-2", toneGradient[tone])}
          />
        )}
      </div>
    </div>
  );
}

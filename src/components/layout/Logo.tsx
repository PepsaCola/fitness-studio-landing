import Link from "next/link";
import { cn } from "@/lib/cn";

interface LogoProps {
  href: string;
  label: string;
  className?: string;
}

/** Wordmark: heavy "VOLTA" + light "CLUB" (echoes the Wix BASE FIT ~177x36px @ 1440px). */
export function Logo({ href, label, className }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn("inline-flex items-baseline gap-1 leading-none text-fg", className)}
    >
      <span
        aria-hidden="true"
        className="font-display text-[1.35rem] font-black tracking-[-0.04em] uppercase lg:text-[calc(0.0175*var(--sf))]"
      >
        Volta
      </span>
      <span
        aria-hidden="true"
        className="font-display text-[1.35rem] font-light tracking-[-0.02em] uppercase lg:text-[calc(0.0175*var(--sf))]"
      >
        Club
      </span>
    </Link>
  );
}

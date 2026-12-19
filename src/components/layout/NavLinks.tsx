"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

export interface NavLinkItem {
  href: string;
  label: string;
}

interface NavLinksProps {
  links: NavLinkItem[];
  locale: string;
  variant: "header" | "footer";
}

function isLinkActive(pathname: string, href: string, locale: string): boolean {
  if (href.includes("#")) return false;
  const normalizedPath = pathname.replace(/\/+$/, "") || `/${locale}`;
  const normalizedHref = href.replace(/\/+$/, "") || `/${locale}`;
  return normalizedPath === normalizedHref;
}

export function NavLinks({ links, locale, variant }: NavLinksProps) {
  const pathname = usePathname();

  if (variant === "footer") {
    return (
      <ul className="grid gap-1 text-sm text-fg/90 lg:text-[calc(0.0109375*var(--sf))] lg:leading-[1.35]">
        {links.map((link) => {
          const active = isLinkActive(pathname, link.href, locale);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "transition-colors hover:text-accent",
                  active && "text-fg underline decoration-fg/75 underline-offset-4",
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="flex items-center divide-x divide-lavender/65">
      {links.map((link) => {
        const active = isLinkActive(pathname, link.href, locale);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "px-[calc(0.0140625*var(--sf))] py-[calc(0.0046875*var(--sf))] text-[calc(0.0109375*var(--sf))] leading-[1.3] font-normal whitespace-nowrap transition-colors hover:text-accent",
                active
                  ? "text-fg underline decoration-fg/80 underline-offset-4 hover:decoration-accent"
                  : "text-fg/95",
              )}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

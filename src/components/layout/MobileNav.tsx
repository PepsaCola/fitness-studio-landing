"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface MobileNavLink {
  href: string;
  label: string;
}

interface MobileNavProps {
  links: MobileNavLink[];
  openLabel: string;
  closeLabel: string;
  navLabel: string;
  /** Extra content (locale switcher, CTA) rendered under the links. */
  children?: ReactNode;
}

export function MobileNav({ links, openLabel, closeLabel, navLabel, children }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((value) => !value)}
        className="relative z-50 inline-flex size-10 items-center justify-center rounded-[4px] text-fg transition-colors hover:text-accent"
      >
        <span aria-hidden="true" className="relative block h-4 w-6">
          <span
            className={cn(
              "absolute left-0 block h-[1.5px] w-6 bg-current transition-transform duration-300",
              open ? "top-[7px] rotate-45" : "top-0",
            )}
          />
          <span
            className={cn(
              "absolute top-[7px] left-0 block h-[1.5px] w-6 bg-current transition-opacity duration-300",
              open && "opacity-0",
            )}
          />
          <span
            className={cn(
              "absolute left-0 block h-[1.5px] w-6 bg-current transition-transform duration-300",
              open ? "top-[7px] -rotate-45" : "top-[14px]",
            )}
          />
        </span>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-x-0 top-[4.25rem] bottom-0 z-40 overflow-y-auto bg-ink px-6 pt-6 pb-20 sm:top-[4.5rem] sm:px-8"
      >
        <nav aria-label={navLabel}>
          <ul className="grid">
            {links.map((link, index) => (
              <li key={link.href}>
                <Link
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-fg/20 py-4 font-display text-2xl font-black uppercase transition-colors hover:text-accent sm:text-3xl"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 flex flex-col items-start gap-6">{children}</div>
      </div>
    </div>
  );
}

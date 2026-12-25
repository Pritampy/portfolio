"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const navLinks = [
  { label: "Projects", href: "/#projects", matchPrefix: "/projects", index: "01" },
  { label: "About me", href: "/#about-me", index: "02" },
  { label: "Blog", href: "/blog", matchPrefix: "/blog", index: "03" },
  { label: "FAQ", href: "/#faq", index: "04" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const prefersReducedMotion = useReducedMotion();
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const firstLinkRef = React.useRef<HTMLAnchorElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  const closeMenu = React.useCallback((restoreFocus = true) => {
    setMobileOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;

    const raf = window.requestAnimationFrame(() => {
      firstLinkRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
        return;
      }

      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen, closeMenu]);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container-wrapper flex items-center justify-between py-4 md:py-5">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 py-0.5"
        >
          <Image
            src="/images/hero-comic-portrait.jpg"
            alt={siteConfig.name}
            width={28}
            height={28}
            className="size-7 rounded-full border border-border object-cover"
          />
          <span className="hidden font-[family-name:var(--font-signature)] text-xl font-medium tracking-normal md:inline">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-2">
          <div className="hidden md:flex md:items-center md:gap-2">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-foreground/90 hover:text-foreground"
              )}
            >
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.42.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              GitHub
            </a>
            {navLinks.map((item) => {
              const isCurrent =
                item.matchPrefix && pathname.startsWith(item.matchPrefix);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "sm" }),
                    "text-foreground/90 hover:text-foreground",
                    isCurrent &&
                      "text-foreground underline decoration-foreground/60 underline-offset-4"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/#contact"
              className={cn(buttonVariants({ variant: "default", size: "sm" }), "ml-2")}
            >
              Contact me
            </Link>
          </div>

          <button
            ref={triggerRef}
            type="button"
            className="relative inline-flex size-9 items-center justify-center rounded-md text-foreground transition-colors duration-150 hover:bg-accent active:scale-95 active:duration-75 motion-reduce:active:scale-100 motion-reduce:active:opacity-80 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="relative flex size-4 flex-col items-center justify-center">
              <motion.span
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? { y: mobileOpen ? 0 : -4, rotate: mobileOpen ? 45 : 0 }
                    : mobileOpen
                      ? { y: 0, rotate: 45, width: 16 }
                      : { y: -4.5, rotate: 0, width: 16 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: EASE }}
                className="absolute h-[1.5px] w-4 rounded-full bg-current"
              />
              <motion.span
                aria-hidden="true"
                animate={
                  mobileOpen
                    ? { opacity: 0, scaleX: 0 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: EASE }}
                className="absolute h-[1.5px] w-4 rounded-full bg-current"
              />
              <motion.span
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? { y: mobileOpen ? 0 : 4, rotate: mobileOpen ? -45 : 0 }
                    : mobileOpen
                      ? { y: 0, rotate: -45, width: 16 }
                      : { y: 4.5, rotate: 0, width: 12 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: EASE }}
                className="absolute h-[1.5px] rounded-full bg-current self-end"
              />
            </span>
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Grok-inspired deep frosted blur backdrop */}
            <motion.div
              key="mobile-backdrop"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.28, ease: EASE }}
              onClick={() => closeMenu(true)}
              className="fixed inset-x-0 top-[68px] bottom-0 z-40 bg-background/80 backdrop-blur-xl md:hidden"
            />

            {/* Circle-inspired origin-anchored morph panel */}
            <motion.div
              key="mobile-sheet"
              ref={panelRef}
              id="mobile-primary-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 0.92,
                      y: -8,
                      clipPath: "circle(6% at 92% 0%)",
                    }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      clipPath: "circle(150% at 92% 0%)",
                    }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 0.94,
                      y: -6,
                      clipPath: "circle(6% at 92% 0%)",
                    }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.1 }
                  : {
                      duration: 0.36,
                      ease: EASE,
                    }
              }
              className="fixed inset-x-4 top-[72px] z-50 origin-top-right overflow-hidden rounded-2xl border border-foreground/15 bg-card/95 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.85)] backdrop-blur-md md:hidden"
            >
              {/* Subtle monochrome scanline sweep on open */}
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  initial={{ x: "-100%", opacity: 0 }}
                  animate={{ x: "100%", opacity: [0, 0.9, 0] }}
                  transition={{ duration: 0.75, ease: EASE, delay: 0.08 }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/60 to-transparent"
                />
              )}

              <div className="mb-3 flex items-center justify-between border-b border-border px-2 pb-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-foreground/80"
                  />
                  Menu
                </span>
                <button
                  type="button"
                  onClick={() => closeMenu(true)}
                  className="rounded-md px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-all duration-150 hover:bg-accent hover:text-foreground active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Close
                </button>
              </div>

              <ul className="flex flex-col gap-1">
                {navLinks.map((item, idx) => {
                  const isCurrent = Boolean(
                    item.matchPrefix && pathname.startsWith(item.matchPrefix)
                  );
                  return (
                    <motion.li
                      key={item.label}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, x: -14 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, x: -8 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0.08 : 0.24,
                        delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.045,
                        ease: EASE,
                      }}
                    >
                      <Link
                        ref={idx === 0 ? firstLinkRef : undefined}
                        href={item.href}
                        aria-current={isCurrent ? "page" : undefined}
                        onClick={() => closeMenu(false)}
                        className={cn(
                          "group flex items-center justify-between rounded-xl px-3 py-3 text-sm text-muted-foreground transition-all duration-150 hover:bg-accent/80 hover:text-foreground active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          isCurrent && "bg-accent/80 font-medium text-foreground"
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-[10px] tracking-widest text-muted-foreground/70 group-hover:text-foreground/70">
                            {item.index}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        {isCurrent ? (
                          <Check
                            className="size-4 text-foreground"
                            aria-hidden="true"
                          />
                        ) : (
                          <ArrowUpRight
                            className="size-3.5 text-muted-foreground/60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </motion.li>
                  );
                })}

                <motion.li
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: -14 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: -8 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.08 : 0.24,
                    delay: prefersReducedMotion ? 0 : 0.08 + navLinks.length * 0.045,
                    ease: EASE,
                  }}
                >
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => closeMenu(false)}
                    className="group flex items-center justify-between rounded-xl px-3 py-3 text-sm text-muted-foreground transition-all duration-150 hover:bg-accent/80 hover:text-foreground active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[10px] tracking-widest text-muted-foreground/70 group-hover:text-foreground/70">
                        05
                      </span>
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight
                      className="size-3.5 text-muted-foreground/60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </a>
                </motion.li>

                <motion.li
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.08 : 0.26,
                    delay: prefersReducedMotion ? 0 : 0.28,
                    ease: EASE,
                  }}
                  className="pt-3"
                >
                  <Link
                    href="/#contact"
                    onClick={() => closeMenu(false)}
                    className={cn(
                      buttonVariants({ variant: "default", size: "lg" }),
                      "w-full"
                    )}
                  >
                    Contact me
                  </Link>
                </motion.li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

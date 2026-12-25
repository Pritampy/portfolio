"use client";

import * as React from "react";
import {
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Razor-thin scroll-linked progress beam along the top edge of the viewport.
 */
export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[1.5px] origin-left bg-gradient-to-r from-foreground/25 via-foreground to-foreground/40"
    />
  );
}

/**
 * Subtle architectural spotlight that follows the pointer on desktop.
 * Automatically disabled on touch devices and under prefers-reduced-motion.
 */
export function AmbientSpotlight() {
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);
  const x = useSpring(rawX, { stiffness: 120, damping: 24 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24 });

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX - 260);
      rawY.set(e.clientY - 260);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [prefersReducedMotion, rawX, rawY]);

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-0 hidden size-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.045)_0%,rgba(255,255,255,0.012)_40%,transparent_70%)] [@media(hover:hover)_and_(pointer:fine)]:block"
    />
  );
}

/**
 * Above-the-fold mount entrance for hero copy and portraits.
 */
export function HeroReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.12 : 0.55, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Futuristic masked wipe-up entrance for headings and key callouts.
 */
export function TextMaskReveal({
  children,
  delay = 0,
  immediate = false,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={className ? `overflow-hidden ${className}` : "overflow-hidden"}>
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: "38%" }}
        {...(immediate
          ? { animate: { opacity: 1, y: 0 } }
          : {
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, margin: "-60px" },
            })}
        transition={{
          duration: prefersReducedMotion ? 0.12 : 0.58,
          delay,
          ease: EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Subtle scroll-linked depth drift for hero & editorial portraits.
 * Disabled automatically under prefers-reduced-motion.
 */
export function ParallaxFrame({
  children,
  offset = 24,
  className,
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className ?? "w-full"}>
      <motion.div
        style={prefersReducedMotion ? undefined : { y }}
        className="flex w-full justify-center"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Precision hairline divider that draws itself across the section edge on scroll.
 */
export function ScanDivider() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? { opacity: 1 } : { scaleX: 0, opacity: 0.35 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: EASE }}
      className="h-px w-full origin-left bg-border"
    />
  );
}

/**
 * General below-the-fold reveal for sections, cards, and blocks.
 */
export function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: prefersReducedMotion ? 0.12 : 0.5, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HoverLift({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      whileTap={prefersReducedMotion ? { opacity: 0.85 } : { scale: 0.985, y: 0 }}
      transition={{ duration: 0.2, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

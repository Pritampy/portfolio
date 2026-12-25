import * as React from "react";
import Image from "next/image";
import { siteConfig } from "@/data/portfolio";

export function SignatureMark() {
  return (
    <p className="font-[family-name:var(--font-signature)] text-2xl font-medium tracking-normal text-muted-foreground">
      {siteConfig.name}
    </p>
  );
}

export function HeroPortrait() {
  return (
    <div className="relative aspect-square w-full max-w-[390px] sm:max-w-[460px] lg:w-[640px] lg:max-w-[640px] shrink-0 overflow-hidden [mask-image:radial-gradient(ellipse_82%_82%_at_50%_50%,black_68%,transparent_100%)]">
      <Image
        src="/images/hero-comic-portrait.jpg"
        alt={`${siteConfig.name} portrait`}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 640px"
        className="object-cover object-center"
      />
    </div>
  );
}

export function AboutVisual() {
  return (
    <div className="relative aspect-square w-full max-w-[540px] lg:w-[540px] shrink-0 overflow-hidden [mask-image:radial-gradient(ellipse_85%_85%_at_50%_50%,black_70%,transparent_100%)]">
      <Image
        src="/images/about-portrait.jpg"
        alt={`${siteConfig.name} — About`}
        fill
        sizes="(max-width: 1024px) 100vw, 540px"
        className="object-cover object-center"
      />
    </div>
  );
}

export function ProjectArtwork({
  image,
  alt,
  className = "",
  fit = "cover",
}: {
  image: string;
  alt: string;
  className?: string;
  fit?: "cover" | "contain";
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-border bg-[#0c0c0c] ${className}`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 640px"
        className={`${
          fit === "contain" ? "object-contain p-1" : "object-cover object-center"
        } transition-transform duration-500 group-hover:scale-[1.03]`}
      />
    </div>
  );
}

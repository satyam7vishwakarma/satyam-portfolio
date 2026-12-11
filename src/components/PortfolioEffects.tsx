"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function PortfolioEffects() {
  const glow = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const cards = gsap.utils.toArray<HTMLElement>(
          "[data-tech-card]"
        );

        gsap.fromTo(
          cards,
          { scale: 0.88, opacity: 0.5 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            stagger: 0.035,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".technology-showcase",
              start: "top 90%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".portrait-frame",
          { scale: 0.94 },
          {
            scale: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".portrait-panel",
              start: "top 90%",
              once: true,
            },
          }
        );
      }
    );

    const pointerMedia = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );

    const move = (event: PointerEvent) => {
      if (!glow.current || !pointerMedia.matches) return;

      glow.current.style.setProperty(
        "--mouse-x",
        `${event.clientX}px`
      );

      glow.current.style.setProperty(
        "--mouse-y",
        `${event.clientY}px`
      );

      glow.current.style.opacity = "1";
    };

    const leave = () => {
      if (glow.current) glow.current.style.opacity = "0";
    };

    const updateProgress = () => {
      const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const percentage =
        total > 0 ? (window.scrollY / total) * 100 : 0;

      if (progress.current) {
        progress.current.style.width =
          `${Math.max(0, Math.min(100, percentage))}%`;
      }
    };

    window.addEventListener("pointermove", move, {
      passive: true,
    });

    document.addEventListener("pointerleave", leave);

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    updateProgress();

    return () => {
      media.revert();

      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <>
      <div
        ref={glow}
        className="pointer-glow"
        aria-hidden="true"
      />

      <div
        ref={progress}
        className="scroll-progress"
        aria-hidden="true"
      />
    </>
  );
}
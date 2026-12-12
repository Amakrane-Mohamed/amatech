"use client";

import { useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { AnimatedWord } from "./animated-word";

const HERO_VIDEO_SRC = "/videos/eeeee.mp4";

export function HeroVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  /* ── video autoplay ── */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReducedMotion) { video.pause(); return; }
    void video.play().catch(() => {});
  }, [prefersReducedMotion]);

  return (
    <section
      className="relative h-svh w-full overflow-hidden bg-black"
      aria-label="Hero"
    >
      {/* Background video */}
      <video
        ref={videoRef}
        className="hero-video-hdr pointer-events-none absolute inset-0 h-full w-full object-cover"
        autoPlay muted loop playsInline preload="auto" aria-hidden
      >
        <source src={HERO_VIDEO_SRC} type="video/mp4" />
      </video>

      {/* Gradient overlays */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.72)_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent"
        aria-hidden
      />

      <div
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        {/* Badge */}
        <div className="hero-badge badge-wrap">
          <div className="badge-outline"  aria-hidden />
          <div className="badge-inner-wrap">
            <div className="badge-inner-bg" aria-hidden />
            <div className="badge-sheen"   aria-hidden />
            <span className="badge-dot"    aria-hidden />
            <span className="tagline-01 badge-text">
              Introducing the future of tech solutions
            </span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="hero-heading text-center">
          Turn your big idea into
          <br />a stunning{" "}
          <AnimatedWord startDelayMs={400} />
        </h1>

        {/* Description */}
        <p className="hero-desc paragraph-02 hero-subtitle">
          We build high-performance digital products that drive growth.
          From concept to launch, crafted with precision and purpose.
        </p>

        {/* CTAs */}
        <div className="hero-ctas hero-ctas-wrap">
          <a href="#" className="button-03 button-03--yellow">
            <span className="btn-arrow" aria-hidden>
              <svg className="btn-arrow__svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 12h15M13.5 7.5l5.5 4.5-5.5 4.5" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="primary-button-text">Get Started Now</span>
          </a>
          <a href="#" className="button-03 button-03--white">
            <span className="primary-button-text">See Offers</span>
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Icon } from "./icons";

const motionPreference = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(notify: () => void) {
  const query = window.matchMedia(motionPreference);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function canAutoplayMotion() {
  return !window.matchMedia(motionPreference).matches;
}

const slides = [
  { file: "coal-faces", label: "Coal face" },
  { file: "quarry-benches", label: "Quarry terraces" },
  { file: "bricks-stacks", label: "Building bricks" },
  { file: "coal-stockpile", label: "Coal stockpile" },
  { file: "quarry-aggregate", label: "Crushed aggregates" },
  { file: "bricks-yard", label: "Brickyard" },
  { file: "coal-bulk", label: "Bulk coal" },
  { file: "quarry-face", label: "Quarry face" },
] as const;

function slideIndex(current: number, step: number) {
  return (current + step + slides.length) % slides.length;
}

function slideSource(index: number) {
  return `/makivu/hero/${slides[index].file}.webp`;
}

export function HeroScene({ children }: { children: ReactNode }) {
  const allowAutoplay = useSyncExternalStore(subscribeToMotionPreference, canAutoplayMotion, () => false);
  const [position, setPosition] = useState({ active: 0, previous: null as number | null });
  const [playPreference, setPlayPreference] = useState<boolean | null>(null);
  const { active, previous } = position;
  const playing = playPreference ?? allowAutoplay;

  useEffect(() => {
    const next = new window.Image();
    const previousImage = new window.Image();
    next.src = slideSource(slideIndex(active, 1));
    previousImage.src = slideSource(slideIndex(active, -1));
  }, [active]);

  useEffect(() => {
    if (!playing) return;

    const timer = window.setTimeout(() => {
      setPosition({ active: slideIndex(active, 1), previous: active });
    }, 5500);

    return () => window.clearTimeout(timer);
  }, [active, playing]);

  function browse(step: number) {
    setPlayPreference(false);
    setPosition(({ active: current }) => ({ active: slideIndex(current, step), previous: current }));
  }

  return (
    <>
      <div className="hero-scene" aria-hidden="true">
        {previous !== null && (
          <Image src={slideSource(previous)} alt="" fill sizes="100vw" loading="eager" unoptimized />
        )}
        <Image
          key={active}
          className={previous === null ? undefined : "hero-slide-current"}
          src={slideSource(active)}
          alt=""
          fill
          sizes="100vw"
          preload={previous === null}
          loading={previous === null ? undefined : "eager"}
          unoptimized
        />
      </div>
      {children}
      <div className="hero-controls shell">
        <div className="slideshow-controls" role="group" aria-label="Hero slideshow">
          <button type="button" onClick={() => browse(-1)} aria-label="Previous slide" className="slideshow-previous">
            <Icon name="right" />
          </button>
          <div className="slideshow-status" aria-live={playing ? "off" : "polite"} aria-atomic="true">
            <span>{slides[active].label}</span>
            <small>{active + 1} / {slides.length}</small>
          </div>
          <button type="button" onClick={() => browse(1)} aria-label="Next slide">
            <Icon name="right" />
          </button>
          <button
            type="button"
            onClick={() => setPlayPreference(!playing)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            className="slideshow-play"
          >
            <Icon name={playing ? "pause" : "play"} />
          </button>
        </div>
      </div>
    </>
  );
}

export function SiteNavigation({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.filter(({ href }) => href !== "/contact").map(({ href, label }) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
        ))}
      </nav>
      <Link className="header-contact" href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>
        Contact <Icon name="up-right" />
      </Link>
      <div className="mobile-navigation" onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} />
          <span>Menu</span>
        </button>
        <nav id="mobile-menu" aria-label="Mobile navigation" hidden={!open}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}<Icon name="up-right" /></Link>
          ))}
        </nav>
      </div>
    </>
  );
}

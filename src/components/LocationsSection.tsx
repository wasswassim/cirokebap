'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LOCATIONS = [
  { name: 'Pigneto',    address: 'Via del Pigneto, 12',        hours: 'Lun–Dom · 12:00–23:00' },
  { name: 'Testaccio',  address: 'Via Galvani, 28',            hours: 'Lun–Dom · 12:00–23:30' },
  { name: 'Trastevere', address: 'Via della Scala, 7',         hours: 'Lun–Dom · 12:00–00:00' },
  { name: 'Prati',      address: 'Viale delle Milizie, 104',   hours: 'Lun–Dom · 12:00–23:00' },
  { name: 'EUR',        address: 'Via C. Colombo, 445',        hours: 'Lun–Dom · 12:00–22:30' },
  { name: 'Nomentana',  address: 'Via Nomentana, 56',          hours: 'Lun–Dom · 12:00–23:00' },
  { name: 'Tiburtina',  address: 'Via Tiburtina, 135',         hours: 'Lun–Dom · 12:00–23:00' },
];

export default function LocationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef    = useRef<HTMLDivElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section) return;

    const triggers: ScrollTrigger[] = [];

    // Headline — each word drops in
    if (headRef.current) {
      const words = headRef.current.querySelectorAll<HTMLSpanElement>('.loc-word');
      gsap.set(words, { y: 60, opacity: 0 });
      triggers.push(
        ScrollTrigger.create({
          trigger: headRef.current,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            if (reduced) { gsap.set(words, { y: 0, opacity: 1 }); return; }
            gsap.to(words, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' });
          },
        }),
      );
    }

    // Cards stagger from below
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll<HTMLDivElement>('.loc-card');
      gsap.set(cards, { y: 64, opacity: 0 });
      triggers.push(
        ScrollTrigger.create({
          trigger: gridRef.current,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            if (reduced) { gsap.set(cards, { y: 0, opacity: 1 }); return; }
            gsap.to(cards, {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: { each: 0.1, from: 'start' },
              ease: 'power3.out',
            });
          },
        }),
      );
    }

    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: '#E63946',
        padding: 'clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Decorative large "ROMA" watermark */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '-0.12em',
          right: '-0.05em',
          fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
          fontSize: 'clamp(140px, 22vw, 320px)',
          color: 'transparent',
          WebkitTextStroke: '1.5px rgba(255,255,255,0.1)',
          lineHeight: 1,
          userSelect: 'none',
          pointerEvents: 'none',
          letterSpacing: '-0.03em',
        }}
      >
        ROMA
      </div>

      <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto' }}>

        {/* Eyebrow */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 40 }}>
          <div style={{ width: 32, height: 2, background: 'rgba(255,255,255,0.6)', flexShrink: 0 }} />
          <span style={{
            fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            color: 'rgba(255,255,255,0.7)',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
          }}>
            Dove trovarci
          </span>
        </div>

        {/* Headline */}
        <div
          ref={headRef}
          style={{ marginBottom: 'clamp(48px, 7vw, 88px)', overflow: 'hidden' }}
        >
          {'7 ANIME DI ROMA'.split(' ').map((w) => (
            <span
              key={w}
              className="loc-word"
              style={{
                display: 'inline-block',
                fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                fontSize: 'clamp(3.5rem, 11vw, 11rem)',
                color: '#FFFFFF',
                letterSpacing: '-0.01em',
                lineHeight: 0.9,
                marginRight: '0.18em',
              }}
            >
              {w}
            </span>
          ))}
        </div>

        {/* Cards grid */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(240px, 28vw, 320px), 1fr))',
            gap: 'clamp(12px, 1.8vw, 20px)',
          }}
        >
          {LOCATIONS.map((loc) => (
            <div
              key={loc.name}
              className="loc-card"
              style={{
                background: 'rgba(0,0,0,0.18)',
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: 4,
                padding: 'clamp(24px, 3vw, 36px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                transition: 'background 0.25s, border-color 0.25s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = 'rgba(0,0,0,0.32)';
                el.style.borderColor = 'rgba(255,255,255,0.4)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = 'rgba(0,0,0,0.18)';
                el.style.borderColor = 'rgba(255,255,255,0.18)';
              }}
            >
              {/* Neighborhood */}
              <p style={{
                fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                color: '#FFFFFF',
                letterSpacing: '0.04em',
                lineHeight: 1,
                margin: 0,
              }}>
                {loc.name}
              </p>

              {/* Divider */}
              <div style={{ width: 28, height: 1, background: 'rgba(255,255,255,0.35)', margin: '4px 0' }} />

              {/* Address */}
              <p style={{
                fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                fontSize: 13,
                color: 'rgba(255,255,255,0.75)',
                margin: 0,
                lineHeight: 1.5,
              }}>
                {loc.address}
              </p>

              {/* Hours */}
              <p style={{
                fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                fontSize: 12,
                color: 'rgba(255,255,255,0.5)',
                margin: 0,
                letterSpacing: '0.04em',
              }}>
                {loc.hours}
              </p>

              {/* Link */}
              <a
                href={`#${loc.name.toLowerCase()}`}
                style={{
                  fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  color: '#F4E04D',
                  textDecoration: 'none',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginTop: 8,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  transition: 'gap 0.2s',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.gap = '10px'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.gap = '6px'; }}
              >
                Vieni a Trovarci <span aria-hidden="true">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

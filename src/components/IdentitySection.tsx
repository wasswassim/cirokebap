'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LINES = [
  { text: 'IL VERO KEBAB', color: '#1A1A1A' },
  { text: 'HA UN NOME,', color: '#1A1A1A' },
  { text: 'CIRO.', color: '#E63946' },
];

const STATS = [
  { number: '20+', label: 'Anni di storia' },
  { number: '7', label: 'Sedi nel cuore di Roma' },
  { number: '100.000+', label: 'Clienti soddisfatti ogni anno' },
];

export default function IdentitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const yearRef    = useRef<HTMLDivElement>(null);
  const statsRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section) return;

    const triggers: ScrollTrigger[] = [];

    // Ghost year — subtle parallax upward
    if (!reduced && yearRef.current) {
      triggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
          onUpdate: (self) => {
            gsap.set(yearRef.current, { y: self.progress * -140 });
          },
        }),
      );
    }

    // Bar-sweep reveal for each headline line
    const wrappers = section.querySelectorAll<HTMLDivElement>('.ident-reveal');
    wrappers.forEach((wrapper, i) => {
      const bar  = wrapper.querySelector<HTMLDivElement>('.ident-bar');
      const text = wrapper.querySelector<HTMLDivElement>('.ident-text');
      if (!bar || !text) return;

      gsap.set(bar, { x: '-101%' });
      gsap.set(text, { opacity: 0 });

      triggers.push(
        ScrollTrigger.create({
          trigger: wrapper,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            if (reduced) {
              gsap.set(text, { opacity: 1 });
              return;
            }
            gsap.timeline({ delay: i * 0.18 })
              .to(bar,  { x: '0%',   duration: 0.42, ease: 'power3.in'  })
              .set(text, { opacity: 1 })
              .to(bar,  { x: '101%', duration: 0.42, ease: 'power3.out' });
          },
        }),
      );
    });

    // Stats stagger from below
    if (statsRef.current) {
      const items = statsRef.current.querySelectorAll<HTMLDivElement>('.ident-stat');
      gsap.set(items, { y: 40, opacity: 0 });
      triggers.push(
        ScrollTrigger.create({
          trigger: statsRef.current,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            if (reduced) { gsap.set(items, { y: 0, opacity: 1 }); return; }
            gsap.to(items, { y: 0, opacity: 1, duration: 0.7, stagger: 0.14, ease: 'power3.out' });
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
        position: 'relative',
        background: '#FFFFFF',
        padding: '120px 0 140px',
        overflow: 'hidden',
      }}
    >
      {/* Ghost year watermark */}
      <div
        ref={yearRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
          fontSize: 'clamp(160px, 28vw, 460px)',
          color: 'transparent',
          WebkitTextStroke: '1.5px rgba(230,57,70,0.07)',
          lineHeight: 1,
          whiteSpace: 'nowrap',
          userSelect: 'none',
          pointerEvents: 'none',
          letterSpacing: '-0.02em',
        }}
      >
        2004
      </div>

      <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto', padding: '0 clamp(24px, 5vw, 80px)' }}>

        {/* Eyebrow */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 52 }}>
          <div style={{ width: 40, height: 2, background: '#E63946', flexShrink: 0 }} />
          <span style={{
            fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            color: '#E63946',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
          }}>
            Roma · Dal 2004
          </span>
        </div>

        {/* Bar-reveal headline */}
        {LINES.map((line) => (
          <div
            key={line.text}
            className="ident-reveal"
            style={{ position: 'relative', overflow: 'hidden', marginBottom: 2 }}
          >
            <div
              className="ident-bar"
              style={{
                position: 'absolute',
                inset: 0,
                background: '#E63946',
                zIndex: 2,
              }}
            />
            <div
              className="ident-text"
              style={{
                fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                fontSize: 'clamp(3.2rem, 10.5vw, 10.5rem)',
                color: line.color,
                letterSpacing: '-0.01em',
                lineHeight: 0.92,
                paddingBottom: '0.07em',
                position: 'relative',
                zIndex: 1,
              }}
            >
              {line.text}
            </div>
          </div>
        ))}

        {/* Stats row */}
        <div style={{ marginTop: 72 }}>
          <div style={{ width: '100%', height: 1, background: 'rgba(26,26,26,0.1)', marginBottom: 52 }} />
          <div
            ref={statsRef}
            style={{ display: 'flex', gap: 'clamp(24px, 8vw, 96px)', flexWrap: 'wrap' }}
          >
            {STATS.map((s) => (
              <div key={s.number} className="ident-stat" style={{ flex: '1 1 180px' }}>
                <p style={{
                  fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                  fontSize: 'clamp(2.6rem, 4.2vw, 4.2rem)',
                  color: '#1A1A1A',
                  lineHeight: 1,
                  margin: '0 0 10px',
                  letterSpacing: '0.01em',
                }}>
                  {s.number}
                </p>
                <p style={{
                  fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                  fontSize: 14,
                  color: 'rgba(26,26,26,0.45)',
                  margin: 0,
                  letterSpacing: '0.04em',
                  lineHeight: 1.5,
                }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

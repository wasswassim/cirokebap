'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function OrderCTA() {
  const sectionRef  = useRef<HTMLElement>(null);
  const headRef     = useRef<HTMLDivElement>(null);
  const subRef      = useRef<HTMLParagraphElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const eyebrowRef  = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section) return;

    const triggers: ScrollTrigger[] = [];
    const tweens: gsap.core.Tween[] = [];

    const els = [eyebrowRef.current, headRef.current, subRef.current, ctaRef.current].filter(Boolean);
    gsap.set(els, { y: 40, opacity: 0 });

    triggers.push(
      ScrollTrigger.create({
        trigger: section,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          if (reduced) {
            gsap.set(els, { y: 0, opacity: 1 });
            return;
          }
          gsap.to(els, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out' });

          // Subtle pulse on buttons — only after entrance
          if (ctaRef.current) {
            const btns = ctaRef.current.querySelectorAll<HTMLAnchorElement>('a');
            btns.forEach((btn, i) => {
              const t = gsap.to(btn, {
                scale: 1.025,
                duration: 1.6 + i * 0.4,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                delay: 1 + i * 0.3,
              });
              tweens.push(t);
            });
          }
        },
      }),
    );

    return () => {
      triggers.forEach((t) => t.kill());
      tweens.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: 'clamp(80px, 10vw, 120px) clamp(24px, 5vw, 80px)',
      }}
    >
      {/* Animated diagonal stripe background */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-50%',                // oversized so animation doesn't reveal edges
          background: 'repeating-linear-gradient(-45deg, #E63946 0px, #E63946 40px, #1A1A1A 40px, #1A1A1A 80px)',
          animation: 'ciro-stripes 8s linear infinite',
          willChange: 'background-position',
        }}
      />

      {/* Dark scrim for text legibility */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.38)',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          maxWidth: 900,
          width: '100%',
        }}
      >
        {/* Eyebrow */}
        <p
          ref={eyebrowRef}
          style={{
            fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            color: '#F4E04D',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            margin: '0 0 24px',
          }}
        >
          Ordina adesso
        </p>

        {/* Headline */}
        <div ref={headRef}>
          <p style={{
            fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
            fontSize: 'clamp(5rem, 18vw, 18rem)',
            lineHeight: 0.88,
            letterSpacing: '-0.01em',
            margin: '0 0 36px',
          }}>
            <span style={{ color: '#FFFFFF' }}>HAI </span>
            <span style={{ color: '#F4E04D' }}>FAME</span>
            <span style={{ color: '#E63946' }}>?</span>
          </p>
        </div>

        {/* Subline */}
        <p
          ref={subRef}
          style={{
            fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
            fontSize: 'clamp(0.9rem, 1.8vw, 1.15rem)',
            color: 'rgba(255,255,255,0.8)',
            letterSpacing: '0.06em',
            margin: '0 0 48px',
            lineHeight: 1.6,
          }}
        >
          Ordina adesso — consegniamo in tutta Roma in 30 minuti.
        </p>

        {/* CTA buttons */}
        <div
          ref={ctaRef}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'clamp(12px, 2vw, 20px)',
            flexWrap: 'wrap',
          }}
        >
          <a
            href="/ordina"
            style={{
              fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
              fontSize: 15,
              fontWeight: 600,
              padding: 'clamp(14px, 1.8vw, 18px) clamp(32px, 4vw, 52px)',
              borderRadius: 4,
              background: '#FFFFFF',
              color: '#1A1A1A',
              textDecoration: 'none',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              display: 'inline-block',
              transition: 'background 0.2s, color 0.2s',
              transformOrigin: 'center',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = '#F4E04D';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = '#FFFFFF';
            }}
          >
            Ordina Online
          </a>

          <a
            href="tel:+390612345678"
            style={{
              fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
              fontSize: 15,
              fontWeight: 600,
              padding: 'clamp(13px, 1.8vw, 17px) clamp(32px, 4vw, 52px)',
              borderRadius: 4,
              background: 'transparent',
              color: '#FFFFFF',
              textDecoration: 'none',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              display: 'inline-block',
              border: '1.5px solid rgba(255,255,255,0.55)',
              transition: 'border-color 0.2s, color 0.2s',
              transformOrigin: 'center',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = '#F4E04D';
              el.style.color = '#F4E04D';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = 'rgba(255,255,255,0.55)';
              el.style.color = '#FFFFFF';
            }}
          >
            Chiama Ora
          </a>
        </div>
      </div>

      <style>{`
        @keyframes ciro-stripes {
          from { background-position: 0 0; }
          to   { background-position: 80px 80px; }
        }
        @media (prefers-reduced-motion: reduce) {
          [aria-hidden="true"][style*="ciro-stripes"] {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}

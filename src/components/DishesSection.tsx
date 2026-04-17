'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DISHES = [
  {
    src: 'https://lesultan-uploads.s3.eu-west-3.amazonaws.com/img/1773437137_Braisepture.PNG',
    name: 'KEBAB NEL PANE',
    sub: 'Classico · dal 2004',
    area: '1 / 1 / 3 / 3',   // grid-area: row-start / col-start / row-end / col-end
    aspect: '4 / 3',
    rotate: '-1.5deg',
    from: { x: -80, y: 0 },
  },
  {
    src: 'https://lesultan-uploads.s3.eu-west-3.amazonaws.com/img/1773436587_CDandapture.PNG',
    name: 'KEBAB NEL PIATTO',
    sub: 'Generoso · fatto a mano',
    area: '1 / 3 / 2 / 4',
    aspect: '3 / 4',
    rotate: '2deg',
    from: { x: 0, y: -60 },
  },
  {
    src: 'https://lesultan-uploads.s3.eu-west-3.amazonaws.com/img/1773513855_78962e.PNG',
    name: 'DÜRÜM',
    sub: 'Avvolto · croccante',
    area: '2 / 3 / 3 / 4',
    aspect: '3 / 4',
    rotate: '-0.8deg',
    from: { x: 80, y: 0 },
  },
  {
    src: 'https://lesultan-uploads.s3.eu-west-3.amazonaws.com/img/1773308275_Captxc78ure.PNG',
    name: 'MISTO',
    sub: 'Abbondante · bilanciato',
    area: '3 / 1 / 4 / 2',
    aspect: '1 / 1',
    rotate: '1.5deg',
    from: { x: -60, y: 60 },
  },
  {
    src: 'https://lesultan-uploads.s3.eu-west-3.amazonaws.com/img/1774345209_sane4e.PNG',
    name: 'FALAFEL',
    sub: 'Vegetariano · speziato',
    area: '3 / 2 / 4 / 4',
    aspect: '16 / 9',
    rotate: '-1deg',
    from: { x: 60, y: 60 },
  },
];

export default function DishesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section) return;

    const triggers: ScrollTrigger[] = [];

    // Headline words stagger from y
    if (headRef.current) {
      const words = headRef.current.querySelectorAll<HTMLSpanElement>('.dish-word');
      gsap.set(words, { y: 48, opacity: 0 });
      triggers.push(
        ScrollTrigger.create({
          trigger: headRef.current,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            if (reduced) { gsap.set(words, { y: 0, opacity: 1 }); return; }
            gsap.to(words, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' });
          },
        }),
      );
    }

    // Each dish card
    const cards = section.querySelectorAll<HTMLDivElement>('.dish-card');
    cards.forEach((card, i) => {
      const { x, y } = DISHES[i].from;
      const rot = parseFloat(DISHES[i].rotate);

      gsap.set(card, { x, y, opacity: 0, rotation: rot * 1.5, scale: 0.92 });

      triggers.push(
        ScrollTrigger.create({
          trigger: card,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            if (reduced) {
              gsap.set(card, { x: 0, y: 0, opacity: 1, rotation: rot, scale: 1 });
              return;
            }
            gsap.to(card, {
              x: 0, y: 0, opacity: 1,
              rotation: rot,
              scale: 1,
              duration: 0.85,
              delay: i * 0.08,
              ease: 'power3.out',
            });
          },
        }),
      );

      // Image scale on hover (set up via CSS transform — GSAP handles entrance only)
    });

    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: '#1A1A1A',
        padding: 'clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>

        {/* Eyebrow + headline */}
        <div ref={headRef} style={{ marginBottom: 'clamp(40px, 6vw, 72px)' }}>
          <p style={{
            fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            color: '#FF9F1C',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            margin: '0 0 16px',
          }}>
            Il nostro menù
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 0.25em' }}>
            {'I PIATTI DI CIRO'.split(' ').map((w) => (
              <span
                key={w}
                className="dish-word"
                style={{
                  display: 'inline-block',
                  fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                  fontSize: 'clamp(2.8rem, 7vw, 7rem)',
                  color: '#FAFAFA',
                  letterSpacing: '0.02em',
                  lineHeight: 0.95,
                }}
              >
                {w}
              </span>
            ))}
          </div>
        </div>

        {/* Asymmetric dish grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'auto auto auto',
            gap: 'clamp(12px, 2vw, 24px)',
          }}
          className="dishes-grid"
        >
          {DISHES.map((dish, i) => (
            <div
              key={dish.name}
              className="dish-card"
              style={{
                gridArea: dish.area,
                position: 'relative',
                borderRadius: 4,
                overflow: 'hidden',
                cursor: 'default',
                transform: `rotate(${dish.rotate})`,
              }}
              onMouseEnter={(e) => {
                const img = (e.currentTarget as HTMLDivElement).querySelector<HTMLImageElement>('.dish-img');
                if (img) gsap.to(img, { scale: 1.06, duration: 0.6, ease: 'power2.out' });
              }}
              onMouseLeave={(e) => {
                const img = (e.currentTarget as HTMLDivElement).querySelector<HTMLImageElement>('.dish-img');
                if (img) gsap.to(img, { scale: 1, duration: 0.6, ease: 'power2.out' });
              }}
            >
              {/* Image */}
              <div style={{ aspectRatio: dish.aspect, overflow: 'hidden', position: 'relative' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dish.src}
                  alt={dish.name}
                  className="dish-img"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transformOrigin: 'center center',
                  }}
                />
                {/* Gradient overlay */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)',
                  pointerEvents: 'none',
                }} />
                {/* Accent bar top-left */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: 4,
                  height: '100%',
                  background: '#E63946',
                  opacity: 0.85,
                }} />
              </div>

              {/* Dish info */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: 'clamp(16px, 2.5vw, 28px)',
              }}>
                <p style={{
                  fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                  fontSize: 11,
                  fontWeight: 600,
                  color: '#FF9F1C',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  margin: '0 0 6px',
                }}>
                  {dish.sub}
                </p>
                <p style={{
                  fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                  fontSize: 'clamp(1.6rem, 3.5vw, 3rem)',
                  color: '#FAFAFA',
                  letterSpacing: '0.03em',
                  lineHeight: 0.95,
                  margin: 0,
                }}>
                  {dish.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ marginTop: 'clamp(40px, 6vw, 72px)', textAlign: 'center' }}>
          <a
            href="#menu"
            style={{
              fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: '#FAFAFA',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              borderBottom: '1px solid rgba(250,250,250,0.3)',
              paddingBottom: 3,
              transition: 'color 0.2s, border-color 0.2s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = '#E63946';
              (e.currentTarget as HTMLAnchorElement).style.borderColor = '#E63946';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = '#FAFAFA';
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(250,250,250,0.3)';
            }}
          >
            Scopri il menu completo →
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .dishes-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .dish-card {
            grid-area: auto !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}

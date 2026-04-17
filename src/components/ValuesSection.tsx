'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_TEXT =
  'INGREDIENTI FRESCHI\u00a0\u00a0·\u00a0\u00a0HALAL CERTIFICATO\u00a0\u00a0·\u00a0\u00a0CONSEGNA A DOMICILIO\u00a0\u00a0·\u00a0\u00a0DAL 2004\u00a0\u00a0·\u00a0\u00a0';

const VALUES = [
  {
    num: '01',
    title: 'INGREDIENTI\nFRESCHI',
    desc: 'Ogni mattina selezioniamo carni e verdure fresche dai mercati locali di Roma. Nessun compromesso sulla qualità.',
    accent: '#E63946',
  },
  {
    num: '02',
    title: 'HALAL\nCERTIFICATO',
    desc: 'Tutta la nostra carne è certificata Halal da organismi riconosciuti. Trasparenza totale, ogni giorno.',
    accent: '#FF9F1C',
  },
  {
    num: '03',
    title: 'CONSEGNA\nA DOMICILIO',
    desc: 'Portiamo Ciro direttamente a casa tua in tutta Roma. Caldo, fresco, come al banco — in 30 minuti.',
    accent: '#F4E04D',
  },
  {
    num: '04',
    title: 'DAL\n2004',
    desc: 'Vent\'anni di storia, sapore e passione nel cuore di Roma. Non siamo un trend. Siamo una tradizione.',
    accent: '#E63946',
  },
];

export default function ValuesSection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const headRef     = useRef<HTMLDivElement>(null);
  const itemsRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section) return;

    const triggers: ScrollTrigger[] = [];

    // Headline
    if (headRef.current) {
      const words = headRef.current.querySelectorAll<HTMLSpanElement>('.val-word');
      gsap.set(words, { y: 44, opacity: 0 });
      triggers.push(
        ScrollTrigger.create({
          trigger: headRef.current,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            if (reduced) { gsap.set(words, { y: 0, opacity: 1 }); return; }
            gsap.to(words, { y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'power3.out' });
          },
        }),
      );
    }

    // Value items — odd from left, even from right
    if (itemsRef.current) {
      const items = itemsRef.current.querySelectorAll<HTMLDivElement>('.val-item');
      items.forEach((item, i) => {
        const dir = i % 2 === 0 ? -80 : 80;
        gsap.set(item, { x: dir, opacity: 0 });
        triggers.push(
          ScrollTrigger.create({
            trigger: item,
            start: 'top 88%',
            once: true,
            onEnter: () => {
              if (reduced) { gsap.set(item, { x: 0, opacity: 1 }); return; }
              gsap.to(item, { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.05 });
            },
          }),
        );
      });
    }

    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: '#111111',
        overflow: 'hidden',
        padding: 'clamp(80px, 10vw, 140px) 0',
      }}
    >
      {/* Marquee strip */}
      <div style={{
        borderTop: '1px solid rgba(250,250,250,0.08)',
        borderBottom: '1px solid rgba(250,250,250,0.08)',
        padding: '18px 0',
        overflow: 'hidden',
        marginBottom: 'clamp(60px, 9vw, 120px)',
        background: 'rgba(230,57,70,0.04)',
      }}>
        <div style={{ display: 'flex', width: 'max-content', animation: 'ciro-marquee 22s linear infinite' }}>
          {[0, 1].map((copy) => (
            <span
              key={copy}
              style={{
                fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                fontSize: 'clamp(1.1rem, 2.4vw, 2rem)',
                color: 'rgba(250,250,250,0.18)',
                letterSpacing: '0.12em',
                whiteSpace: 'nowrap',
                paddingRight: '4vw',
              }}
            >
              {MARQUEE_TEXT}
            </span>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(24px, 5vw, 80px)' }}>

        {/* Headline */}
        <div ref={headRef} style={{ marginBottom: 'clamp(48px, 7vw, 96px)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 0.3em', alignItems: 'baseline' }}>
            {'PERCHÉ CIRO?'.split(' ').map((w) => (
              <span
                key={w}
                className="val-word"
                style={{
                  display: 'inline-block',
                  fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                  fontSize: 'clamp(3rem, 8vw, 8rem)',
                  color: '#FAFAFA',
                  letterSpacing: '0.02em',
                  lineHeight: 0.92,
                }}
              >
                {w}
              </span>
            ))}
          </div>
          <p style={{
            fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
            fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
            color: 'rgba(250,250,250,0.45)',
            margin: '20px 0 0',
            maxWidth: 520,
            lineHeight: 1.7,
          }}>
            Quattro promesse che rispettiamo ogni giorno, in ogni sede, da vent'anni.
          </p>
        </div>

        {/* Value items */}
        <div
          ref={itemsRef}
          style={{ display: 'flex', flexDirection: 'column', gap: 0 }}
        >
          {VALUES.map((v, i) => (
            <div
              key={v.num}
              className="val-item"
              style={{
                display: 'grid',
                gridTemplateColumns: 'clamp(60px,10vw,120px) 1fr clamp(200px,30vw,420px)',
                alignItems: 'start',
                padding: 'clamp(28px, 4vw, 48px) 0',
                borderBottom: '1px solid rgba(250,250,250,0.07)',
                gap: 'clamp(16px, 4vw, 48px)',
              }}
            >
              {/* Number */}
              <span style={{
                fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                fontSize: 'clamp(1.8rem, 4vw, 4rem)',
                color: v.accent,
                lineHeight: 1,
                opacity: 0.5,
              }}>
                {v.num}
              </span>

              {/* Title */}
              <p style={{
                fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                fontSize: 'clamp(2rem, 5.5vw, 5.5rem)',
                color: '#FAFAFA',
                lineHeight: 0.92,
                letterSpacing: '0.02em',
                margin: 0,
                whiteSpace: 'pre-line',
              }}>
                {v.title}
              </p>

              {/* Description */}
              <p style={{
                fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                fontSize: 'clamp(0.85rem, 1.2vw, 0.98rem)',
                color: 'rgba(250,250,250,0.5)',
                lineHeight: 1.75,
                margin: '0.3em 0 0',
              }}>
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes ciro-marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @media (max-width: 768px) {
          .val-item {
            grid-template-columns: clamp(48px,12vw,80px) 1fr !important;
          }
          .val-item > p:last-child {
            grid-column: 1 / -1;
            margin-top: 12px !important;
          }
        }
      `}</style>
    </section>
  );
}

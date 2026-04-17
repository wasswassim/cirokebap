'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const TOTAL_FRAMES = 192;
const frameSrc = (i: number) =>
  `/frames/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;

/** Typewriter animation — types 3 sentences one by one */
function createTypewriterTimeline(el: HTMLSpanElement): gsap.core.Timeline {
  const sentences = [
    'Ingredienti freschi.',
    'Carne di prima qualità.',
    'Il kebab autentico di Roma.',
  ];
  const tl = gsap.timeline();
  sentences.forEach((sentence, i) => {
    const prefix = sentences.slice(0, i).join('\n') + (i > 0 ? '\n' : '');
    const proxy  = { n: 0 };
    tl.to(proxy, {
      n: sentence.length,
      duration: sentence.length * 0.045,
      ease: 'none',
      onUpdate() { el.textContent = prefix + sentence.slice(0, Math.round(proxy.n)); },
    });
    if (i < sentences.length - 1) tl.to({}, { duration: 0.6 }); // pause between sentences
  });
  return tl;
}

/** object-fit: cover draw onto canvas */
function drawFrameOnCanvas(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  if (!(img instanceof HTMLImageElement)) return;
  if (!img.complete || img.naturalWidth === 0) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const scale = Math.max(
    canvas.width  / img.naturalWidth,
    canvas.height / img.naturalHeight,
  );
  const x = (canvas.width  - img.naturalWidth  * scale) / 2;
  const y = (canvas.height - img.naturalHeight * scale) / 2;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  try {
    ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale);
  } catch (e) {
    console.error('Canvas draw error:', e);
  }
}

export default function Hero() {
  const sectionRef  = useRef<HTMLElement>(null);
  const stickyRef   = useRef<HTMLDivElement>(null);
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const overlayRef  = useRef<HTMLDivElement>(null);
  const textRef     = useRef<HTMLDivElement>(null);
  const eyebrowRef  = useRef<HTMLDivElement>(null);
  const line1Ref    = useRef<HTMLDivElement>(null);
  const line2Ref    = useRef<HTMLDivElement>(null);
  const sublineRef  = useRef<HTMLParagraphElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);

  const text2Ref        = useRef<HTMLDivElement>(null);
  const dal2004Ref      = useRef<HTMLDivElement>(null);
  const typewriterRef   = useRef<HTMLSpanElement>(null);
  const text2EnteredRef = useRef(false);
  const typewriterTlRef = useRef<gsap.core.Timeline | null>(null);

  const text3Ref        = useRef<HTMLDivElement>(null);
  const ordinaOraRef    = useRef<HTMLDivElement>(null);
  const text3EnteredRef = useRef(false);

  const imagesRef       = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef          = useRef<number>(0);
  const loadedCountRef  = useRef(0);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded]         = useState(false);

  // ── Effect 1: preload all frames + handle canvas sizing ─────────────────
  useEffect(() => {
    let mounted = true;
    const images: HTMLImageElement[] = [];

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const cur = imagesRef.current[currentFrameRef.current];
      if (cur?.complete) drawFrameOnCanvas(canvas, cur);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const advance = () => {
        if (!mounted) return;
        loadedCountRef.current++;
        setLoadProgress(Math.round((loadedCountRef.current / TOTAL_FRAMES) * 100));
        if (loadedCountRef.current === TOTAL_FRAMES) {
          imagesRef.current = images;
          setIsLoaded(true);
          const canvas = canvasRef.current;
          if (canvas) drawFrameOnCanvas(canvas, images[0]);
        }
      };
      img.onload  = () => advance();
      img.onerror = () => {
        console.error(`Frame failed to load: ${frameSrc(i)}`);
        advance(); // still count it so the loader doesn't hang
      };
      img.src = frameSrc(i);
      images.push(img);
    }

    return () => {
      mounted = false;
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // ── Effect 2: GSAP entrance + scroll-driven frame scrubbing ─────────────
  useEffect(() => {
    if (!isLoaded) return;

    gsap.registerPlugin(ScrollTrigger);

    const section  = sectionRef.current;
    const sticky   = stickyRef.current;
    const canvas   = canvasRef.current;
    const overlay  = overlayRef.current;
    const text     = textRef.current;
    const eyebrow  = eyebrowRef.current;
    const line1    = line1Ref.current;
    const line2    = line2Ref.current;
    const subline  = sublineRef.current;
    const cta      = ctaRef.current;
    const text2    = text2Ref.current;
    const dal2004  = dal2004Ref.current;
    const tw       = typewriterRef.current;
    const text3    = text3Ref.current;
    const ordinaOra = ordinaOraRef.current;

    if (!section || !sticky || !canvas || !overlay ||
        !text || !eyebrow || !line1 || !line2 || !subline || !cta ||
        !text2 || !dal2004 || !tw || !text3 || !ordinaOra) return;

    // Responsive section height
    section.style.height = window.innerWidth < 768 ? '300vh' : '500vh';

    // Draw frame 0 now that GSAP is ready
    drawFrameOnCanvas(canvas, imagesRef.current[0]);

    // ── Entrance animation ─────────────────────────────────────────────────
    const words1 = line1.querySelectorAll<HTMLSpanElement>('.word');
    const words2 = line2.querySelectorAll<HTMLSpanElement>('.word');

    gsap.set([eyebrow, words1, words2, subline, cta], { y: 56, opacity: 0 });

    const entranceTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    entranceTl
      .to(eyebrow, { y: 0, opacity: 1, duration: 0.6 })
      .to(words1,  { y: 0, opacity: 1, duration: 0.85, stagger: 0.11 }, '-=0.2')
      .to(words2,  { y: 0, opacity: 1, duration: 0.85, stagger: 0.11 }, '-=0.55')
      .to(subline, { y: 0, opacity: 1, duration: 0.6 }, '-=0.35')
      .to(cta,     { y: 0, opacity: 1, duration: 0.6 }, '-=0.35');

    // ── Scroll-driven frame scrubbing ──────────────────────────────────────
    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;

        // 1. Frame via rAF — only schedule a draw when index changes
        const frameIndex = Math.min(
          Math.round(p * (TOTAL_FRAMES - 1)),
          TOTAL_FRAMES - 1,
        );
        if (frameIndex !== currentFrameRef.current) {
          currentFrameRef.current = frameIndex;
          cancelAnimationFrame(rafRef.current);
          rafRef.current = requestAnimationFrame(() => {
            drawFrameOnCanvas(canvas, imagesRef.current[frameIndex]);
          });
        }

        // 2. First text: visible 0%→28%, fade out 28%→33%
        gsap.set(text, {
          opacity: p < 0.28 ? 1 : Math.max(0, 1 - (p - 0.28) / 0.05),
        });

        // 3a. Second overlay: fade in 33%→38%, visible 38%→62%, fade out 62%→67%
        if (p >= 0.33 && p < 0.67) {
          if (!text2EnteredRef.current) {
            text2EnteredRef.current = true;
            gsap.set(dal2004, { y: 56, opacity: 0 });
            gsap.to(dal2004,  { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' });
            typewriterTlRef.current?.kill();
            tw.textContent = '';
            typewriterTlRef.current = createTypewriterTimeline(tw);
          }
          let o2 = 1;
          if (p < 0.38)      o2 = (p - 0.33) / 0.05;
          else if (p >= 0.62) o2 = Math.max(0, 1 - (p - 0.62) / 0.05);
          text2.style.opacity = String(o2);
        } else {
          if (text2EnteredRef.current) {
            text2EnteredRef.current = false;
            typewriterTlRef.current?.kill();
            typewriterTlRef.current = null;
            tw.textContent = '';
            gsap.set(dal2004, { y: 56, opacity: 0 });
          }
          text2.style.opacity = '0';
        }

        // 3b. Third overlay: fade in 67%→72%, visible 72%→95%, fade out 95%→100%
        if (p >= 0.67) {
          if (!text3EnteredRef.current) {
            text3EnteredRef.current = true;
            gsap.set(ordinaOra, { y: 56, opacity: 0 });
            gsap.to(ordinaOra,  { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' });
          }
          let o3 = 1;
          if (p < 0.72)      o3 = (p - 0.67) / 0.05;
          else if (p >= 0.95) o3 = Math.max(0, 1 - (p - 0.95) / 0.05);
          text3.style.opacity = String(o3);
        } else {
          if (text3EnteredRef.current) {
            text3EnteredRef.current = false;
            gsap.set(ordinaOra, { y: 56, opacity: 0 });
          }
          text3.style.opacity = '0';
        }

        // 3c. Overlay: 0.7 → 0.35 across full scroll, never below 0.35
        const alpha = 0.7 - p * 0.35;
        overlay.style.backgroundColor = `rgba(0,0,0,${alpha.toFixed(3)})`;

        // 4. Sticky bg shifts to white 90% → 100%
        sticky.style.backgroundColor = p > 0.9
          ? `rgba(255,255,255,${((p - 0.9) / 0.1).toFixed(3)})`
          : '#1A1A1A';
      },
    });

    return () => {
      entranceTl.kill();
      st.kill();
      typewriterTlRef.current?.kill();
    };
  }, [isLoaded]);

  return (
    <>
      {/* ── Loading screen ── */}
      {!isLoaded && (
        <div
          suppressHydrationWarning
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: '#1A1A1A',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
          }}
        >
          <span style={{
            fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            color: '#FAFAFA',
            letterSpacing: '0.1em',
          }}>
            CIRO KEBAP
          </span>

          {/* Progress track */}
          <div style={{
            width: 200,
            height: 2,
            background: 'rgba(250,250,250,0.1)',
            borderRadius: 2,
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: `${loadProgress}%`,
              background: '#E63946',
              borderRadius: 2,
              transition: 'width 0.1s linear',
            }} />
          </div>

          <span style={{
            fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
            fontSize: 12,
            color: 'rgba(250,250,250,0.35)',
            letterSpacing: '0.1em',
          }}>
            {loadProgress}%
          </span>
        </div>
      )}

      {/* ── 500vh scroll container ── */}
      <section
        ref={sectionRef}
        style={{ position: 'relative', height: '500vh' }}
      >
        {/* ── Sticky viewport ── */}
        <div
          ref={stickyRef}
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            width: '100%',
            overflow: 'hidden',
            backgroundColor: '#1A1A1A',
          }}
        >
          {/* Canvas — all frames drawn here */}
          <canvas
            ref={canvasRef}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              display: 'block',
            }}
          />

          {/* Dark overlay */}
          <div
            ref={overlayRef}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.7)',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          />

          {/* Text content */}
          <div
            ref={textRef}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 2,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 24px',
              textAlign: 'center',
            }}
          >
            {/* Eyebrow */}
            <div
              ref={eyebrowRef}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 24,
                padding: '6px 16px',
                border: '1px solid rgba(230,57,70,0.5)',
                borderRadius: 2,
                background: 'rgba(230,57,70,0.08)',
              }}
            >
              <span style={{
                width: 6, height: 6,
                borderRadius: '50%',
                background: '#E63946',
                display: 'inline-block',
                flexShrink: 0,
              }} />
              <span style={{
                fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                color: '#E63946',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
              }}>
                Street Food Artigianale
              </span>
            </div>

            {/* Headline line 1 */}
            <div ref={line1Ref} style={{ lineHeight: 0.9, marginBottom: 4 }}>
              {'IL KEBAB'.split(' ').map((word) => (
                <span
                  key={word}
                  className="word"
                  style={{
                    display: 'inline-block',
                    fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                    fontSize: 'clamp(4.5rem, 15vw, 13rem)',
                    color: '#FAFAFA',
                    letterSpacing: '0.02em',
                    marginRight: '0.15em',
                    lineHeight: 0.95,
                  }}
                >
                  {word}
                </span>
              ))}
            </div>

            {/* Headline line 2 */}
            <div ref={line2Ref} style={{ lineHeight: 0.9, marginBottom: 36 }}>
              {'DI ROMA'.split(' ').map((word, i) => (
                <span
                  key={word}
                  className="word"
                  style={{
                    display: 'inline-block',
                    fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                    fontSize: 'clamp(4.5rem, 15vw, 13rem)',
                    color: i === 1 ? '#E63946' : '#FAFAFA',
                    letterSpacing: '0.02em',
                    marginRight: '0.15em',
                    lineHeight: 0.95,
                  }}
                >
                  {word}
                </span>
              ))}
            </div>

            {/* Subline */}
            <p
              ref={sublineRef}
              style={{
                fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                fontSize: 'clamp(0.8rem, 1.8vw, 1.05rem)',
                color: 'rgba(250,250,250,0.75)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                margin: '0 0 40px',
              }}
            >
              Autentico dal 2004&nbsp;&nbsp;·&nbsp;&nbsp;7 Sedi a Roma&nbsp;&nbsp;·&nbsp;&nbsp;Halal
            </p>

            {/* CTA buttons */}
            <div
              ref={ctaRef}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                flexWrap: 'wrap',
              }}
            >
              <a
                href="/ordina"
                suppressHydrationWarning
                style={{
                  fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  padding: '14px 36px',
                  borderRadius: 4,
                  background: '#E63946',
                  color: '#FAFAFA',
                  textDecoration: 'none',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  transition: 'background 0.2s, transform 0.2s',
                  display: 'inline-block',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background = '#FF9F1C';
                  el.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background = '#E63946';
                  el.style.transform = 'translateY(0)';
                }}
              >
                Ordina Ora
              </a>

              <a
                href="/menu"
                suppressHydrationWarning
                style={{
                  fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  padding: '13px 36px',
                  borderRadius: 4,
                  background: 'transparent',
                  color: '#FAFAFA',
                  textDecoration: 'none',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  border: '1px solid rgba(250,250,250,0.45)',
                  transition: 'border-color 0.2s, color 0.2s, transform 0.2s',
                  display: 'inline-block',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = '#E63946';
                  el.style.color = '#E63946';
                  el.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = 'rgba(250,250,250,0.45)';
                  el.style.color = '#FAFAFA';
                  el.style.transform = 'translateY(0)';
                }}
              >
                Scopri il Menu
              </a>
            </div>
          </div>

          {/* ── Second overlay: "DAL 2004" + typewriter ── */}
          <div
            ref={text2Ref}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 2,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 24px',
              textAlign: 'center',
              opacity: 0,
              pointerEvents: 'none',
            }}
          >
            {/* DAL 2004 headline */}
            <div
              ref={dal2004Ref}
              style={{
                fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                fontSize: 'clamp(4.5rem, 15vw, 13rem)',
                color: '#E63946',
                letterSpacing: '0.02em',
                lineHeight: 0.95,
                marginBottom: 36,
              }}
            >
              DAL 2004
            </div>

            {/* Typewriter text + blinking cursor */}
            <div style={{
              fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
              fontSize: 20,
              color: 'rgba(255,255,255,0.85)',
              lineHeight: 1.7,
              display: 'inline-flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              maxWidth: 520,
            }}>
              <span
                ref={typewriterRef}
                style={{ whiteSpace: 'pre-line' }}
              />
              <span
                aria-hidden="true"
                style={{
                  color: '#E63946',
                  fontWeight: 300,
                  fontSize: 22,
                  lineHeight: 1.7,
                  animation: 'hero-cursor-blink 0.75s ease-in-out infinite',
                  display: 'inline-block',
                }}
              >
                |
              </span>
            </div>
          </div>

          {/* ── Third overlay: "ORDINA ORA" ── */}
          <div
            ref={text3Ref}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 2,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 24px',
              textAlign: 'center',
              opacity: 0,
              pointerEvents: 'none',
            }}
          >
            {/* ORDINA ORA headline */}
            <div
              ref={ordinaOraRef}
              style={{
                fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                fontSize: 'clamp(4.5rem, 15vw, 13rem)',
                color: '#FF9F1C',
                letterSpacing: '0.02em',
                lineHeight: 0.95,
                marginBottom: 36,
              }}
            >
              ORDINA ORA
            </div>

            {/* Subline */}
            <p style={{
              fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
              fontSize: 20,
              color: 'rgba(255,255,255,0.85)',
              margin: '0 0 40px',
              letterSpacing: '0.04em',
            }}>
              Consegniamo in tutta Roma
            </p>

            {/* Glovo button — pointerEvents re-enabled for this child */}
            <a
              href="/ordina"
              style={{
                fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                padding: '16px 44px',
                borderRadius: 4,
                background: '#E63946',
                color: '#FFFFFF',
                textDecoration: 'none',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                display: 'inline-block',
                animation: 'hero-glovo-pulse 2s ease-in-out infinite',
                pointerEvents: 'auto',
              }}
            >
              Ordina su Glovo
            </a>
          </div>

          {/* Scroll indicator */}
          <div style={{
            position: 'absolute',
            bottom: 32,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            opacity: 0.45,
            pointerEvents: 'none',
          }}>
            <span style={{
              fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
              fontSize: 11,
              letterSpacing: '0.2em',
              color: '#FAFAFA',
              textTransform: 'uppercase',
            }}>
              Scorri
            </span>
            <div style={{
              width: 1,
              height: 40,
              background: 'linear-gradient(to bottom, #FAFAFA, transparent)',
            }} />
          </div>
        </div>
      </section>

      <style>{`
        @keyframes hero-cursor-blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        @keyframes hero-glovo-pulse {
          0%, 100% { transform: scale(1);    box-shadow: 0 0 0 0   rgba(230,57,70,0.55); }
          50%       { transform: scale(1.05); box-shadow: 0 0 0 14px rgba(230,57,70,0);   }
        }
      `}</style>

      {/* ── After-frames white section ── */}
      <div style={{
        height: '100vh',
        background: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <h2 style={{
          fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
          fontSize: 'clamp(3rem, 8vw, 8rem)',
          color: '#1A1A1A',
          letterSpacing: '0.03em',
          textAlign: 'center',
          margin: 0,
        }}>
          Il Gusto Autentico
        </h2>
      </div>
    </>
  );
}

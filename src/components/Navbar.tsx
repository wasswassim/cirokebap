'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = ['Menu', 'Ristoranti', 'Ordina', 'Prenota'];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [lang, setLang] = useState<'IT' | 'EN'>('IT');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;

    // Set initial state explicitly so GSAP has a clean starting point
    gsap.set(bg, { opacity: 0 });

    const trigger = ScrollTrigger.create({
      start: 80,
      onEnter: () => {
        gsap.to(bg, {
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out',
        });
      },
      onLeaveBack: () => {
        gsap.to(bg, {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.out',
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <nav
        ref={navRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 40px',
        }}
      >
        {/* Background overlay — opacity animated by GSAP, avoids backdropFilter interpolation glitch */}
        <div
          ref={bgRef}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(26,26,26,0.95)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(230,57,70,0.2)',
            opacity: 0,
            zIndex: -1,
          }}
        />

        {/* Logo */}
        <a
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: 28, lineHeight: 1 }}>🔥</span>
          <span
            style={{
              fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
              fontSize: 32,
              lineHeight: 1,
              color: '#E63946',
              letterSpacing: '0.04em',
            }}
          >
            CIRO
          </span>
          <span
            style={{
              fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
              fontSize: 32,
              lineHeight: 1,
              color: '#FAFAFA',
              letterSpacing: '0.04em',
            }}
          >
            KEBAP
          </span>
        </a>

        {/* Desktop nav links */}
        <ul
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 32,
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
          className="desktop-nav"
        >
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                style={{
                  fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                  fontSize: 15,
                  color: 'rgba(250,250,250,0.8)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#E63946'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(250,250,250,0.8)'; }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side: lang toggle + CTA + hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}>

          {/* Language toggle — hidden on mobile */}
          <div
            className="desktop-nav"
            style={{ display: 'flex', alignItems: 'center', gap: 4 }}
          >
            {(['IT', 'EN'] as const).map((l) => (
              <button
                key={l}
                suppressHydrationWarning
                onClick={() => setLang(l)}
                style={{
                  fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: 4,
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: lang === l ? '#E63946' : 'transparent',
                  color: lang === l ? '#FAFAFA' : 'rgba(250,250,250,0.5)',
                  transition: 'background-color 0.2s, color 0.2s',
                }}
              >
                {l}
              </button>
            ))}
          </div>

          {/* CTA button — hidden on mobile */}
          <a
            href="#ordina"
            suppressHydrationWarning
            className="desktop-nav"
            style={{
              fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
              fontSize: 14,
              fontWeight: 600,
              padding: '10px 24px',
              borderRadius: 4,
              backgroundColor: '#E63946',
              color: '#FAFAFA',
              textDecoration: 'none',
              display: 'inline-block',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#FF9F1C'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#E63946'; }}
          >
            Ordina Ora
          </a>

          {/* Hamburger — visible only on mobile */}
          <button
            suppressHydrationWarning
            className="hamburger-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Apri menu"
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 4,
              display: 'none',
              flexDirection: 'column',
              gap: 5,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: 'block',
                  width: 24,
                  height: 2,
                  backgroundColor: '#FAFAFA',
                  borderRadius: 2,
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile full-screen overlay */}
      {menuOpen && (
        <div
          suppressHydrationWarning
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            backgroundColor: '#1A1A1A',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Close button */}
          <button
            suppressHydrationWarning
            onClick={() => setMenuOpen(false)}
            aria-label="Chiudi menu"
            style={{
              position: 'absolute',
              top: 24,
              right: 32,
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
              fontSize: 32,
              color: '#FAFAFA',
              lineHeight: 1,
            }}
          >
            ✕
          </button>

          {/* Mobile nav links */}
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
            }}
          >
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                    fontSize: 48,
                    color: '#FAFAFA',
                    textDecoration: 'none',
                    letterSpacing: '0.04em',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#E63946'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#FAFAFA'; }}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile CTA */}
          <a
            href="#ordina"
            suppressHydrationWarning
            onClick={() => setMenuOpen(false)}
            style={{
              position: 'absolute',
              bottom: 48,
              fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
              fontSize: 16,
              fontWeight: 600,
              padding: '14px 40px',
              borderRadius: 4,
              backgroundColor: '#E63946',
              color: '#FAFAFA',
              textDecoration: 'none',
            }}
          >
            Ordina Ora
          </a>
        </div>
      )}

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}

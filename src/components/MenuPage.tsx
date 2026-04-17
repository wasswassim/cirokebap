'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ── Types ────────────────────────────────────────────────────────────────────

type Category = 'Tutti' | 'Kebab' | 'Falafel' | 'Mix Grill' | 'Vegetariano' | 'Bevande';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: Exclude<Category, 'Tutti'>;
  badge?: string;
}

// ── Data ─────────────────────────────────────────────────────────────────────

const CATEGORY_COLORS: Record<string, string> = {
  Kebab:        '#E63946',
  Falafel:      '#FF9F1C',
  'Mix Grill':  '#F4E04D',
  Vegetariano:  '#69B578',
  Bevande:      '#4CC9F0',
};

const MENU_ITEMS: MenuItem[] = [
  // ── Kebab ──
  { id:  1, name: 'Kebab Classico',     category: 'Kebab',       price: '€5.50',  badge: '⭐ Popolare',  description: 'Manzo e agnello con cipolla, pomodoro, insalata e salsa yogurt in piadina artigianale.' },
  { id:  2, name: 'Kebab Pollo',        category: 'Kebab',       price: '€6.00',                         description: 'Petto di pollo marinato alle spezie orientali con verdure fresche e salsa tahini.' },
  { id:  3, name: 'Kebab Agnello',      category: 'Kebab',       price: '€7.50',                         description: 'Agnello tenero con sumac, cipolla rossa, pomodori secchi e salsa all\'aglio.' },
  { id:  4, name: 'Kebab Misto',        category: 'Kebab',       price: '€8.50',  badge: '⭐ Popolare',  description: 'Mix di manzo, agnello e pollo con verdure grigliate e doppia salsa della casa.' },
  { id:  5, name: 'Kebab Piccante',     category: 'Kebab',       price: '€6.50',  badge: '🌶️ Piccante', description: 'Carne speziata con peperoncini freschi, harissa tunisina e insalata croccante.' },
  { id:  6, name: 'Kebab Royal',        category: 'Kebab',       price: '€9.00',                         description: 'Carne selezionata con formaggio fuso, pomodoro grigliato e la nostra salsa speciale.' },
  { id:  7, name: 'Kebab in Pita',      category: 'Kebab',       price: '€6.00',                         description: 'Vitello in pane pita caldo con verdure di stagione e salsa tzatziki fatta in casa.' },
  { id:  8, name: 'Kebab Box',          category: 'Kebab',       price: '€8.00',                         description: 'Carne mista su riso basmati profumato con insalata fresca e salsa yogurt.' },
  // ── Falafel ──
  { id:  9, name: 'Falafel Wrap',       category: 'Falafel',     price: '€5.50',  badge: '🌱 Veg',       description: 'Falafel di ceci croccanti con tahini, pomodoro, cetriolo e insalata in piadina morbida.' },
  { id: 10, name: 'Falafel Piatto',     category: 'Falafel',     price: '€7.50',  badge: '⭐ Popolare',  description: 'Sei falafel dorati serviti con hummus, tabouleh fresco e pane pita appena sfornato.' },
  { id: 11, name: 'Falafel con Hummus', category: 'Falafel',     price: '€6.50',  badge: '🌱 Veg',       description: 'Falafel croccanti su letto di hummus cremoso con olio d\'oliva e paprika affumicata.' },
  { id: 12, name: 'Falafel Piccante',   category: 'Falafel',     price: '€5.50',  badge: '🌶️ Piccante', description: 'Falafel alle spezie con harissa marocchina, carote in agrodolce e coriandolo fresco.' },
  { id: 13, name: 'Falafel Box',        category: 'Falafel',     price: '€7.00',  badge: '🌱 Veg',       description: 'Otto falafel su riso basmati con verdure grigliate, salsa tahini e spicchio di limone.' },
  // ── Mix Grill ──
  { id: 14, name: 'Grill Classico',     category: 'Mix Grill',   price: '€12.00', badge: '⭐ Popolare',  description: 'Spiedini di pollo e agnello con verdure grigliate, riso pilaf e salsa tzatziki.' },
  { id: 15, name: 'Grill Reale',        category: 'Mix Grill',   price: '€14.00',                        description: 'Selezione di carni miste — vitello, agnello e pollo — con contorno ricco e pane caldo.' },
  { id: 16, name: 'Grill Agnello',      category: 'Mix Grill',   price: '€13.00',                        description: 'Costolette di agnello marinate al rosmarino con patate arrosto e insalata verde.' },
  { id: 17, name: 'Grill Pollo',        category: 'Mix Grill',   price: '€9.00',                         description: 'Spiedini di pollo alla brace con mais grigliato, coleslaw e salsa allo yogurt.' },
  // ── Vegetariano ──
  { id: 18, name: 'Hummus della Casa',  category: 'Vegetariano', price: '€5.00',  badge: '🌱 Veg',       description: 'Hummus cremoso con olio d\'oliva extravergine, ceci interi, paprika e pane pita caldo.' },
  { id: 19, name: 'Fattoush',           category: 'Vegetariano', price: '€5.50',  badge: '🌱 Veg',       description: 'Insalata di pane croccante con pomodori, cetrioli, ravanelli e condimento al limone.' },
  { id: 20, name: 'Veggie Wrap',        category: 'Vegetariano', price: '€7.00',  badge: '🌱 Veg',       description: 'Verdure grigliate di stagione, halloumi, hummus e mix di erbe in piadina morbida.' },
  { id: 21, name: 'Piatto Meze',        category: 'Vegetariano', price: '€7.00',  badge: '🌱 Veg',       description: 'Selezione di hummus, baba ganoush, tabouleh e falafel con pane pita fresco.' },
  // ── Bevande ──
  { id: 22, name: 'Ayran',              category: 'Bevande',     price: '€2.50',                         description: 'Yogurt salato fresco — la bevanda tradizionale del kebab, rinfrescante e genuina.' },
  { id: 23, name: 'Coca Cola',          category: 'Bevande',     price: '€2.00',                         description: 'Lattina ghiacciata 33cl, servita fredda.' },
  { id: 24, name: 'Acqua Naturale',     category: 'Bevande',     price: '€1.50',                         description: 'Bottiglia da 50cl, naturale.' },
  { id: 25, name: 'Acqua Frizzante',    category: 'Bevande',     price: '€1.50',                         description: 'Bottiglia da 50cl, frizzante.' },
  { id: 26, name: 'Succo di Frutta',    category: 'Bevande',     price: '€3.50',                         description: 'Succo artigianale — mango, arancia o melagrana, 25cl, senza zuccheri aggiunti.' },
  { id: 27, name: 'Tè Freddo alla Menta', category: 'Bevande',   price: '€2.50',                         description: 'Tè verde alla menta ghiacciato, dolcificato naturalmente con miele di acacia.' },
];

const CATEGORIES: Category[] = ['Tutti', 'Kebab', 'Falafel', 'Mix Grill', 'Vegetariano', 'Bevande'];

// ── Component ─────────────────────────────────────────────────────────────────

export default function MenuPage() {
  const heroTitleRef  = useRef<HTMLHeadingElement>(null);
  const heroSubRef    = useRef<HTMLParagraphElement>(null);
  const filterBarRef  = useRef<HTMLDivElement>(null);
  const cardRefs      = useRef<(HTMLDivElement | null)[]>([]);
  const currentFilterRef = useRef<Category>('Tutti');
  const isFilteringRef   = useRef(false);

  const [activeFilter, setActiveFilter] = useState<Category>('Tutti');

  // ── Page-load animations ─────────────────────────────────────────────────
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const title     = heroTitleRef.current;
    const sub       = heroSubRef.current;
    const filterBar = filterBarRef.current;
    const cards     = cardRefs.current.filter(Boolean) as HTMLDivElement[];

    if (!title || !sub || !filterBar) return;

    if (reduced) {
      gsap.set([title, sub, filterBar, ...cards], { opacity: 1, y: 0, scale: 1 });
      return;
    }

    // Hero text entrance
    gsap.set([title, sub, filterBar], { opacity: 0, y: 32 });
    gsap.to([title, sub, filterBar], {
      opacity: 1, y: 0,
      duration: 0.65, stagger: 0.1, ease: 'power3.out', delay: 0.05,
    });

    // Cards entrance via ScrollTrigger.batch
    gsap.set(cards, { opacity: 0, y: 40, scale: 0.97 });
    ScrollTrigger.batch(cards, {
      onEnter: (batch) => gsap.to(batch, {
        opacity: 1, y: 0, scale: 1,
        duration: 0.5, stagger: 0.05, ease: 'power3.out',
      }),
      start: 'top 92%',
      once: true,
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  // ── Filter ───────────────────────────────────────────────────────────────
  const handleFilter = useCallback((newFilter: Category) => {
    if (newFilter === currentFilterRef.current || isFilteringRef.current) return;

    isFilteringRef.current = true;
    const cards     = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    const oldFilter = currentFilterRef.current;

    const wasShown = (c: HTMLDivElement) => oldFilter === 'Tutti' || c.dataset.category === oldFilter;
    const willShow = (c: HTMLDivElement) => newFilter === 'Tutti' || c.dataset.category === newFilter;

    const toHide = cards.filter((c) =>  wasShown(c) && !willShow(c));
    const toShow = cards.filter((c) => !wasShown(c) &&  willShow(c));

    currentFilterRef.current = newFilter;
    setActiveFilter(newFilter);

    const animateIn = () => {
      toShow.forEach((card) => {
        card.style.display = 'flex';
        gsap.set(card, { opacity: 0, scale: 0.88, y: 20 });
      });
      if (toShow.length > 0) {
        gsap.to(toShow, {
          opacity: 1, scale: 1, y: 0,
          duration: 0.35, stagger: 0.04, ease: 'power3.out',
          onComplete: () => { isFilteringRef.current = false; },
        });
      } else {
        isFilteringRef.current = false;
      }
    };

    if (toHide.length > 0) {
      gsap.to(toHide, {
        opacity: 0, scale: 0.88, y: -8,
        duration: 0.22, ease: 'power2.in', stagger: 0.02,
        onComplete: () => {
          toHide.forEach((c) => { c.style.display = 'none'; });
          animateIn();
        },
      });
    } else {
      animateIn();
    }
  }, []);

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: '100vh', background: '#1A1A1A' }}>

      {/* ── Hero bar ── */}
      <div style={{
        background: '#1A1A1A',
        paddingTop: 'calc(72px + 72px)',
        paddingBottom: 72,
        paddingLeft: 'clamp(24px, 5vw, 80px)',
        paddingRight: 'clamp(24px, 5vw, 80px)',
        textAlign: 'center',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <h1
          ref={heroTitleRef}
          style={{
            fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
            fontSize: 'clamp(3.5rem, 11vw, 9rem)',
            color: '#FFFFFF',
            letterSpacing: '0.04em',
            margin: '0 0 14px',
            lineHeight: 1,
          }}
        >
          IL NOSTRO{' '}
          <span style={{ color: '#E63946' }}>MENU</span>
        </h1>

        <p
          ref={heroSubRef}
          style={{
            fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
            fontSize: 'clamp(0.8rem, 1.6vw, 1rem)',
            color: 'rgba(255,255,255,0.5)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            margin: 0,
          }}
        >
          Tutto fresco. Tutto autentico.
        </p>
      </div>

      {/* ── Sticky filter bar ── */}
      <div
        ref={filterBarRef}
        className="menu-filter-bar"
        style={{
          position: 'sticky',
          top: 72,
          zIndex: 30,
          background: 'rgba(26,26,26,0.97)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          overflowX: 'auto',
        }}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '14px clamp(24px, 5vw, 80px)',
          minWidth: 'max-content',
        }}>
          {CATEGORIES.map((cat) => {
            const isActive = activeFilter === cat;
            const accentColor = cat === 'Tutti' ? '#E63946' : (CATEGORY_COLORS[cat] ?? '#E63946');
            return (
              <button
                key={cat}
                onClick={() => handleFilter(cat)}
                style={{
                  fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  padding: '8px 20px',
                  borderRadius: 4,
                  border: `1px solid ${isActive ? accentColor : 'rgba(255,255,255,0.12)'}`,
                  background: isActive ? accentColor : 'transparent',
                  color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.55)',
                  cursor: 'pointer',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  transition: 'background 0.2s, border-color 0.2s, color 0.2s',
                  flexShrink: 0,
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    const el = e.currentTarget;
                    el.style.borderColor = accentColor;
                    el.style.color = accentColor;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    const el = e.currentTarget;
                    el.style.borderColor = 'rgba(255,255,255,0.12)';
                    el.style.color = 'rgba(255,255,255,0.55)';
                  }
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Card grid ── */}
      <div
        className="menu-grid"
        style={{
          padding: 'clamp(32px, 5vw, 64px) clamp(24px, 5vw, 80px)',
        }}
      >
        {MENU_ITEMS.map((item, idx) => {
          const accentColor = CATEGORY_COLORS[item.category] ?? '#E63946';
          return (
            <div
              key={item.id}
              ref={(el) => { cardRefs.current[idx] = el; }}
              data-category={item.category}
              style={{
                background: '#222222',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 8,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                gsap.to(e.currentTarget, { y: -5, duration: 0.3, ease: 'power2.out' });
                e.currentTarget.style.borderColor = 'rgba(230,57,70,0.4)';
              }}
              onMouseLeave={(e) => {
                gsap.to(e.currentTarget, { y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
              }}
            >
              {/* Category accent band */}
              <div style={{ height: 4, background: accentColor, flexShrink: 0 }} />

              {/* Card body */}
              <div style={{
                padding: '18px 20px 22px',
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
              }}>
                {/* Top row: name + category pill */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 10,
                  marginBottom: 10,
                }}>
                  <h3 style={{
                    fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif",
                    fontSize: 22,
                    color: '#FFFFFF',
                    margin: 0,
                    letterSpacing: '0.04em',
                    lineHeight: 1.1,
                  }}>
                    {item.name}
                  </h3>
                  <span style={{
                    fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                    fontSize: 10,
                    fontWeight: 600,
                    color: accentColor,
                    background: `${accentColor}18`,
                    border: `1px solid ${accentColor}44`,
                    padding: '3px 9px',
                    borderRadius: 20,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    flexShrink: 0,
                    alignSelf: 'flex-start',
                    whiteSpace: 'nowrap',
                  }}>
                    {item.category}
                  </span>
                </div>

                {/* Description — 2-line clamp via className */}
                <p
                  className="menu-card-desc"
                  style={{
                    fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                    fontSize: 13,
                    color: 'rgba(255,255,255,0.55)',
                    margin: '0 0 16px',
                    lineHeight: 1.6,
                    flex: 1,
                  }}
                >
                  {item.description}
                </p>

                {/* Bottom row: badge + price */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 'auto',
                }}>
                  <span style={{
                    fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                    fontSize: 12,
                    color: 'rgba(255,255,255,0.4)',
                    minHeight: 18,
                  }}>
                    {item.badge ?? ''}
                  </span>
                  <span style={{
                    fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                    fontSize: 20,
                    fontWeight: 700,
                    color: '#E63946',
                    letterSpacing: '0.01em',
                  }}>
                    {item.price}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Footer strip ── */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '32px clamp(24px, 5vw, 80px)',
        textAlign: 'center',
      }}>
        <p style={{
          fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
          fontSize: 12,
          color: 'rgba(255,255,255,0.25)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          margin: 0,
        }}>
          Tutti i prezzi includono IVA · Prodotti freschi ogni giorno · Halal certificato
        </p>
      </div>

      <style>{`
        /* Hide scrollbar on filter bar */
        .menu-filter-bar::-webkit-scrollbar { display: none; }
        .menu-filter-bar { scrollbar-width: none; -ms-overflow-style: none; }

        /* Responsive grid */
        .menu-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(14px, 2vw, 22px);
        }
        @media (max-width: 1024px) {
          .menu-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .menu-grid { grid-template-columns: 1fr; }
        }

        /* 2-line description clamp */
        .menu-card-desc {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}

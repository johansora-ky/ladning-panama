import { useEffect, useRef, useState } from 'react'
import './App.css'

/* ============================================================
 * Hook: reveal on scroll using IntersectionObserver
 * ============================================================ */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  return { ref, visible }
}

/* ============================================================
 * Logo mark — stylized Y
 * ============================================================ */
function YackLogo({ size = 28 }: { size?: number }) {
  return (
    <span className="logo-mark" style={{ fontSize: size }}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <defs>
          <linearGradient id="ymark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E70F47" />
            <stop offset="100%" stopColor="#0046AD" />
          </linearGradient>
        </defs>
        <path
          d="M6 4 L20 22 L20 36 L24 36 L24 22 L38 4 L33 4 L22 18 L11 4 Z"
          fill="url(#ymark)"
        />
      </svg>
      <span className="logo-word">
        YACK<span className="logo-dot">.</span>
      </span>
    </span>
  )
}

/* ============================================================
 * Animated album mockup (pure CSS 3D)
 * ============================================================ */
function AlbumMockup() {
  return (
    <div className="album-stage" aria-hidden="true">
      <div className="album-shadow" />
      <div className="album">
        <div className="album-back">
          <div className="page page-1">
            <div className="sticker s1" />
            <div className="sticker s2" />
            <div className="sticker s3" />
            <div className="sticker s4" />
            <div className="sticker s5" />
            <div className="sticker s6" />
          </div>
          <div className="page page-2">
            <div className="sticker s1" />
            <div className="sticker s2" />
            <div className="sticker s3" />
            <div className="sticker s4" />
          </div>
        </div>
        <div className="album-cover">
          <div className="cover-noise" />
          <div className="cover-grid" />
          <div className="cover-badge">EDICIÓN MUNDIAL</div>
          <div className="cover-title">
            <span>YACK</span>
            <span className="cover-year">2026</span>
          </div>
          <div className="cover-foot">PANAMÁ · OFICIAL</div>
          <div className="cover-ball" />
        </div>
      </div>

      <div className="floating-tag tag-1">
        <span className="dot" /> EN VIVO
      </div>
      <div className="floating-tag tag-2">+120 STICKERS</div>
      <div className="floating-tag tag-3">⚽ GOL!</div>
    </div>
  )
}

/* ============================================================
 * Top navigation
 * ============================================================ */
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="nav-brand">
          <YackLogo />
        </a>
        <ul className="nav-links">
          <li>
            <a href="#mecanica">Mecánica</a>
          </li>
          <li>
            <a href="#tarjeta">Tarjeta Dorada</a>
          </li>
          <li>
            <a href="#agenda">Agenda</a>
          </li>
          <li>
            <a href="#terminos">T&amp;C</a>
          </li>
        </ul>
        <a href="#agenda" className="nav-cta">
          Ver puntos de venta
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </nav>
  )
}

/* ============================================================
 * Hero section
 * ============================================================ */
function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <div className="pitch-lines" />
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
        <div className="hero-noise" />
      </div>

      <div className="container hero-grid">
        <div className="hero-text">
          <span className="eyebrow">Campaña Mundial · Panamá 2026</span>

          <h1 className="hero-title">
            <span className="hero-line line-1">VIVE LA</span>
            <span className="hero-line line-2">
              <span className="word-magenta">EMOCIÓN</span>
            </span>
            <span className="hero-line line-3">
              DEL <span className="word-outline">MUNDIAL</span>
            </span>
            <span className="hero-line line-4">CON YACK.</span>
          </h1>

          <p className="hero-sub">
            Descubre cómo conseguir tu álbum, colecciona las baratijas oficiales
            y participa por experiencias exclusivas durante el mes más
            futbolero del año.
          </p>

          <div className="hero-cta">
            <a href="#agenda" className="btn btn-primary">
              <span>Ver puntos de venta</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href="#mecanica" className="btn btn-ghost">
              ¿Cómo funciona?
            </a>
          </div>

          <dl className="hero-stats">
            <div>
              <dt>40</dt>
              <dd>Días de campaña</dd>
            </div>
            <div>
              <dt>120+</dt>
              <dd>Stickers oficiales</dd>
            </div>
            <div>
              <dt>1</dt>
              <dd>Tiro al arco BTL</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual">
          <AlbumMockup />
        </div>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <div className="ticker-row" key={i}>
              <span>★ ÁLBUM YACK</span>
              <span>★ PANAMÁ 2026</span>
              <span>★ TARJETA DORADA</span>
              <span>★ TIRO AL ARCO</span>
              <span>★ RUTA MUNDIALISTA</span>
              <span>★ STICKERS OFICIALES</span>
              <span>★ EXPERIENCIAS BTL</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}

/* ============================================================
 * How it works (3 steps)
 * ============================================================ */
const STEPS = [
  {
    n: '01',
    title: 'Compra u Obtención',
    text: 'Por la compra de un producto seleccionado o mediante la aprobación de un crédito (según aplique en el punto de venta), recibes directamente tu Álbum YACK del Mundial.',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M4 8h24l-2 16H6L4 8Zm6-4h12v4M11 14v6M16 14v6M21 14v6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    n: '02',
    title: 'Coleccionables y Merch',
    text: 'Recibe baratijas y merchandising oficial — stickers, souvenirs y artículos promocionales — sujetos a disponibilidad y montos mínimos en cada punto.',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M16 4 8 8v8c0 5 3.5 9 8 12 4.5-3 8-7 8-12V8l-8-4Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="m12 16 3 3 5-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    n: '03',
    title: 'Dinámicas Adicionales',
    text: 'Potencia tu experiencia con la Ruta Mundialista y participa activamente en las encuestas oficiales en redes sociales para sumar souvenirs.',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle
          cx="16"
          cy="16"
          r="12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M16 4v24M4 16h24M7 8c4 4 14 4 18 0M7 24c4-4 14-4 18 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
]

function HowItWorks() {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <section className="how" id="mecanica" ref={ref}>
      <div className="container">
        <div className={`how-head ${visible ? 'is-visible' : ''}`}>
          <span className="eyebrow">¿Cómo funciona?</span>
          <h2>
            Tres pasos para vivir
            <br />
            <span className="word-magenta">el Mundial YACK.</span>
          </h2>
          <p className="how-lead">
            Una mecánica clara y gráfica para que el cliente acceda a sus
            beneficios sin fricción, desde la tienda hasta la experiencia BTL.
          </p>
        </div>

        <ol className={`how-grid ${visible ? 'is-visible' : ''}`}>
          {STEPS.map((s, i) => (
            <li
              className="step-card"
              key={s.n}
              style={{ '--i': i } as React.CSSProperties}
            >
              <div className="step-card-head">
                <span className="step-num">{s.n}</span>
                <span className="step-icon">{s.icon}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div className="step-card-bg" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ============================================================
 * Gold Card — premium BTL experience
 * ============================================================ */
function GoldCard() {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <section className="gold" id="tarjeta" ref={ref}>
      <div className="gold-bg" aria-hidden="true">
        <div className="gold-grid" />
        <div className="gold-glow" />
      </div>

      <div className={`container gold-inner ${visible ? 'is-visible' : ''}`}>
        <div className="gold-copy">
          <span className="eyebrow eyebrow-dark">Experiencia BTL exclusiva</span>
          <h2>
            La Tarjeta Dorada
            <br />
            <span className="word-magenta">cambia el juego.</span>
          </h2>
          <p>
            Algunos álbumes seleccionados esconden una Tarjeta Dorada. Si la
            encuentras, tienes acceso a una experiencia única en nuestros
            puntos de activación BTL en Panamá.
          </p>

          <ul className="gold-list">
            <li>
              <span className="bullet">01</span>
              <div>
                <strong>Presentación.</strong> Acude con tu tarjeta dorada
                física a los puntos de activación BTL autorizados.
              </div>
            </li>
            <li>
              <span className="bullet">02</span>
              <div>
                <strong>El reto «Tiro al arco».</strong> Tendrás un (1) intento
                único para patear al arco en la cancha habilitada del punto de
                venta.
              </div>
            </li>
            <li>
              <span className="bullet">03</span>
              <div>
                <strong>Premios instantáneos.</strong> Si anotas gol o si el
                tiro falla, ganas distintas variantes del merchandising oficial
                de la marca.
              </div>
            </li>
          </ul>

          <div className="gold-cta-row">
            <a href="#agenda" className="btn btn-primary">
              Ver puntos de activación
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <span className="gold-disclaimer">
              * Válida una sola vez, personal e intransferible.
            </span>
          </div>
        </div>

        <div className="gold-card-visual" aria-hidden="true">
          <div className="goal">
            <div className="goal-post left" />
            <div className="goal-post right" />
            <div className="goal-bar" />
            <div className="goal-net" />
            <div className="ball-shot">
              <div className="ball" />
            </div>
          </div>

          <div className="gcard">
            <div className="gcard-shine" />
            <div className="gcard-grain" />
            <div className="gcard-head">
              <span>YACK · PASS</span>
              <span className="gcard-dot" />
            </div>
            <div className="gcard-title">
              TARJETA
              <br />
              DORADA
            </div>
            <div className="gcard-foot">
              <span>ÚNICO USO</span>
              <span>PANAMÁ 2026</span>
            </div>
            <div className="gcard-chip" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
 * Schedule / Ruta Mundialista
 * ============================================================ */
const LOCATIONS = [
  { city: 'Ciudad de Panamá', spots: 12, note: 'Activación BTL completa' },
  { city: 'Colón', spots: 4, note: 'Entrega + redención' },
  { city: 'David, Chiriquí', spots: 5, note: 'Activación BTL completa' },
  { city: 'Santiago, Veraguas', spots: 3, note: 'Entrega de álbum' },
  { city: 'La Chorrera', spots: 4, note: 'Activación BTL completa' },
  { city: 'Penonomé', spots: 2, note: 'Entrega + redención' },
]

function Schedule() {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <section className="agenda" id="agenda" ref={ref}>
      <div className="container">
        <div className={`agenda-head ${visible ? 'is-visible' : ''}`}>
          <div>
            <span className="eyebrow">Agenda · Ruta Mundialista</span>
            <h2>
              Cuándo y dónde
              <br />
              <span className="word-magenta">vivirlo.</span>
            </h2>
          </div>
          <p>
            Consulta las fechas oficiales y los puntos autorizados para la
            entrega de álbumes y la activación BTL de la cancha de fútbol en
            todo Panamá.
          </p>
        </div>

        <div className={`agenda-grid ${visible ? 'is-visible' : ''}`}>
          <article className="card card-dates">
            <span className="card-tag">Vigencia</span>
            <div className="date-range">
              <div>
                <span className="date-label">Inicio</span>
                <span className="date-big">01 JUN</span>
                <span className="date-year">2026</span>
              </div>
              <span className="date-arrow" aria-hidden="true">
                →
              </span>
              <div>
                <span className="date-label">Cierre</span>
                <span className="date-big">10 JUL</span>
                <span className="date-year">2026</span>
              </div>
            </div>
            <p className="card-note">
              Redenciones disponibles hasta el 15 de julio de 2026.
            </p>
          </article>

          <article className="card card-social">
            <span className="card-tag">Redes Sociales</span>
            <h3>Encuestas oficiales</h3>
            <p>
              Participa en las encuestas integradas en redes para habilitar
              souvenirs adicionales en tu próxima visita.
            </p>
            <div className="social-row">
              <a href="#" aria-label="Instagram" className="social-chip">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
                Instagram
              </a>
              <a href="#" aria-label="TikTok" className="social-chip">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M14 4v9a4 4 0 1 1-4-4M14 4c.5 2 2 4 5 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                TikTok
              </a>
              <a href="#" aria-label="Facebook" className="social-chip">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M14 21v-7h2.5l.5-3.5H14V8c0-1 .5-2 2-2h1.5V3.2C17 3 15.7 3 15 3c-2.5 0-4 1.5-4 4v3.5H8.5V14H11v7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
                Facebook
              </a>
            </div>
          </article>

          <article className="card card-spots">
            <div className="card-spots-head">
              <span className="card-tag">Sucursales autorizadas</span>
              <h3>Encuentra tu punto.</h3>
            </div>

            <div className="search-row">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="m20 20-3.5-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="search"
                placeholder="Busca por ciudad, provincia o sucursal…"
                aria-label="Buscar sucursales"
              />
              <button type="button">Buscar</button>
            </div>

            <ul className="spots-list">
              {LOCATIONS.map((l) => (
                <li key={l.city}>
                  <div>
                    <strong>{l.city}</strong>
                    <span>{l.note}</span>
                  </div>
                  <span className="spot-count">
                    {l.spots}
                    <em>puntos</em>
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
 * Footer with T&C
 * ============================================================ */
const TERMS = [
  'La tarjeta dorada es estrictamente personal e intransferible, válida para su uso una sola vez por cliente.',
  'La campaña aplica única y exclusivamente durante las fechas vigentes (01 de junio al 10 de julio de 2026).',
  'La entrega de premios y merchandising oficial está sujeta a la disponibilidad de stock en el punto de venta respectivo.',
  'La participación en cualquiera de las actividades del sitio o puntos físicos implica la aceptación absoluta de las condiciones de la dinámica comercial.',
  'Deslinde legal estándar para Panamá y logotipos de las marcas participantes.',
]

function Footer() {
  return (
    <footer className="footer" id="terminos">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <YackLogo size={32} />
            <p>
              Campaña comercial mundialista — Álbum YACK Panamá. Una experiencia
              local con vocación regional.
            </p>
          </div>
          <div className="footer-meta">
            <div>
              <span>Vigencia</span>
              <strong>01 jun – 10 jul 2026</strong>
            </div>
            <div>
              <span>Redenciones</span>
              <strong>hasta 15 jul 2026</strong>
            </div>
            <div>
              <span>Fase</span>
              <strong>Piloto Panamá</strong>
            </div>
          </div>
        </div>

        <div className="footer-terms">
          <h4>Términos y condiciones</h4>
          <ul>
            {TERMS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <div className="footer-bottom">
          <span>© 2026 YACK · Todos los derechos reservados.</span>
          <span className="footer-disclaimer">
            Documento técnico confidencial — Campaña Álbum YACK 2026.
          </span>
        </div>
      </div>
    </footer>
  )
}

/* ============================================================
 * App
 * ============================================================ */
export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <GoldCard />
        <Schedule />
      </main>
      <Footer />
    </>
  )
}

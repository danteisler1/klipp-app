'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import SalonCard from '@/components/SalonCard'
import StylistCard from '@/components/StylistCard'
import PostCard from '@/components/PostCard'
import { salons, stylists, posts } from '@/lib/data'

export default function HomePage() {
  useEffect(() => {
    let ctx: { revert: () => void } | undefined

    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        // ── Hero entrance timeline ──────────────────────────────────────
        const tl = gsap.timeline({ delay: 0.15, defaults: { ease: 'power3.out' } })

        tl.from('.js-hero-eyebrow', { y: -28, opacity: 0, duration: 0.7 })
          .from('.js-hero-title',  { y: 60,  opacity: 0, duration: 1.0 }, '-=0.4')
          .from('.js-hero-lead',   { y: 35,  opacity: 0, duration: 0.8 }, '-=0.55')
          .from('.js-hero-cta > *', { y: 24, opacity: 0, stagger: 0.12, duration: 0.65 }, '-=0.5')
          .from('.js-stat',        { y: 22,  opacity: 0, stagger: 0.1,  duration: 0.55, ease: 'power2.out' }, '-=0.4')
          .from('.js-scroll-indicator', { opacity: 0, duration: 0.6 }, '-=0.2')

        // ── Floating background orbs ────────────────────────────────────
        gsap.to('.js-orb-a', {
          x: 70, y: -50,
          duration: 11,
          yoyo: true, repeat: -1,
          ease: 'sine.inOut',
        })
        gsap.to('.js-orb-b', {
          x: -55, y: 40,
          duration: 15,
          yoyo: true, repeat: -1,
          ease: 'sine.inOut',
          delay: 3,
        })
        gsap.to('.js-orb-c', {
          x: 30, y: 20,
          duration: 9,
          yoyo: true, repeat: -1,
          ease: 'sine.inOut',
          delay: 1.5,
        })

        // ── Scroll indicator pulse ──────────────────────────────────────
        gsap.to('.js-scroll-indicator', {
          opacity: 0.12,
          duration: 1.6,
          yoyo: true, repeat: -1,
          ease: 'sine.inOut',
        })

        // ── AI ✦ star continuous animations ────────────────────────────
        gsap.to('.js-ai-star-cta', {
          scale: 1.22,
          rotation: 20,
          duration: 3,
          yoyo: true, repeat: -1,
          ease: 'sine.inOut',
          transformOrigin: 'center center',
        })
        gsap.to('.js-ai-badge-star', {
          scale: 1.15,
          duration: 2.5,
          yoyo: true, repeat: -1,
          ease: 'sine.inOut',
          transformOrigin: 'center center',
          delay: 0.5,
        })

        // ── Gradient border shimmer on AI CTA card ──────────────────────
        gsap.to('.js-ai-cta-card', {
          boxShadow: '0 0 60px rgba(201,168,76,0.12), 0 32px 80px rgba(0,0,0,0.4)',
          duration: 2.5,
          yoyo: true, repeat: -1,
          ease: 'sine.inOut',
        })

        // ── Section header scroll reveals ───────────────────────────────
        document.querySelectorAll<HTMLElement>('.js-section-head').forEach((el) => {
          gsap.from(el, {
            y: 44, opacity: 0, duration: 0.85, ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          })
        })

        // ── Salon cards stagger ─────────────────────────────────────────
        gsap.from('.js-salon-card', {
          y: 70, opacity: 0,
          stagger: 0.1, duration: 0.85, ease: 'power2.out',
          scrollTrigger: { trigger: '#js-salon-grid', start: 'top 80%' },
        })

        // ── AI CTA card ─────────────────────────────────────────────────
        gsap.from('.js-ai-cta-card', {
          y: 70, opacity: 0, scale: 0.96, duration: 1.0, ease: 'power3.out',
          scrollTrigger: { trigger: '.js-ai-cta-card', start: 'top 84%' },
        })

        // ── Stylist cards stagger ───────────────────────────────────────
        gsap.from('.js-stylist-card', {
          y: 55, opacity: 0,
          stagger: 0.09, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: '#js-stylists-grid', start: 'top 82%' },
        })

        // ── Post cards stagger ──────────────────────────────────────────
        gsap.from('.js-post-card', {
          y: 55, opacity: 0,
          stagger: 0.1, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: '#js-posts-grid', start: 'top 82%' },
        })

        // ── Footer fade ─────────────────────────────────────────────────
        gsap.from('.js-footer', {
          y: 30, opacity: 0, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: '.js-footer', start: 'top 92%' },
        })
      })
    }

    init()
    return () => ctx?.revert()
  }, [])

  return (
    <>
      <Nav />
      <main>
        {/* ── HERO ──────────────────────────────────────────────────── */}
        <section
          style={{
            position: 'relative',
            padding: '140px 40px 100px',
            overflow: 'hidden',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* Background gradient orbs */}
          <div
            className="js-orb-a"
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: '65%', height: '70%',
              top: '-5%', right: '-15%',
              background: 'radial-gradient(ellipse, rgba(201,168,76,0.11) 0%, transparent 65%)',
              pointerEvents: 'none',
            }}
          />
          <div
            className="js-orb-b"
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: '50%', height: '60%',
              bottom: '-15%', left: '-10%',
              background: 'radial-gradient(ellipse, rgba(212,144,90,0.07) 0%, transparent 65%)',
              pointerEvents: 'none',
            }}
          />
          <div
            className="js-orb-c"
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: '30%', height: '40%',
              top: '30%', left: '30%',
              background: 'radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 60%)',
              pointerEvents: 'none',
            }}
          />

          {/* Content */}
          <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1, width: '100%' }}>

            {/* Eyebrow */}
            <div className="js-hero-eyebrow" style={{ marginBottom: 24 }}>
              <span className="eyebrow">✦ Sveriges ledande hårkatalog</span>
            </div>

            {/* Heading */}
            <h1
              className="js-hero-title"
              style={{
                fontFamily: 'var(--font-playfair), Playfair Display, serif',
                fontSize: 'clamp(2.8rem, 6vw, 5rem)',
                fontWeight: 700,
                color: 'var(--white)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                maxWidth: 900,
                margin: '0 auto 24px',
              }}
            >
              Hitta din{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>perfekta</em>
              {' '}frisör
            </h1>

            {/* Lead */}
            <p
              className="js-hero-lead"
              style={{
                fontSize: '1.1rem',
                fontWeight: 300,
                color: 'var(--text-muted)',
                maxWidth: 600,
                margin: '0 auto 40px',
                lineHeight: 1.75,
              }}
            >
              Upptäck Stockholms bästa salonger och frisörer. Boka, chatta och få
              rekommendationer från communityn — allt på ett ställe.
            </p>

            {/* CTAs */}
            <div
              className="js-hero-cta"
              style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 70 }}
            >
              <Link href="/salonger" className="btn-primary" style={{ fontSize: '1rem', padding: '16px 34px' }}>
                Utforska salonger
              </Link>
              <Link href="/ai" className="btn-ghost" style={{ fontSize: '1rem', padding: '16px 34px' }}>
                <span className="js-ai-badge-star" style={{ display: 'inline-block' }}>✦</span>
                Starta AI-matchning
              </Link>
            </div>

            {/* Stats */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 40,
              flexWrap: 'wrap',
              fontSize: '0.88rem',
              color: 'var(--text-muted)',
            }}>
              {[
                { num: '1 200+', label: 'Salonger' },
                null,
                { num: '8 400+', label: 'Frisörer' },
                null,
                { num: '4.8★',  label: 'Snittbetyg' },
              ].map((item, i) =>
                item === null ? (
                  <div key={i} style={{ width: 1, height: 32, background: 'var(--border)' }} />
                ) : (
                  <div key={i} className="js-stat" style={{ textAlign: 'center' }}>
                    <b style={{
                      display: 'block',
                      fontFamily: 'var(--font-playfair), serif',
                      fontSize: '1.6rem',
                      fontWeight: 700,
                      color: 'var(--white)',
                      lineHeight: 1.1,
                      marginBottom: 4,
                    }}>{item.num}</b>
                    {item.label}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Scroll indicator */}
          <div
            className="js-scroll-indicator"
            style={{
              position: 'absolute',
              bottom: 32, left: '50%',
              transform: 'translateX(-50%)',
              width: 1, height: 50,
              background: 'linear-gradient(to bottom, transparent, var(--gold), transparent)',
              opacity: 0.4,
            }}
          />
        </section>

        {/* ── SALONS ────────────────────────────────────────────────── */}
        <section style={{ padding: '90px 40px', background: '#12100d' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div
              className="js-section-head"
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                marginBottom: 44,
                gap: 20,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ marginBottom: 14 }}>
                  <span className="eyebrow">Populära just nu</span>
                </div>
                <h2 className="section-title" style={{ marginBottom: 10 }}>
                  Topprankade salonger i Stockholm
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: 520 }}>
                  Från intima ateljéer i Östermalm till klassiska barberare i Gamla Stan.
                </p>
              </div>
              <Link href="/salonger" className="visa-alla">Visa alla</Link>
            </div>

            <div
              id="js-salon-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: 24,
              }}
            >
              {salons.slice(0, 4).map((s) => (
                <SalonCard key={s.id} salon={s} className="js-salon-card" />
              ))}
            </div>
          </div>
        </section>

        {/* ── AI CTA ────────────────────────────────────────────────── */}
        <section style={{ padding: '90px 40px', background: 'var(--bg)' }}>
          <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            <div
              className="js-ai-cta-card"
              style={{
                background: 'linear-gradient(135deg, rgba(201,168,76,0.08), rgba(212,144,90,0.06))',
                border: '1px solid rgba(201,168,76,0.3)',
                borderRadius: 24,
                padding: '64px 48px',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Background shimmer */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(201,168,76,0.04), transparent 70%)',
                pointerEvents: 'none',
              }} />

              <div
                className="js-ai-star-cta"
                style={{
                  fontSize: '2.4rem',
                  marginBottom: 18,
                  display: 'inline-block',
                  color: 'var(--gold)',
                }}
              >✦</div>

              <h2 style={{
                fontFamily: 'var(--font-playfair), Playfair Display, serif',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                fontWeight: 700,
                color: 'var(--white)',
                lineHeight: 1.12,
                marginBottom: 16,
                letterSpacing: '-0.01em',
              }}>
                Låt AI hitta din{' '}
                <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>drömfrisör</em>
              </h2>

              <p style={{
                maxWidth: 520,
                margin: '0 auto 32px',
                color: 'var(--text-muted)',
                fontWeight: 300,
                fontSize: '1.05rem',
                lineHeight: 1.7,
              }}>
                Beskriv frisyren du drömmer om — vår assistent matchar dig med rätt
                frisör i Stockholm på sekunder.
              </p>

              <Link href="/ai" className="btn-primary" style={{ fontSize: '1rem', padding: '16px 36px' }}>
                Starta AI-chatt →
              </Link>
            </div>
          </div>
        </section>

        {/* ── STYLISTS ──────────────────────────────────────────────── */}
        <section style={{ padding: '90px 40px', background: '#12100d' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div
              className="js-section-head"
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                marginBottom: 44,
                gap: 20,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <h2 className="section-title" style={{ marginBottom: 10 }}>
                  Topprankade frisörer
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: 520 }}>
                  Mest omtyckta frisörerna just nu i Stockholm.
                </p>
              </div>
              <Link href="/frisorer" className="visa-alla">Visa alla</Link>
            </div>

            <div
              id="js-stylists-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: 20,
              }}
            >
              {stylists.map((s) => (
                <StylistCard key={s.id} stylist={s} className="js-stylist-card" />
              ))}
            </div>
          </div>
        </section>

        {/* ── COMMUNITY ─────────────────────────────────────────────── */}
        <section style={{ padding: '90px 40px', background: 'var(--bg)' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div
              className="js-section-head"
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                marginBottom: 44,
                gap: 20,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ marginBottom: 14 }}>
                  <span className="eyebrow">Community</span>
                </div>
                <h2 className="section-title" style={{ marginBottom: 10 }}>
                  Diskutera, fråga och inspireras
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: 520 }}>
                  Tips, guider och åsikter från frisörer och kunder i Stockholm.
                </p>
              </div>
              <Link href="/community" className="visa-alla">Gå till community</Link>
            </div>

            <div
              id="js-posts-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: 20,
              }}
            >
              {posts.slice(0, 3).map((p) => (
                <PostCard key={p.id} post={p} className="js-post-card" />
              ))}
            </div>
          </div>
        </section>

        {/* ── FOOTER ────────────────────────────────────────────────── */}
        <footer
          className="js-footer"
          style={{
            background: 'var(--surface)',
            borderTop: '1px solid var(--border)',
            padding: '56px 40px',
          }}
        >
          <div style={{
            maxWidth: 1200,
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 40,
          }}>
            <div>
              <div style={{ marginBottom: 12 }}>
                <span style={{
                  fontFamily: 'var(--font-playfair), serif',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: 'var(--gold)',
                }}>Klipp</span>
                <span style={{
                  fontFamily: 'var(--font-playfair), serif',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: 'var(--gold-light)',
                }}>.</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: 260, lineHeight: 1.6 }}>
                Sveriges ledande hårkatalog — Hitta, boka och chatta med Stockholms bästa frisörer.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 60, flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>Upptäck</div>
                {['Salonger', 'Frisörer', 'Community', 'AI-matchning'].map((l) => (
                  <div key={l} style={{ marginBottom: 10 }}>
                    <a href="#" style={{ fontSize: '0.88rem', color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--gold-light)' }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)' }}
                    >{l}</a>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>För salonger</div>
                {['Lägg till salong', 'Företagspanel', 'Prenumerationer'].map((l) => (
                  <div key={l} style={{ marginBottom: 10 }}>
                    <a href="#" style={{ fontSize: '0.88rem', color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--gold-light)' }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)' }}
                    >{l}</a>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{
            maxWidth: 1200,
            margin: '40px auto 0',
            paddingTop: 24,
            borderTop: '1px solid var(--border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.78rem',
            color: 'var(--text-dim)',
            flexWrap: 'wrap',
            gap: 12,
          }}>
            <span>© 2025 Klipp. — Alla rättigheter förbehållna</span>
            <span>Stockholm, Sverige</span>
          </div>
        </footer>
      </main>
    </>
  )
}

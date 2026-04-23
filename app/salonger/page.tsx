'use client'

import { useState, useEffect } from 'react'
import Nav from '@/components/Nav'
import SalonCard from '@/components/SalonCard'
import { salons } from '@/lib/data'

const AREAS = ['Alla områden', 'Östermalm', 'Södermalm', 'Vasastan', 'Kungsholmen', 'Lidingö', 'Gamla Stan']

export default function SalongerPage() {
  const [q, setQ] = useState('')
  const [area, setArea] = useState('Alla områden')

  const filtered = salons.filter((s) =>
    (area === 'Alla områden' || s.area === area) &&
    (q === '' || s.name.toLowerCase().includes(q.toLowerCase()) || s.tags.join(' ').toLowerCase().includes(q.toLowerCase()))
  )

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      gsap.from('.js-page-head', { y: -24, opacity: 0, duration: 0.65, ease: 'power2.out' })
      gsap.from('.js-salon-card', {
        y: 50, opacity: 0,
        stagger: 0.08, duration: 0.75, ease: 'power2.out', delay: 0.2,
        scrollTrigger: { trigger: '#js-grid', start: 'top 90%' },
      })
    }
    init()
  }, [])

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64, minHeight: '100vh', background: 'var(--bg)' }}>
        {/* Header */}
        <div
          className="js-page-head"
          style={{
            padding: '56px 40px 32px',
            borderBottom: '1px solid var(--border)',
            background: '#12100d',
          }}
        >
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <h1 style={{
              fontFamily: 'var(--font-playfair), serif',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              color: 'var(--white)',
              lineHeight: 1.1,
              marginBottom: 10,
              letterSpacing: '-0.01em',
            }}>Salonger i Stockholm</h1>
            <p style={{ color: 'var(--text-muted)', maxWidth: 560, marginBottom: 24 }}>
              {salons.length} salonger · Sök efter stadsdel, behandling eller namn.
            </p>

            {/* Search + filter */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 220px', gap: 12, maxWidth: 700 }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '12px 16px',
                transition: 'border-color 0.2s',
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                </svg>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Sök salong, behandling…"
                  style={{
                    flex: 1, background: 'transparent', border: 'none', outline: 'none',
                    color: 'var(--text)', fontFamily: 'var(--font-dm-sans), sans-serif', fontSize: '0.9rem',
                  }}
                />
              </div>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                style={{
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: '12px 16px',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: '0.9rem',
                  outline: 'none',
                  cursor: 'pointer',
                }}
              >
                {AREAS.map((a) => (
                  <option key={a} style={{ background: 'var(--card)' }}>{a}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Grid */}
        <section style={{ padding: '44px 40px 80px' }}>
          <div id="js-grid" style={{ maxWidth: 1200, margin: '0 auto' }}>
            {filtered.length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '80px 0' }}>
                Inga salonger matchade din sökning.
              </p>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: 24,
              }}>
                {filtered.map((s) => (
                  <SalonCard key={s.id} salon={s} className="js-salon-card" />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  )
}

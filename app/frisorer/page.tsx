'use client'

import { useEffect } from 'react'
import Nav from '@/components/Nav'
import StylistCard from '@/components/StylistCard'
import { stylists } from '@/lib/data'

export default function FrisorerPage() {
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      gsap.from('.js-page-head', { y: -24, opacity: 0, duration: 0.65, ease: 'power2.out' })
      gsap.from('.js-stylist-card', {
        y: 44, opacity: 0, scale: 0.97,
        stagger: 0.07, duration: 0.7, ease: 'power2.out', delay: 0.2,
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
            padding: '56px 40px 36px',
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
            }}>Frisörer i Stockholm</h1>
            <p style={{ color: 'var(--text-muted)', maxWidth: 560 }}>
              {stylists.length} frisörer · Sorterade efter betyg och popularitet.
            </p>
          </div>
        </div>

        {/* Grid */}
        <section style={{ padding: '44px 40px 80px' }}>
          <div style={{
            maxWidth: 1200,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
            gap: 20,
          }}>
            {stylists.map((s) => (
              <StylistCard key={s.id} stylist={s} className="js-stylist-card" />
            ))}
          </div>
        </section>
      </main>
    </>
  )
}

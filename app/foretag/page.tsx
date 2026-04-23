'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'

const PERIODS = [
  { days: 7,  price: 199, label: '1 vecka' },
  { days: 14, price: 349, label: '2 veckor' },
  { days: 30, price: 599, label: '1 månad' },
]

export default function ForetagPage() {
  const [selectedPeriod, setSelectedPeriod] = useState(0)
  const [toast, setToast] = useState('')
  const toastRef = useRef<HTMLDivElement>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => {
      if (toastRef.current) toastRef.current.classList.add('show')
    }, 10)
    setTimeout(() => {
      if (toastRef.current) toastRef.current.classList.remove('show')
    }, 3200)
  }

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      gsap.from('.js-page-head', { y: -20, opacity: 0, duration: 0.6, ease: 'power2.out' })
      gsap.from('.js-biz-card', {
        y: 36, opacity: 0,
        stagger: 0.1, duration: 0.7, ease: 'power2.out', delay: 0.15,
      })
      // Icon pulse
      gsap.to('.js-biz-icon', {
        scale: 1.08,
        duration: 2.8,
        yoyo: true, repeat: -1,
        ease: 'sine.inOut',
        transformOrigin: 'center center',
      })
    }
    init()
  }, [])

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64, minHeight: '100vh', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', padding: '48px 24px 80px' }}>

          <Link href="/" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            color: 'var(--text-muted)', fontSize: '0.85rem', textDecoration: 'none',
            marginBottom: 28, transition: 'color 0.2s',
          }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
            Tillbaka
          </Link>

          {/* Header */}
          <div className="js-page-head" style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 36 }}>
            <div
              className="js-biz-icon"
              style={{
                width: 50, height: 50,
                borderRadius: 14,
                background: 'rgba(201,168,76,0.12)',
                border: '1px solid rgba(201,168,76,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.4rem',
                flexShrink: 0,
              }}
            >🏢</div>
            <div>
              <h1 style={{
                fontFamily: 'var(--font-playfair), serif',
                fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)',
                fontWeight: 700,
                color: 'var(--white)',
                letterSpacing: '-0.01em',
                lineHeight: 1.1,
              }}>Företagspanel</h1>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 4 }}>
                Hantera din salong
              </div>
            </div>
          </div>

          {/* Status card */}
          <div className="js-biz-card klipp-card" style={{ padding: 24, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <h2 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text)' }}>Kontostatus</h2>
              <span className="pill pill-green">✓ Godkänd</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: '0.92rem', color: 'var(--text)', fontWeight: 500 }}>Atelier Strand</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Östermalm, Stockholm</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>08-123 456 78</span>
            </div>
          </div>

          {/* Subscription card */}
          <div className="js-biz-card klipp-card" style={{ padding: 24, marginBottom: 16 }}>
            <h2 style={{
              display: 'flex', alignItems: 'center', gap: 8,
              fontSize: '0.95rem', fontWeight: 600, color: 'var(--text)', marginBottom: 12,
            }}>
              💳 Månadsplan – 299 kr/mån
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 18, lineHeight: 1.6 }}>
              Med månadsplanen syns din salong på Klipp. för alla användare.
            </p>
            <button
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => showToast('Betalning kommer snart!')}
            >
              Aktivera prenumeration
            </button>
          </div>

          {/* Promotion card */}
          <div className="js-biz-card klipp-card" style={{ padding: 24 }}>
            <h2 style={{
              display: 'flex', alignItems: 'center', gap: 8,
              fontSize: '0.95rem', fontWeight: 600, color: 'var(--text)', marginBottom: 12,
            }}>
              📣 Marknadsför din salong
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 18, lineHeight: 1.6 }}>
              Få topplacering på startsidan och en &quot;Sponsrad&quot;-badge som syns i alla sökresultat.
            </p>

            {/* Period selector */}
            <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
              {PERIODS.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedPeriod(i)}
                  style={{
                    flex: 1,
                    padding: '12px 8px',
                    borderRadius: 12,
                    border: `1px solid ${i === selectedPeriod ? 'var(--gold-muted)' : 'var(--border)'}`,
                    background: i === selectedPeriod ? 'rgba(201,168,76,0.1)' : 'transparent',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.2s',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                  }}
                >
                  <div style={{
                    fontSize: '0.85rem', fontWeight: 500,
                    color: i === selectedPeriod ? 'var(--gold-light)' : 'var(--text)',
                  }}>{p.label}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
                    {p.price} kr
                  </div>
                </button>
              ))}
            </div>

            <button
              style={{
                width: '100%', padding: '14px',
                borderRadius: 12, border: 'none',
                background: 'var(--text)', color: 'var(--bg)',
                fontFamily: 'var(--font-dm-sans), sans-serif',
                fontSize: '0.9rem', fontWeight: 700,
                cursor: 'pointer', transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '0.85' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1' }}
              onClick={() => showToast(`Marknadsföring aktiverad i ${PERIODS[selectedPeriod].days} dagar ✓`)}
            >
              Marknadsför för {PERIODS[selectedPeriod].price} kr
            </button>
          </div>
        </div>
      </main>

      {/* Toast */}
      <div ref={toastRef} className="klipp-toast">{toast}</div>
    </>
  )
}

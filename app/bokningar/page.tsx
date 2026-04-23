'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import { bookings as initialBookings, type Booking } from '@/lib/data'

const STATUS_MAP: Record<Booking['status'], { label: string; pillClass: string }> = {
  confirmed: { label: 'Bekräftad',   pillClass: 'pill pill-green' },
  pending:   { label: 'Väntande',    pillClass: 'pill pill-yellow' },
  completed: { label: 'Genomförd',   pillClass: 'pill pill-neutral' },
  cancelled: { label: 'Avbokad',     pillClass: 'pill pill-red' },
}

export default function BokningarPage() {
  const [items, setItems] = useState<Booking[]>(initialBookings)

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      gsap.from('.js-page-head', { y: -20, opacity: 0, duration: 0.6, ease: 'power2.out' })
      gsap.from('.js-booking-row', {
        y: 32, opacity: 0,
        stagger: 0.08, duration: 0.65, ease: 'power2.out', delay: 0.2,
      })
    }
    init()
  }, [])

  const cancel = (id: string) => {
    if (!confirm('Vill du avboka denna bokning?')) return
    setItems((prev) => prev.map((b) => b.id === id ? { ...b, status: 'cancelled' } : b))
  }

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64, minHeight: '100vh', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 580, margin: '0 auto', padding: '48px 24px 80px' }}>

          <Link href="/" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            color: 'var(--text-muted)', fontSize: '0.85rem', textDecoration: 'none',
            marginBottom: 24, transition: 'color 0.2s',
          }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
            Tillbaka
          </Link>

          <h1
            className="js-page-head"
            style={{
              fontFamily: 'var(--font-playfair), serif',
              fontSize: 'clamp(1.8rem, 4vw, 2.4rem)',
              fontWeight: 700,
              color: 'var(--white)',
              marginBottom: 32,
              letterSpacing: '-0.01em',
            }}
          >Mina bokningar</h1>

          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <div style={{ fontSize: '2.5rem', opacity: 0.3, marginBottom: 14 }}>📅</div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 24 }}>
                Inga bokningar ännu
              </p>
              <Link href="/salonger" className="btn-primary">Utforska salonger →</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {items.map((b) => {
                const st = STATUS_MAP[b.status]
                const canCancel = b.status === 'confirmed' || b.status === 'pending'
                return (
                  <div
                    key={b.id}
                    className="js-booking-row klipp-card"
                    style={{ overflow: 'visible' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'stretch' }}>
                      {/* Emoji strip */}
                      <div style={{
                        width: 80,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: 'linear-gradient(135deg, #1c1916, #2a2520)',
                        fontSize: '1.8rem',
                        borderRight: '1px solid var(--border)',
                        flexShrink: 0,
                        borderRadius: '16px 0 0 16px',
                      }}>{b.emoji}</div>

                      <div style={{ flex: 1, padding: '18px 20px' }}>
                        <div style={{
                          display: 'flex', justifyContent: 'space-between',
                          alignItems: 'flex-start', gap: 10, marginBottom: 6,
                        }}>
                          <h3 style={{
                            fontFamily: 'var(--font-playfair), serif',
                            fontWeight: 700, fontSize: '1rem',
                            color: 'var(--white)',
                          }}>{b.salon}</h3>
                          <span className={st.pillClass}>{st.label}</span>
                        </div>

                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 12 }}>
                          {b.service} · {b.stylist}
                        </div>

                        <div style={{
                          display: 'flex', justifyContent: 'space-between',
                          alignItems: 'center', paddingTop: 12,
                          borderTop: '1px solid var(--border)',
                          flexWrap: 'wrap', gap: 8,
                        }}>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            📅 {b.date} · {b.time}
                          </span>
                          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                            <span style={{ fontSize: '0.82rem', color: 'var(--text)', fontWeight: 600 }}>
                              {b.price}
                            </span>
                            {canCancel && (
                              <button
                                onClick={() => cancel(b.id)}
                                style={{
                                  background: 'none', border: 'none', cursor: 'pointer',
                                  fontSize: '0.8rem', color: 'var(--red)',
                                  display: 'flex', alignItems: 'center', gap: 4,
                                  padding: 0, transition: 'opacity 0.2s',
                                  fontFamily: 'var(--font-dm-sans), sans-serif',
                                }}
                                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '0.65' }}
                                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1' }}
                              >✕ Avboka</button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>
    </>
  )
}

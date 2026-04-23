'use client'

import { useEffect, useState } from 'react'
import { use } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import StylistCard from '@/components/StylistCard'
import { salons, stylists } from '@/lib/data'

const TIMES = ['09:00', '10:30', '13:00', '14:30', '16:00', '17:30']

export default function SalonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const salon = salons.find((s) => s.id === id)

  const [bookingOpen, setBookingOpen] = useState(false)
  const [selectedService, setSelectedService] = useState('')
  const [selectedDate, setSelectedDate] = useState('2025-07-15')
  const [selectedTime, setSelectedTime] = useState('13:00')
  const [booked, setBooked] = useState(false)

  useEffect(() => {
    if (!salon) return
    setSelectedService(salon.tags[0])

    const init = async () => {
      const { gsap } = await import('gsap')
      const tl = gsap.timeline({ delay: 0.1, defaults: { ease: 'power2.out' } })
      tl.from('.js-salon-img', { scale: 1.05, opacity: 0, duration: 0.9 })
        .from('.js-salon-head', { y: 30, opacity: 0, duration: 0.7 }, '-=0.5')
        .from('.js-salon-actions > *', { y: 20, opacity: 0, stagger: 0.1, duration: 0.5 }, '-=0.4')

      gsap.from('.js-stylist-card', {
        y: 40, opacity: 0,
        stagger: 0.1, duration: 0.7, ease: 'power2.out', delay: 0.6,
      })
    }
    init()
  }, [salon])

  if (!salon) notFound()

  const salonStylists = stylists.filter((st) =>
    ['st1', 'st3'].includes(st.id) && salon.id === 's1' ||
    ['st2'].includes(st.id) && salon.id === 's2' ||
    ['st4'].includes(st.id) && salon.id === 's3' ||
    ['st5'].includes(st.id) && salon.id === 's4'
  )

  const confirmBooking = () => {
    setBookingOpen(false)
    setBooked(true)
    setTimeout(() => setBooked(false), 3500)
  }

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64, minHeight: '100vh', background: 'var(--bg)' }}>

        {/* Hero image */}
        <div
          className="js-salon-img img-block"
          style={{ height: 320, fontSize: '5rem' }}
        >
          <span style={{ filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.5))' }}>{salon.emoji}</span>
        </div>

        {/* Info section */}
        <section style={{ padding: '44px 40px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <Link href="/salonger" style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontSize: '0.85rem', color: 'var(--text-muted)', textDecoration: 'none',
              marginBottom: 24, transition: 'color 0.2s',
            }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 5l-7 7 7 7"/>
              </svg>
              Tillbaka till salonger
            </Link>

            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'flex-start', gap: 32, flexWrap: 'wrap',
            }}>
              {/* Left: salon info */}
              <div className="js-salon-head" style={{ flex: 1, minWidth: 280 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
                  {salon.sponsored && (
                    <span className="pill pill-gold">Sponsrad</span>
                  )}
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.88rem', color: 'var(--text)' }}>
                    <span style={{ color: 'var(--gold)' }}>★</span>
                    <b>{salon.rating}</b>
                    <span style={{ color: 'var(--text-muted)' }}>({salon.reviews} omdömen)</span>
                  </span>
                </div>

                <h1 style={{
                  fontFamily: 'var(--font-playfair), serif',
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 700,
                  color: 'var(--white)',
                  marginBottom: 12,
                  lineHeight: 1.05,
                  letterSpacing: '-0.01em',
                }}>{salon.name}</h1>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 18 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  {salon.area}, Stockholm
                </div>

                <p style={{ maxWidth: 580, color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 20 }}>
                  {salon.about}
                </p>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {salon.tags.map((t) => (
                    <span key={t} className="pill pill-neutral">{t}</span>
                  ))}
                </div>
              </div>

              {/* Right: actions */}
              <div className="js-salon-actions" style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 230 }}>
                <button
                  className="btn-primary"
                  style={{ fontSize: '1rem', padding: '16px 28px', justifyContent: 'center' }}
                  onClick={() => setBookingOpen(true)}
                >
                  Boka tid — från {salon.price}
                </button>
                <Link href="/meddelanden" className="btn-ghost" style={{ justifyContent: 'center' }}>
                  💬 Skicka meddelande
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stylists */}
        {salonStylists.length > 0 && (
          <section style={{ padding: '56px 40px 80px' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
              <h2 style={{
                fontFamily: 'var(--font-playfair), serif',
                fontSize: '1.8rem', fontWeight: 700,
                color: 'var(--white)', marginBottom: 28,
                letterSpacing: '-0.01em',
              }}>Frisörer på {salon.name}</h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: 20,
              }}>
                {salonStylists.map((s) => (
                  <StylistCard key={s.id} stylist={s} className="js-stylist-card" />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Booking modal */}
        {bookingOpen && (
          <div
            onClick={() => setBookingOpen(false)}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(0,0,0,0.75)',
              backdropFilter: 'blur(10px)',
              zIndex: 150,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: 20,
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 18,
                maxWidth: 500, width: '100%',
                padding: 36,
                boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                <div>
                  <span className="eyebrow" style={{ marginBottom: 12, display: 'inline-flex' }}>✂️ Boka tid</span>
                  <h2 style={{
                    fontFamily: 'var(--font-playfair), serif',
                    fontSize: '1.7rem', fontWeight: 700,
                    color: 'var(--white)', marginTop: 10, lineHeight: 1.1,
                  }}>{salon.name}</h2>
                </div>
                <button
                  onClick={() => setBookingOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1.3rem' }}
                >✕</button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: 8 }}>
                    Behandling
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    style={{
                      width: '100%', background: 'var(--bg)',
                      border: '1px solid var(--border)', borderRadius: 10,
                      padding: '12px 16px', color: 'var(--text)',
                      fontFamily: 'var(--font-dm-sans), sans-serif', fontSize: '0.9rem', outline: 'none',
                    }}
                  >
                    {salon.tags.map((t) => (
                      <option key={t} style={{ background: 'var(--card)' }}>{t}</option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: 8 }}>Datum</label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      style={{
                        width: '100%', background: 'var(--bg)',
                        border: '1px solid var(--border)', borderRadius: 10,
                        padding: '12px 14px', color: 'var(--text)',
                        fontFamily: 'var(--font-dm-sans), sans-serif', fontSize: '0.9rem',
                        outline: 'none', colorScheme: 'dark',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: 8 }}>Tid</label>
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      style={{
                        width: '100%', background: 'var(--bg)',
                        border: '1px solid var(--border)', borderRadius: 10,
                        padding: '12px 14px', color: 'var(--text)',
                        fontFamily: 'var(--font-dm-sans), sans-serif', fontSize: '0.9rem', outline: 'none',
                      }}
                    >
                      {TIMES.map((t) => (
                        <option key={t} style={{ background: 'var(--card)' }}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Summary */}
                <div style={{
                  background: 'var(--bg)', border: '1px solid var(--border)',
                  borderRadius: 10, padding: '14px 16px', fontSize: '0.85rem', color: 'var(--text-muted)',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span>{selectedService}</span>
                    <span style={{ color: 'var(--text)' }}>{salon.price}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Serviceavgift</span>
                    <span style={{ color: 'var(--text)' }}>0 kr</span>
                  </div>
                </div>

                <button
                  className="btn-primary"
                  style={{ justifyContent: 'center', padding: '16px', fontSize: '0.95rem', marginTop: 4 }}
                  onClick={confirmBooking}
                >
                  Bekräfta bokning
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Booking confirmation toast */}
        {booked && (
          <div style={{
            position: 'fixed', bottom: 28, left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--card)',
            border: '1px solid var(--gold-muted)',
            color: 'var(--gold-light)',
            padding: '14px 26px',
            borderRadius: 100,
            fontSize: '0.875rem',
            zIndex: 200,
            boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
            whiteSpace: 'nowrap',
          }}>
            ✓ Bokningen är skickad till {salon.name}
          </div>
        )}
      </main>
    </>
  )
}

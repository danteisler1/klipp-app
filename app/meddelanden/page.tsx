'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import { chats } from '@/lib/data'

export default function MeddelandenPage() {
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      gsap.from('.js-page-head', { y: -20, opacity: 0, duration: 0.6, ease: 'power2.out' })
      gsap.from('.js-conv-item', {
        y: 28, opacity: 0,
        stagger: 0.09, duration: 0.6, ease: 'power2.out', delay: 0.2,
      })
    }
    init()
  }, [])

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64, minHeight: '100vh', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 600, margin: '0 auto', padding: '48px 24px 80px' }}>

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
          >Meddelanden</h1>

          {chats.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <div style={{ fontSize: '2.5rem', opacity: 0.3, marginBottom: 14 }}>💬</div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Inga konversationer ännu
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {chats.map((c) => (
                <a
                  key={c.id}
                  href="#"
                  className="js-conv-item klipp-card klipp-card-interactive"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: 18, textDecoration: 'none',
                  }}
                >
                  {/* Avatar */}
                  <div style={{
                    width: 50, height: 50,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--gold-muted), #3a2a10)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.3rem',
                    border: '2px solid var(--border)',
                    flexShrink: 0,
                  }}>{c.emoji}</div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontFamily: 'var(--font-playfair), serif',
                      fontSize: '1rem', fontWeight: 700,
                      color: 'var(--white)', marginBottom: 3,
                    }}>{c.salon}</div>
                    <div style={{
                      fontSize: '0.8rem', color: 'var(--text-muted)',
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    }}>{c.last}</div>
                  </div>

                  {/* Time + unread */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, flexShrink: 0 }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{c.time}</span>
                    {c.unread > 0 && (
                      <div style={{
                        width: 9, height: 9,
                        borderRadius: '50%',
                        background: 'var(--gold)',
                      }} />
                    )}
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}

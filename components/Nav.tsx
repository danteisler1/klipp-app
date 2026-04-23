'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { href: '/salonger',   label: 'Salonger' },
  { href: '/frisorer',   label: 'Frisörer' },
  { href: '/community',  label: 'Community' },
  { href: '/ai',         label: '✦ AI-matchning', gold: true },
]

export default function Nav() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px',
        height: 64,
        background: scrolled ? 'rgba(14,12,10,0.95)' : 'rgba(14,12,10,0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${scrolled ? 'var(--border)' : 'rgba(42,37,32,0.5)'}`,
        transition: 'background 0.3s, border-color 0.3s',
      }}
    >
      {/* Logo */}
      <Link
        href="/"
        style={{
          display: 'inline-flex',
          alignItems: 'baseline',
          textDecoration: 'none',
          flexShrink: 0,
        }}
      >
        <span style={{
          fontFamily: 'var(--font-playfair), Playfair Display, serif',
          fontSize: '1.55rem',
          fontWeight: 700,
          color: 'var(--gold)',
          letterSpacing: '-0.02em',
        }}>Klipp</span>
        <span style={{
          fontFamily: 'var(--font-playfair), Playfair Display, serif',
          fontSize: '1.55rem',
          fontWeight: 700,
          color: 'var(--gold-light)',
        }}>.</span>
      </Link>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="hidden md:flex">
        {NAV_LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`nav-link${l.gold ? ' gold' : ''}${pathname === l.href ? ' active' : ''}`}
          >
            {l.label}
          </Link>
        ))}
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, position: 'relative' }}>
        {/* Messages button */}
        <Link
          href="/meddelanden"
          title="Meddelanden"
          style={{
            width: 38, height: 38,
            borderRadius: '50%',
            border: '1px solid var(--border)',
            background: 'transparent',
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            textDecoration: 'none',
            transition: 'color 0.2s, border-color 0.2s',
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLElement).style.color = 'var(--text)'
            ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--gold-muted)'
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'
            ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <span style={{
            position: 'absolute', top: -2, right: -2,
            width: 10, height: 10,
            borderRadius: '50%',
            background: 'var(--gold)',
            border: '2px solid var(--bg)',
          }} />
        </Link>

        {/* User menu */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '4px 14px 4px 4px',
              border: '1px solid var(--border)',
              borderRadius: 100,
              background: 'transparent',
              cursor: 'pointer',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--gold-muted)' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
          >
            <div style={{
              width: 30, height: 30,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #2a2520, #1c1916)',
              border: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-playfair), serif',
              fontSize: '0.75rem',
              color: 'var(--gold)',
              flexShrink: 0,
            }}>EJ</div>
            <span style={{ fontSize: '0.82rem', color: 'var(--text)' }}>Elin</span>
          </button>

          {menuOpen && (
            <div style={{
              position: 'absolute', right: 0, top: 48,
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              minWidth: 210,
              overflow: 'hidden',
              boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
            }}>
              {[
                { href: '/bokningar',  label: 'Mina bokningar' },
                { href: '/meddelanden', label: 'Meddelanden' },
                { href: '/foretag',   label: 'Jag äger en salong' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    display: 'block',
                    padding: '13px 18px',
                    fontSize: '0.85rem',
                    color: 'var(--text)',
                    textDecoration: 'none',
                    borderBottom: '1px solid var(--border)',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--surface)' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                >{item.label}</Link>
              ))}
              <button style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                padding: '13px 18px',
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}>Logga ut</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

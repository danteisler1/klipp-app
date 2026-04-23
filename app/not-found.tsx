'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function NotFound() {
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')

      // Floating scissors
      gsap.to('.js-404-icon', {
        y: -18,
        rotation: 8,
        duration: 2.8,
        yoyo: true, repeat: -1,
        ease: 'sine.inOut',
        transformOrigin: 'center center',
      })

      // Background orb pulse
      gsap.to('.js-404-orb', {
        scale: 1.3,
        opacity: 0.08,
        duration: 4,
        yoyo: true, repeat: -1,
        ease: 'sine.inOut',
        transformOrigin: 'center center',
      })

      // Entrance
      const tl = gsap.timeline({ delay: 0.1, defaults: { ease: 'power3.out' } })
      tl.from('.js-404-num',  { y: 30, opacity: 0, duration: 0.7 })
        .from('.js-404-icon', { scale: 0.5, opacity: 0, duration: 0.6 }, '-=0.3')
        .from('.js-404-text', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.3')
        .from('.js-404-btn',  { y: 16, opacity: 0, duration: 0.5 }, '-=0.2')
    }
    init()
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center',
      padding: 20,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Animated background orb */}
      <div
        className="js-404-orb"
        style={{
          position: 'absolute',
          width: 600, height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(201,168,76,0.08), transparent 65%)',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 440 }}>
        {/* Big 404 */}
        <div
          className="js-404-num"
          style={{
            fontFamily: 'var(--font-playfair), Playfair Display, serif',
            fontSize: 'clamp(6rem, 20vw, 12rem)',
            fontWeight: 700,
            color: 'var(--gold)',
            lineHeight: 1,
            opacity: 0.15,
            marginBottom: -20,
            letterSpacing: '-0.03em',
            userSelect: 'none',
          }}
        >404</div>

        {/* Icon */}
        <div
          className="js-404-icon"
          style={{ fontSize: '3rem', marginBottom: 20, display: 'inline-block' }}
        >✂️</div>

        {/* Heading */}
        <h1
          className="js-404-text"
          style={{
            fontFamily: 'var(--font-playfair), serif',
            fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
            fontWeight: 700,
            color: 'var(--white)',
            marginBottom: 14,
            lineHeight: 1.15,
          }}
        >Sidan hittades inte</h1>

        {/* Subtitle */}
        <p
          className="js-404-text"
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.95rem',
            maxWidth: 320,
            margin: '0 auto 36px',
            lineHeight: 1.65,
          }}
        >
          Det verkar som att den här sidan inte existerar. Kanske klippte vi bort den?
        </p>

        {/* CTA */}
        <Link
          href="/"
          className="btn-primary js-404-btn"
          style={{ fontSize: '0.95rem', padding: '14px 30px' }}
        >
          ← Tillbaka till startsidan
        </Link>
      </div>
    </div>
  )
}

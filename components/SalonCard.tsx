import Link from 'next/link'
import type { Salon } from '@/lib/data'

export default function SalonCard({ salon, className = '' }: { salon: Salon; className?: string }) {
  return (
    <Link
      href={`/salonger/${salon.id}`}
      className={`klipp-card klipp-card-interactive ${className}`}
      style={{
        display: 'block',
        textDecoration: 'none',
        position: 'relative',
        borderColor: salon.sponsored ? 'rgba(201,168,76,0.35)' : undefined,
      }}
    >
      {salon.sponsored && (
        <span style={{
          position: 'absolute', top: 14, left: 14, zIndex: 2,
          background: 'rgba(14,12,10,0.85)',
          backdropFilter: 'blur(10px)',
          color: 'var(--gold-light)',
          fontSize: '0.68rem', fontWeight: 600,
          padding: '4px 10px',
          borderRadius: 100,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          border: '1px solid rgba(201,168,76,0.3)',
        }}>Sponsrad</span>
      )}

      {/* Image placeholder */}
      <div className="img-block" style={{ height: 180, fontSize: '3.6rem' }}>
        <span style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.4))' }}>{salon.emoji}</span>
      </div>

      {/* Content */}
      <div style={{ padding: '20px 20px 18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 8 }}>
          <h3 style={{
            fontFamily: 'var(--font-playfair), Playfair Display, serif',
            fontWeight: 700,
            fontSize: '1.15rem',
            color: 'var(--white)',
            lineHeight: 1.2,
          }}>{salon.name}</h3>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.78rem', color: 'var(--text)', flexShrink: 0 }}>
            <span style={{ color: 'var(--gold)' }}>★</span>
            <b style={{ fontWeight: 600 }}>{salon.rating}</b>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 14 }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          {salon.area} · {salon.reviews} omdömen
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
          {salon.tags.map((t) => (
            <span key={t} className="pill pill-neutral">{t}</span>
          ))}
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: 14,
          borderTop: '1px solid var(--border)',
        }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Från <b style={{ color: 'var(--text)', fontWeight: 600 }}>{salon.price}</b>
          </span>
          <span style={{ fontSize: '0.82rem', color: 'var(--gold)', fontWeight: 500 }}>Boka →</span>
        </div>
      </div>
    </Link>
  )
}

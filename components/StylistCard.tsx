import type { Stylist } from '@/lib/data'

export default function StylistCard({ stylist, className = '' }: { stylist: Stylist; className?: string }) {
  return (
    <div
      className={`klipp-card klipp-card-interactive ${className}`}
      style={{ padding: 22, textAlign: 'center', cursor: 'pointer' }}
    >
      {/* Avatar */}
      <div style={{
        width: 72, height: 72,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #2a2520, #1c1916)',
        border: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '2rem',
        margin: '0 auto 14px',
      }}>
        {stylist.emoji}
      </div>

      <h3 style={{
        fontFamily: 'var(--font-playfair), Playfair Display, serif',
        fontWeight: 700,
        fontSize: '1.05rem',
        color: 'var(--white)',
        marginBottom: 3,
        lineHeight: 1.2,
      }}>{stylist.name}</h3>

      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 10 }}>
        {stylist.salon}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, fontSize: '0.78rem', marginBottom: 12 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--text)' }}>
          <span style={{ color: 'var(--gold)' }}>★</span>
          <b style={{ fontWeight: 600 }}>{stylist.rating}</b>
        </span>
        <span style={{ color: 'var(--text-muted)' }}>· {stylist.years} år</span>
      </div>

      <span className="pill pill-gold">{stylist.specialty}</span>
    </div>
  )
}

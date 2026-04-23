import type { Post } from '@/lib/data'

export default function PostCard({ post, className = '' }: { post: Post; className?: string }) {
  return (
    <div
      className={`klipp-card klipp-card-interactive ${className}`}
      style={{ padding: 22, cursor: 'pointer' }}
    >
      {/* Author row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div style={{
          width: 34, height: 34,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #2a2520, #1c1916)',
          border: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-playfair), serif',
          fontSize: '0.72rem',
          color: 'var(--gold)',
          flexShrink: 0,
        }}>{post.initials}</div>
        <div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', fontWeight: 500 }}>{post.author}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            {post.time} sedan ·{' '}
            <span style={{ color: 'var(--gold)' }}>{post.tag}</span>
          </div>
        </div>
      </div>

      <h3 style={{
        fontFamily: 'var(--font-playfair), Playfair Display, serif',
        fontWeight: 700,
        fontSize: '1.05rem',
        color: 'var(--white)',
        marginBottom: 8,
        lineHeight: 1.3,
      }}>{post.title}</h3>

      <p style={{
        fontSize: '0.86rem',
        color: 'var(--text-muted)',
        lineHeight: 1.6,
        marginBottom: 16,
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
      }}>{post.preview}</p>

      <div style={{
        display: 'flex',
        gap: 16,
        fontSize: '0.78rem',
        color: 'var(--text-muted)',
        paddingTop: 14,
        borderTop: '1px solid var(--border)',
      }}>
        <span>▲ {post.upvotes}</span>
        <span>💬 {post.replies} svar</span>
      </div>
    </div>
  )
}

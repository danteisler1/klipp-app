'use client'

import { useState, useEffect } from 'react'
import Nav from '@/components/Nav'
import PostCard from '@/components/PostCard'
import { posts as initialPosts, type Post } from '@/lib/data'

const TAGS = ['Alla', 'Fråga', 'Guide', 'Recension', 'Lockigt']

export default function CommunityPage() {
  const [activeTag, setActiveTag] = useState('Alla')
  const [posts, setPosts] = useState<Post[]>(initialPosts)
  const [composing, setComposing] = useState(false)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const filtered = activeTag === 'Alla' ? posts : posts.filter((p) => p.tag === activeTag)

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      gsap.from('.js-comm-head', { y: -24, opacity: 0, duration: 0.65, ease: 'power2.out' })
      gsap.from('.js-post-card', {
        y: 44, opacity: 0,
        stagger: 0.1, duration: 0.7, ease: 'power2.out', delay: 0.2,
        scrollTrigger: { trigger: '#js-posts', start: 'top 90%' },
      })
    }
    init()
  }, [])

  const submit = () => {
    if (!title.trim()) return
    const newPost: Post = {
      id: `p${Date.now()}`,
      author: 'Elin J.',
      initials: 'EJ',
      time: 'nu',
      title: title.trim(),
      preview: body.trim() || 'Nytt inlägg.',
      upvotes: 0,
      replies: 0,
      tag: 'Fråga',
    }
    setPosts((prev) => [newPost, ...prev])
    setTitle('')
    setBody('')
    setComposing(false)
  }

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64, minHeight: '100vh', background: 'var(--bg)' }}>

        {/* Page header */}
        <div
          className="js-comm-head"
          style={{
            padding: '56px 40px 32px',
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
            }}>Community</h1>
            <p style={{ color: 'var(--text-muted)', maxWidth: 560 }}>
              Tips, frågor och inspiration från frisörer och kunder i Stockholm.
            </p>

            {/* Filters + compose */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 14,
              marginTop: 24,
              flexWrap: 'wrap',
            }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {TAGS.map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTag(t)}
                    style={{
                      padding: '8px 16px',
                      fontSize: '0.82rem',
                      borderRadius: 100,
                      border: `1px solid ${t === activeTag ? 'var(--gold-muted)' : 'var(--border)'}`,
                      background: t === activeTag ? 'rgba(201,168,76,0.1)' : 'transparent',
                      color: t === activeTag ? 'var(--gold-light)' : 'var(--text-muted)',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-dm-sans), sans-serif',
                      fontWeight: 500,
                      transition: 'all 0.2s',
                    }}
                  >{t}</button>
                ))}
              </div>
              <button
                className="btn-primary"
                style={{ padding: '10px 22px', fontSize: '0.88rem' }}
                onClick={() => setComposing(true)}
              >+ Skapa inlägg</button>
            </div>
          </div>
        </div>

        {/* Posts grid */}
        <section style={{ padding: '44px 40px 80px' }}>
          <div id="js-posts" style={{ maxWidth: 1200, margin: '0 auto' }}>
            {filtered.length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '80px 0' }}>
                Inga inlägg i den här kategorin ännu.
              </p>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: 20,
              }}>
                {filtered.map((p) => (
                  <PostCard key={p.id} post={p} className="js-post-card" />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Compose modal */}
        {composing && (
          <div
            onClick={() => setComposing(false)}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(0,0,0,0.72)',
              backdropFilter: 'blur(8px)',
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
                borderRadius: 16,
                maxWidth: 560, width: '100%',
                padding: 36,
                boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
                <h2 style={{
                  fontFamily: 'var(--font-playfair), serif',
                  fontSize: '1.5rem', fontWeight: 700,
                  color: 'var(--white)',
                }}>Nytt inlägg</h2>
                <button
                  onClick={() => setComposing(false)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'var(--text-muted)', fontSize: '1.2rem',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text)' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)' }}
                >✕</button>
              </div>

              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Titel — vad vill du fråga?"
                style={{
                  width: '100%',
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: '14px 16px',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: '0.95rem',
                  marginBottom: 12,
                  outline: 'none',
                  transition: 'border-color 0.2s',
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--gold-muted)' }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
              />

              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Beskriv mer… (valfritt)"
                rows={5}
                style={{
                  width: '100%',
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: '14px 16px',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: '0.9rem',
                  marginBottom: 20,
                  outline: 'none',
                  resize: 'vertical',
                  transition: 'border-color 0.2s',
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--gold-muted)' }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
              />

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  className="btn-ghost"
                  style={{ padding: '11px 22px', fontSize: '0.88rem' }}
                  onClick={() => setComposing(false)}
                >Avbryt</button>
                <button
                  className="btn-primary"
                  style={{ padding: '11px 22px', fontSize: '0.88rem' }}
                  onClick={submit}
                >Publicera</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  )
}

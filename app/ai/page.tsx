'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import { salons } from '@/lib/data'

interface Message {
  from: 'ai' | 'user'
  text: string
  salonIds?: string[]
}

const SUGGESTIONS = [
  'Jag vill ha balayage',
  'Lockigt hår i Stockholm',
  'Billigaste herrklippning',
  'Bästa salongen nära Södermalm',
]

const AI_RESPONSES: Record<string, string> = {
  default0: 'Utifrån det du beskriver rekommenderar jag **Sofia Lindgren** på Atelier Strand — specialist på balayage med 4.9★ från 284 omdömen. Vill du boka direkt?',
  default1: 'För lockigt hår är **Curl & Co.** i Vasastan ett toppval. Nora Bergman är certifierad i Curly Method och har 4.9★. Prisnivå: 720 kr. Vill du se lediga tider?',
  default2: 'Det billigaste alternativet just nu är **Gamla Stan Barber** från 420 kr — klassisk barberare med 4.8★ och 356 omdömen. Riktigt bra valuta för pengarna.',
  default3: 'Närmast Södermalm hittar du **Nordic Blade** — topprankad för herrklipp, skägg och fade. Betyg 4.8★, från 450 kr. En favorit i stadsdelen.',
}

export default function AIPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      from: 'ai',
      text: 'Hej! 👋 Jag är Klipps AI-assistent. Berätta vilken frisyr du drömmer om — jag hittar rätt frisör åt dig i Stockholm.',
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [suggsDismissed, setSuggsDismissed] = useState(false)
  const [counter, setCounter] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, typing])

  // Animate AI badge on mount
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      gsap.to('.js-ai-badge', {
        scale: 1.12,
        duration: 2.5,
        yoyo: true, repeat: -1,
        ease: 'sine.inOut',
        transformOrigin: 'center center',
      })
      gsap.from('.js-ai-header', { y: -20, opacity: 0, duration: 0.6, ease: 'power2.out' })
      gsap.from('.js-first-message', { y: 20, opacity: 0, duration: 0.7, ease: 'power2.out', delay: 0.3 })
      gsap.from('.js-suggestions > *', {
        x: -16, opacity: 0,
        stagger: 0.08, duration: 0.5, ease: 'power2.out', delay: 0.6,
      })
    }
    init()
  }, [])

  const send = (text?: string) => {
    const msg = (text ?? input).trim()
    if (!msg || typing) return
    setSuggsDismissed(true)
    setInput('')
    setMessages((prev) => [...prev, { from: 'user', text: msg }])
    setTyping(true)

    setTimeout(async () => {
      setTyping(false)
      const key = `default${counter % 4}` as keyof typeof AI_RESPONSES
      setCounter((c) => c + 1)
      const reply = AI_RESPONSES[key]
      const matchedSalons = ['s1', 's3', 's6', 's2']
      setMessages((prev) => [
        ...prev,
        { from: 'ai', text: reply, salonIds: [matchedSalons[counter % 4]] },
      ])

      // Animate new message
      const { gsap } = await import('gsap')
      gsap.from('.js-msg:last-child', { y: 14, opacity: 0, duration: 0.4, ease: 'power2.out' })
    }, 1500)
  }

  const renderText = (text: string) =>
    text.split('**').map((part, i) =>
      i % 2 === 1 ? (
        <b key={i} style={{ color: 'var(--gold-light)', fontWeight: 600 }}>{part}</b>
      ) : (
        part
      )
    )

  return (
    <>
      <Nav />
      <div style={{
        paddingTop: 64,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg)',
      }}>
        {/* Chat header */}
        <div
          className="js-ai-header"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '16px 24px',
            borderBottom: '1px solid var(--border)',
            background: 'var(--card)',
            flexShrink: 0,
          }}
        >
          <Link href="/" style={{
            display: 'flex', alignItems: 'center', gap: 6,
            color: 'var(--text-muted)', fontSize: '0.85rem', textDecoration: 'none',
            transition: 'color 0.2s',
          }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
          </Link>

          <div
            className="js-ai-badge"
            style={{
              width: 42, height: 42,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--gold), var(--accent))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.2rem',
              color: 'var(--gold-on)',
              flexShrink: 0,
              transformOrigin: 'center center',
            }}
          >✦</div>

          <div>
            <div style={{
              fontFamily: 'var(--font-playfair), serif',
              fontSize: '1.05rem',
              fontWeight: 700,
              color: 'var(--white)',
            }}>AI-rådgivare</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', display: 'inline-block' }} />
              Online · Stylistmatchning
            </div>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            maxWidth: 860,
            width: '100%',
            margin: '0 auto',
          }}
        >
          {messages.map((m, i) => (
            <div
              key={i}
              className="js-msg"
              style={{
                alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '78%',
              }}
            >
              <div style={{
                padding: '13px 18px',
                borderRadius: m.from === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                background: m.from === 'user' ? 'var(--gold)' : 'var(--card)',
                color: m.from === 'user' ? 'var(--gold-on)' : 'var(--text)',
                border: m.from === 'user' ? 'none' : '1px solid var(--border)',
                fontSize: '0.9rem',
                lineHeight: 1.65,
              }}>
                {i === 0 && <span className="js-first-message">{renderText(m.text)}</span>}
                {i !== 0 && renderText(m.text)}
              </div>

              {/* Salon recommendation cards */}
              {m.salonIds && (
                <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {m.salonIds.map((sid) => {
                    const s = salons.find((x) => x.id === sid)
                    if (!s) return null
                    return (
                      <Link
                        key={sid}
                        href={`/salonger/${sid}`}
                        className="klipp-card klipp-card-interactive"
                        style={{
                          padding: 14,
                          display: 'flex',
                          gap: 12,
                          alignItems: 'center',
                          textDecoration: 'none',
                        }}
                      >
                        <div style={{
                          width: 48, height: 48,
                          background: 'linear-gradient(135deg, #1c1916, #2a2520)',
                          borderRadius: 10,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '1.3rem',
                          flexShrink: 0,
                        }}>{s.emoji}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontFamily: 'var(--font-playfair), serif', fontSize: '0.95rem', color: 'var(--white)', fontWeight: 700 }}>{s.name}</div>
                          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{s.area} · ★ {s.rating} · från {s.price}</div>
                        </div>
                        <span style={{ color: 'var(--gold)', fontSize: '0.85rem' }}>→</span>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          ))}

          {/* Suggestion chips */}
          {!suggsDismissed && messages.length === 1 && (
            <div className="js-suggestions" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 100,
                    border: '1px solid var(--border)',
                    background: 'var(--surface)',
                    color: 'var(--text-muted)',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--gold-muted)'
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--gold-light)'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'
                  }}
                >{s}</button>
              ))}
            </div>
          )}

          {/* Typing indicator */}
          {typing && (
            <div style={{ alignSelf: 'flex-start' }}>
              <div style={{
                padding: '14px 18px',
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '18px 18px 18px 4px',
                display: 'flex',
                gap: 5,
                alignItems: 'center',
              }}>
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="typing-dot"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input area */}
        <div style={{
          borderTop: '1px solid var(--border)',
          background: 'var(--card)',
          padding: '14px 24px',
          flexShrink: 0,
        }}>
          <div style={{
            maxWidth: 860,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: 100,
            padding: '10px 10px 10px 20px',
            transition: 'border-color 0.2s',
          }}
            onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--gold-muted)' }}
            onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
          >
            {/* Image upload */}
            <button
              title="Ladda upp bild"
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--text-muted)',
                display: 'flex', alignItems: 'center',
                padding: 4, borderRadius: 8,
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--gold)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <path d="m21 15-5-5L5 21"/>
              </svg>
            </button>

            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') send() }}
              placeholder="Beskriv din drömfrisyr…"
              style={{
                flex: 1, background: 'transparent', border: 'none', outline: 'none',
                color: 'var(--text)',
                fontFamily: 'var(--font-dm-sans), sans-serif',
                fontSize: '0.92rem',
              }}
            />

            <button
              onClick={() => send()}
              disabled={!input.trim() || typing}
              style={{
                width: 40, height: 40,
                borderRadius: '50%',
                background: input.trim() && !typing ? 'var(--gold)' : 'var(--surface)',
                color: input.trim() && !typing ? 'var(--gold-on)' : 'var(--text-dim)',
                border: 'none',
                cursor: input.trim() && !typing ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
                flexShrink: 0,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

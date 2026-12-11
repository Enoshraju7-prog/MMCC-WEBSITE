'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Image from 'next/image'
import { useBooking } from '@frontend/contexts/booking-context'

const HEADLINES = [
  ['MM', 'Car', 'Care.'],
  ['We Take', 'Care of', 'Your Car.'],
]

// hero-5 is first and featured — stays 7 sec. Others rotate at 4.5 sec.
const SLIDES = [
  { src: '/uploads/hero-5.jpg', duration: 7000, pos: 'center' },
  { src: '/uploads/hero-1.jpg', duration: 4500, pos: 'center' },
  { src: '/uploads/hero-6.jpg', duration: 4500, pos: 'center' },
]

function HeroHeadline() {
  const [idx, setIdx] = useState(0)
  const [lines, setLines] = useState(HEADLINES[0])
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])

  useLayoutEffect(() => {
    const spans = lineRefs.current.filter(Boolean)
    gsap.fromTo(
      spans,
      { y: '110%' },
      { y: '0%', duration: 0.95, ease: 'power4.out', stagger: 0.12, delay: 0.4 }
    )
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      const spans = lineRefs.current.filter(Boolean)
      const nextIdx = (idx + 1) % HEADLINES.length

      gsap.to(spans, {
        y: '-110%',
        duration: 0.55,
        ease: 'power2.in',
        stagger: 0.06,
        onComplete: () => {
          setLines(HEADLINES[nextIdx])
          setIdx(nextIdx)
          gsap.fromTo(
            spans,
            { y: '110%' },
            { y: '0%', duration: 0.8, ease: 'power4.out', stagger: 0.1 }
          )
        },
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [idx])

  return (
    <div ref={containerRef} style={{ marginBottom: '48px' }}>
      {lines.map((line, i) => (
        <div key={i} style={{ overflow: 'hidden', lineHeight: 1.0 }}>
          <span
            ref={(el) => { lineRefs.current[i] = el }}
            style={{
              display: 'block',
              fontFamily: 'var(--font-big-shoulders, sans-serif)',
              fontSize: 'clamp(48px, 7vw, 110px)',
              fontWeight: 400,
              lineHeight: 1.0,
              textTransform: 'uppercase',
              color: '#fff',
              letterSpacing: '-1px',
            }}
          >
            {line}
          </span>
        </div>
      ))}
    </div>
  )
}

function HeroSlideshow() {
  const [current, setCurrent] = useState(0)
  const currentRef = useRef(0)
  const imgRefs = useRef<(HTMLDivElement | null)[]>([])
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  // Entrance animation
  useLayoutEffect(() => {
    if (wrapRef.current) {
      gsap.fromTo(wrapRef.current, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 1.2, ease: 'power3.out', delay: 0.6 })
    }
  }, [])

  const advance = (from: number) => {
    const next = (from + 1) % SLIDES.length
    const outEl = imgRefs.current[from]
    const inEl = imgRefs.current[next]

    if (outEl) gsap.to(outEl, { opacity: 0, duration: 0.9, ease: 'power2.inOut' })
    if (inEl) gsap.to(inEl, { opacity: 1, duration: 0.9, ease: 'power2.inOut' })

    currentRef.current = next
    setCurrent(next)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => advance(next), SLIDES[next].duration)
  }

  useEffect(() => {
    timerRef.current = setTimeout(() => advance(0), SLIDES[0].duration)
    return () => { if (timerRef.current) clearTimeout(timerRef.current) }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleClick = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    advance(currentRef.current)
  }

  return (
    <div
      ref={wrapRef}
      onClick={handleClick}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        borderRadius: '4px',
        overflow: 'hidden',
        border: '1px solid rgba(201,169,110,0.18)',
        cursor: 'pointer',
      }}
    >
      {SLIDES.map((slide, i) => (
        <div
          key={slide.src}
          ref={(el) => { imgRefs.current[i] = el }}
          style={{
            position: 'absolute',
            inset: 0,
            opacity: i === 0 ? 1 : 0,
          }}
        >
          <Image
            src={slide.src}
            alt={`MM Car Care service ${i + 1}`}
            fill
            priority={i === 0}
            style={{ objectFit: 'cover', objectPosition: slide.pos }}
          />
        </div>
      ))}

      {/* Gold corner accent */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0,
        width: '40px', height: '40px',
        borderTop: '2px solid rgba(201,169,110,0.5)',
        borderLeft: '2px solid rgba(201,169,110,0.5)',
        pointerEvents: 'none',
        zIndex: 2,
      }} />
      <div style={{
        position: 'absolute',
        bottom: 0, right: 0,
        width: '40px', height: '40px',
        borderBottom: '2px solid rgba(201,169,110,0.5)',
        borderRight: '2px solid rgba(201,169,110,0.5)',
        pointerEvents: 'none',
        zIndex: 2,
      }} />

      {/* Slide indicator dots */}
      <div style={{
        position: 'absolute',
        bottom: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '6px',
        zIndex: 3,
      }}>
        {SLIDES.map((_, i) => (
          <div
            key={i}
            style={{
              width: i === current ? '20px' : '6px',
              height: '6px',
              borderRadius: '3px',
              background: i === current ? '#C9A96E' : 'rgba(255,255,255,0.3)',
              transition: 'width 400ms ease, background 400ms ease',
            }}
          />
        ))}
      </div>
    </div>
  )
}

const SUBTITLES = [
  'Car wash, full service, AC, tyres, dent repair — everything under one roof. Trusted by 1,500+ customers in Kakinada.',
  'Book online — we pick up your car, service it, and drop it back home. Or walk into our garage anytime. Trusted by 1,500+ customers in Kakinada.',
]

export default function HeroSection() {
  const { open } = useBooking()
  const heroRef = useRef<HTMLElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const btnsRef = useRef<HTMLDivElement>(null)
  const [subIdx, setSubIdx] = useState(0)
  const [subVisible, setSubVisible] = useState(true)
  const isPausedRef = useRef(false)

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPausedRef.current) return
      setSubVisible(false)
      setTimeout(() => {
        setSubIdx(i => (i + 1) % SUBTITLES.length)
        setSubVisible(true)
      }, 400)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 })
      tl.fromTo(subRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 0.0)
      tl.fromTo(btnsRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 0.85)
    }, heroRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (heroRef.current) {
        const content = heroRef.current.querySelector('.hero-content') as HTMLElement
        if (content) gsap.set(content, { y: y * 0.12 })
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      ref={heroRef}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'stretch',
        background: '#0a0a0a',
        overflow: 'hidden',
      }}
    >
      {/* Subtle gold wash on right */}
      <div style={{
        position: 'absolute', right: 0, top: 0, bottom: 0, width: '50%',
        background: 'linear-gradient(to left, rgba(201,169,110,0.04) 0%, transparent 100%)',
        pointerEvents: 'none',
      }} />


      {/* Split layout */}
      <div
        className="hero-content"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(32px, 4vw, 64px)',
          padding: 'clamp(100px, 12vw, 160px) clamp(24px, 5vw, 80px) clamp(48px, 6vw, 80px)',
          alignItems: 'center',
        }}
      >
        {/* Left: Text */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <HeroHeadline />

          <p
            ref={subRef}
            onMouseEnter={() => { isPausedRef.current = true }}
            onMouseLeave={() => { isPausedRef.current = false }}
            style={{
              fontFamily: 'var(--font-dm-sans, sans-serif)',
              fontSize: 'clamp(15px, 1.5vw, 18px)',
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.72)',
              marginBottom: '40px',
              maxWidth: '440px',
              opacity: subVisible ? 1 : 0,
              transition: 'opacity 400ms ease',
              minHeight: '4em',
              cursor: 'default',
            }}
          >
            {SUBTITLES[subIdx]}
          </p>

          <div ref={btnsRef} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button
              onClick={open}
              style={{
                background: '#C9A96E',
                color: '#0a0a0a',
                border: '1px solid #C9A96E',
                borderRadius: '9999px',
                padding: '15px 36px',
                fontFamily: 'var(--font-space-mono, monospace)',
                fontSize: '12px',
                letterSpacing: '1.4px',
                textTransform: 'uppercase',
                transition: 'background 250ms ease, color 250ms ease',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#C9A96E' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#C9A96E'; e.currentTarget.style.color = '#0a0a0a' }}
            >
              Book a Service
            </button>

            <a
              href="tel:+919848377309"
              style={{
                background: 'transparent',
                color: '#C9A96E',
                border: '1px solid rgba(201,169,110,0.45)',
                borderRadius: '9999px',
                padding: '15px 28px',
                fontFamily: 'var(--font-space-mono, monospace)',
                fontSize: '12px',
                letterSpacing: '1.4px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'background 250ms ease, border-color 250ms ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(201,169,110,0.08)'; e.currentTarget.style.borderColor = '#C9A96E' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(201,169,110,0.45)' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
              </svg>
              Call 9848377309
            </a>

            <a
              href="https://wa.me/919848377309?text=Hi%20MM%20Car%20Care!%20I%27d%20like%20to%20enquire%20about%20a%20service."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'transparent',
                color: '#C9A96E',
                border: '1px solid rgba(201,169,110,0.45)',
                borderRadius: '9999px',
                padding: '15px 28px',
                fontFamily: 'var(--font-space-mono, monospace)',
                fontSize: '12px',
                letterSpacing: '1.4px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'background 250ms ease, border-color 250ms ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(201,169,110,0.08)'; e.currentTarget.style.borderColor = '#C9A96E' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(201,169,110,0.45)' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.553 4.122 1.522 5.862L0 24l6.302-1.495A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.893 0-3.668-.525-5.184-1.437l-.371-.22-3.742.887.939-3.636-.242-.374A9.946 9.946 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              WhatsApp
            </a>

            <a
              href="https://maps.app.goo.gl/SRBWNggKuSY9ge8k7"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'transparent',
                color: '#C9A96E',
                border: '1px solid rgba(201,169,110,0.45)',
                borderRadius: '9999px',
                padding: '15px 28px',
                fontFamily: 'var(--font-space-mono, monospace)',
                fontSize: '12px',
                letterSpacing: '1.4px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'border-color 200ms ease, color 200ms ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(201,169,110,0.08)'; e.currentTarget.style.borderColor = '#C9A96E' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(201,169,110,0.45)' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              Find Us
            </a>
          </div>
        </div>

        {/* Right: Slideshow */}
        <div className="hero-image-wrap" style={{
          height: 'clamp(380px, 55vh, 640px)',
          position: 'relative',
        }}>
          <HeroSlideshow />
        </div>
      </div>

      {/* Mobile: stack vertically */}
      <style>{`
        @keyframes hero-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.5); }
        }
        @media (max-width: 768px) {
          .hero-content {
            grid-template-columns: 1fr !important;
            padding-top: 100px !important;
            padding-bottom: 40px !important;
            gap: 28px !important;
          }
          .hero-image-wrap {
            height: 56vw !important;
            min-height: 260px !important;
            max-height: 420px !important;
          }
        }
      `}</style>
    </section>
  )
}

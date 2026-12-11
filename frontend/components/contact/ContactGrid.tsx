'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const HOURS = [
  { day: 'Monday', time: '9:00 AM – 9:00 PM', open: true },
  { day: 'Tuesday', time: '9:00 AM – 9:00 PM', open: true },
  { day: 'Wednesday', time: '9:00 AM – 9:00 PM', open: true },
  { day: 'Thursday', time: '9:00 AM – 9:00 PM', open: true },
  { day: 'Friday', time: '9:00 AM – 9:00 PM', open: true },
  { day: 'Saturday', time: '9:00 AM – 9:00 PM', open: true },
  { day: 'Sunday', time: 'Closed', open: false },
]

const placeholderStyle = `
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
`

export default function ContactGrid() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLElement>(null)

  const today = new Date().getDay()

  useEffect(() => {
    const header = headerRef.current
    if (header) {
      const ctx = gsap.context(() => {
        gsap.from('.contact-label', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out', delay: 0.2 })
        gsap.from('.contact-heading-line', {
          y: '105%',
          duration: 0.95,
          ease: 'power4.out',
          stagger: 0.1,
          delay: 0.35,
        })
      }, header)
      return () => ctx.revert()
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.from('.contact-left', {
        x: -50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 75%', once: true },
      })
      gsap.from('.contact-right', {
        x: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 75%', once: true },
        delay: 0.1,
      })
      gsap.from('.contact-info-row', {
        y: 15,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.contact-info-block', start: 'top 80%', once: true },
        delay: 0.3,
      })
      gsap.from('.hours-row', {
        y: 12,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.hours-block', start: 'top 80%', once: true },
        delay: 0.2,
      })
    }, section)

    return () => ctx.revert()
  }, [])

  const dayIndex = today === 0 ? 6 : today - 1

  return (
    <>
      <style>{placeholderStyle}</style>
      {/* Header */}
      <section
        ref={headerRef}
        style={{
          background: '#0a0a0a',
          padding: 'clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px) clamp(48px, 6vw, 80px)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div
            className="contact-label"
            style={{
              fontFamily: 'var(--font-space-mono, monospace)',
              fontSize: '10px',
              letterSpacing: '1.4px',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.6)',
              marginBottom: '20px',
            }}
          >
            Find Us
          </div>
          {['Get in', 'Touch.'].map((line, i) => (
            <div key={i} style={{ overflow: 'hidden' }}>
              <h1
                className="contact-heading-line"
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-big-shoulders, sans-serif)',
                  fontSize: 'clamp(52px, 10vw, 130px)',
                  fontWeight: 400,
                  lineHeight: 1,
                  textTransform: 'uppercase',
                  color: '#fff',
                }}
              >
                {line}
              </h1>
            </div>
          ))}
        </div>
      </section>

      {/* Main grid */}
      <section style={{ background: '#0a0a0a', padding: 'clamp(48px, 6vw, 96px) clamp(24px, 5vw, 80px)' }}>
        <div
          ref={sectionRef}
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'clamp(48px, 6vw, 96px)',
          }}
        >
          {/* Left column */}
          <div className="contact-left">
            <div className="contact-info-block" style={{ marginBottom: '56px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-space-mono, monospace)',
                  fontSize: '10px',
                  letterSpacing: '1.4px',
                  textTransform: 'uppercase',
                  color: '#fff',
                  marginBottom: '28px',
                }}
              >
                Contact Details
              </div>
              {[
                { label: 'Phone', value: '+91 98483 77309 / +91 63041 04489' },
                { label: 'WhatsApp', value: '+91 98483 77309 / +91 63041 04489' },
                { label: 'Location', value: 'Opp APSP Petrol Bunk, Kakinada – 533 001' },
                { label: 'Mobile Svc', value: 'Available across Kakinada district' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="contact-info-row"
                  style={{
                    display: 'flex',
                    gap: '24px',
                    padding: '13px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-space-mono, monospace)',
                      fontSize: '9px',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      color: '#C9A96E',
                      minWidth: '90px',
                      paddingTop: '2px',
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-dm-sans, sans-serif)',
                      fontSize: '14px',
                      lineHeight: 1.5,
                      color: '#fff',
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
              <a
                href="https://wa.me/919848377309"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  marginTop: '28px',
                  background: '#C9A96E',
                  color: '#0a0a0a',
                  border: '1px solid #C9A96E',
                  borderRadius: '9999px',
                  padding: '12px 28px',
                  fontFamily: 'var(--font-space-mono, monospace)',
                  fontSize: '11px',
                  letterSpacing: '1.4px',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'background 250ms ease, color 250ms ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#C9A96E' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = '#C9A96E'; e.currentTarget.style.color = '#0a0a0a' }}
              >
                Book via WhatsApp
              </a>
            </div>

            {/* Hours */}
            <div className="hours-block">
              <div
                style={{
                  fontFamily: 'var(--font-space-mono, monospace)',
                  fontSize: '10px',
                  letterSpacing: '1.4px',
                  textTransform: 'uppercase',
                  color: '#fff',
                  marginBottom: '20px',
                }}
              >
                Working Hours
              </div>
              {HOURS.map((h, i) => {
                const isToday = i === dayIndex
                return (
                  <div
                    key={h.day}
                    className="hours-row"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '11px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-space-mono, monospace)',
                        fontSize: '10px',
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                        color: isToday ? '#C9A96E' : '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                      }}
                    >
                      {h.day}
                      {isToday && (
                        <span
                          style={{
                            fontSize: '7px',
                            background: '#C9A96E',
                            color: '#0a0a0a',
                            padding: '2px 7px',
                            borderRadius: '9999px',
                          }}
                        >
                          Today
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-space-mono, monospace)',
                        fontSize: '10px',
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase',
                        color: h.open ? (isToday ? '#C9A96E' : '#fff') : 'rgba(255,255,255,0.35)',
                      }}
                    >
                      {h.time}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right column */}
          <div className="contact-right">
            {/* Map placeholder */}
            <div style={{ marginBottom: '48px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-space-mono, monospace)',
                  fontSize: '10px',
                  letterSpacing: '1.4px',
                  textTransform: 'uppercase',
                  color: '#fff',
                  marginBottom: '16px',
                }}
              >
                Location – Kakinada, AP
              </div>
              <a
                href="https://maps.app.goo.gl/SRBWNggKuSY9ge8k7"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  width: '100%',
                  height: '240px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  position: 'relative',
                  background: '#111',
                  cursor: 'pointer',
                }}
              >
                <iframe
                  src="https://maps.google.com/maps?q=17.011141,82.248170&output=embed&z=18"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: 'block', pointerEvents: 'none' }}
                  loading="lazy"
                  title="MM Car Care location"
                />
                {/* Open Maps button — top right, prominent */}
                <div style={{
                  position: 'absolute',
                  top: '12px', right: '12px',
                  background: '#000',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '6px',
                  padding: '10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  zIndex: 10,
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#C9A96E">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span style={{
                    fontFamily: 'var(--font-space-mono, monospace)',
                    fontSize: '11px', letterSpacing: '1.2px',
                    textTransform: 'uppercase', color: '#fff',
                    fontWeight: 700,
                  }}>
                    Open Maps →
                  </span>
                </div>
                {/* Bottom label */}
                <div style={{
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  background: 'linear-gradient(to top, rgba(10,10,10,0.8) 0%, transparent 100%)',
                  padding: '14px 16px 12px',
                }}>
                  <span style={{
                    fontFamily: 'var(--font-space-mono, monospace)',
                    fontSize: '9px', letterSpacing: '1px',
                    textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)',
                  }}>
                    Kakinada · Andhra Pradesh
                  </span>
                </div>
              </a>
            </div>

            {/* Call / WhatsApp */}
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-space-mono, monospace)',
                  fontSize: '10px',
                  letterSpacing: '1.4px',
                  textTransform: 'uppercase',
                  color: '#fff',
                  marginBottom: '4px',
                }}
              >
                Talk to Us
              </div>
              <p style={{ fontFamily: 'var(--font-dm-sans, sans-serif)', fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '20px', lineHeight: 1.5 }}>
                Call or WhatsApp us — we reply during working hours.
              </p>
              <a
                href="tel:+919848377309"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  width: '100%', boxSizing: 'border-box',
                  background: '#C9A96E', color: '#0a0a0a',
                  border: '1px solid #C9A96E', borderRadius: '9999px',
                  padding: '14px 24px', marginBottom: '10px',
                  fontFamily: 'var(--font-space-mono, monospace)', fontSize: '12px',
                  letterSpacing: '1.4px', textTransform: 'uppercase', textDecoration: 'none',
                  transition: 'background 250ms ease, color 250ms ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#C9A96E' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = '#C9A96E'; e.currentTarget.style.color = '#0a0a0a' }}
              >
                Call 9848377309
              </a>
              <a
                href="https://wa.me/919848377309?text=Hi%20MM%20Car%20Care!%20I%27d%20like%20to%20enquire%20about%20a%20service."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  width: '100%', boxSizing: 'border-box',
                  background: 'transparent', color: '#C9A96E',
                  border: '1px solid #C9A96E', borderRadius: '9999px',
                  padding: '14px 24px', marginBottom: '10px',
                  fontFamily: 'var(--font-space-mono, monospace)', fontSize: '12px',
                  letterSpacing: '1.4px', textTransform: 'uppercase', textDecoration: 'none',
                  transition: 'background 250ms ease, color 250ms ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(201,169,110,0.1)' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

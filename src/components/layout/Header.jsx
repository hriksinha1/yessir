import { useEffect, useRef } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { APP_LINK } from '../../content/data.js'
import { useUIStore } from '../../store/useUIStore.js'
import { useMotionStore } from '../../store/useMotionStore.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import { gsap, ScrollTrigger, useGSAP } from '../../motion/gsap.js'
import { scrollToTarget } from '../../motion/scrollTo.js'
import ScrollProgress from './ScrollProgress.jsx'

export default function Header() {
  const dropdown = useUIStore((state) => state.dropdown)
  const mobileOpen = useUIStore((state) => state.mobileOpen)
  const headerHidden = useUIStore((state) => state.headerHidden)
  const activeSection = useUIStore((state) => state.activeSection)
  const setDropdown = useUIStore((state) => state.setDropdown)
  const setMobileOpen = useUIStore((state) => state.setMobileOpen)
  const setHeaderHidden = useUIStore((state) => state.setHeaderHidden)
  const setActiveSection = useUIStore((state) => state.setActiveSection)
  const headerRef = useRef(null)
  const menuButtonRef = useRef(null)
  const mobileNavRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const handlePointer = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setDropdown(null)
    }
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setDropdown(null)
        setMobileOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [setDropdown, setMobileOpen])

  useEffect(() => {
    if (!mobileOpen) {
      useMotionStore.getState().lenis?.start()
      return
    }
    useMotionStore.getState().lenis?.stop()
    const focusFrame = window.requestAnimationFrame(() => {
      window.setTimeout(() => mobileNavRef.current?.querySelector('a')?.focus(), 50)
    })
    return () => window.cancelAnimationFrame(focusFrame)
  }, [mobileOpen])

  useEffect(() => {
    if (!mobileOpen) return
    const trapFocus = (event) => {
      if (event.key !== 'Tab' || !mobileNavRef.current) return
      const items = [...mobileNavRef.current.querySelectorAll('a, button')]
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', trapFocus)
    return () => document.removeEventListener('keydown', trapFocus)
  }, [mobileOpen])

  useGSAP(() => {
    if (reducedMotion) return

    const progress = headerRef.current?.querySelector('.scroll-progress-bar')
    if (progress) {
      gsap.to(progress, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })
    }

    let lastY = window.scrollY
    const trigger = ScrollTrigger.create({
      start: 8,
      end: 'max',
      onUpdate: (self) => {
        const scrolled = window.scrollY > 8
        headerRef.current?.classList.toggle('scrolled', scrolled)

        if (dropdown || mobileOpen || headerRef.current?.contains(document.activeElement)) {
          setHeaderHidden(false)
          return
        }
        if (window.scrollY > 120 && self.direction > 0 && window.scrollY > lastY) setHeaderHidden(true)
        if (self.direction < 0) setHeaderHidden(false)
        lastY = window.scrollY
      },
    })

    const sectionTargets = [
      ['experiences', 'Massage'],
      ['yesroom', 'YesRoom'],
      ['booking', 'How it works'],
      ['faq', 'FAQs'],
    ]
    const sectionTriggers = sectionTargets.map(([id, label]) => {
      const element = document.getElementById(id)
      if (!element) return null
      return ScrollTrigger.create({
        trigger: element,
        start: 'top 35%',
        end: 'bottom 35%',
        onEnter: () => setActiveSection(label),
        onEnterBack: () => setActiveSection(label),
        onLeave: () => setActiveSection((current) => current === label ? null : current),
        onLeaveBack: () => setActiveSection((current) => current === label ? null : current),
      })
    })

    return () => {
      trigger.kill()
      sectionTriggers.forEach((item) => item?.kill())
    }
  }, { scope: headerRef, dependencies: [reducedMotion, dropdown, mobileOpen] })

  const handleAnchor = (event, hash) => {
    event.preventDefault()
    setDropdown(null)
    setMobileOpen(false)
    scrollToTarget(hash)
  }

  const toggleMenu = (name) => setDropdown(dropdown === name ? null : name)

  return (
    <header className={`header ${headerHidden ? 'header-hidden' : ''}`} ref={headerRef}>
      <div className="container nav">
        <a className="brand" href="#" aria-label="YES-SIR" onClick={(event) => handleAnchor(event, '#')}>
          <span className="brand-mark" aria-hidden="true">Y</span>
          <span>YES-SIR</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a className={activeSection === null ? 'active' : ''} href="#" onClick={(event) => handleAnchor(event, '#')}>Home</a>
          <div className="nav-dropdown">
            <button type="button" onClick={() => toggleMenu('massage')} aria-expanded={dropdown === 'massage'} aria-controls="massage-menu">
              Massage <ChevronDown size={14} />
            </button>
            <div className={`dropdown-panel ${dropdown === 'massage' ? 'open' : ''}`} id="massage-menu" aria-hidden={dropdown !== 'massage'} onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setDropdown(null)
            }}>
              <a href="#experiences" onClick={(event) => handleAnchor(event, '#experiences')}>Massage experiences</a>
              <a href="#booking" onClick={(event) => handleAnchor(event, '#booking')}>How booking works</a>
              <a href="#locations" onClick={(event) => handleAnchor(event, '#locations')}>Cities & pricing</a>
            </div>
          </div>
          <a className={activeSection === 'YesRoom' ? 'active' : ''} href="#yesroom" onClick={(event) => handleAnchor(event, '#yesroom')}>YesRoom</a>
          <a className={activeSection === 'How it works' ? 'active' : ''} href="#booking" onClick={(event) => handleAnchor(event, '#booking')}>How it works</a>
          <a href="https://yes-sir.in/about-us">About us</a>
          <a className={activeSection === 'FAQs' ? 'active' : ''} href="#faq" onClick={(event) => handleAnchor(event, '#faq')}>FAQs</a>
        </nav>
        <a className="nav-cta" href={APP_LINK} target="_blank" rel="noreferrer">Book a massage</a>
        <button ref={menuButtonRef} className="menu-button" type="button" aria-label="Open navigation" aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>
      <nav ref={mobileNavRef} id="mobile-navigation" className={`mobile-nav ${mobileOpen ? 'open' : ''}`} aria-label="Mobile navigation" aria-hidden={!mobileOpen} data-lenis-prevent>
          <a href="#" onClick={(event) => handleAnchor(event, '#')}>Home</a>
          <a href="#experiences" onClick={(event) => handleAnchor(event, '#experiences')}>Massage</a>
          <a href="#yesroom" onClick={(event) => handleAnchor(event, '#yesroom')}>YesRoom</a>
          <a href="#booking" onClick={(event) => handleAnchor(event, '#booking')}>How it works</a>
          <a href="https://yes-sir.in/about-us" onClick={() => setMobileOpen(false)}>About us</a>
          <a href="#faq" onClick={(event) => handleAnchor(event, '#faq')}>FAQs</a>
          <a className="mobile-cta" href={APP_LINK} target="_blank" rel="noreferrer">Book a massage</a>
      </nav>
      <ScrollProgress />
    </header>
  )
}

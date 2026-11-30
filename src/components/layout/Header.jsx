import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { APP_LINK } from '../../content/data.js'

export default function Header() {
  const [activeMenu, setActiveMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef(null)

  useEffect(() => {
    const handlePointer = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setActiveMenu(null)
    }
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setActiveMenu(null)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  const toggleMenu = (name) => setActiveMenu(activeMenu === name ? null : name)

  return (
    <header className="header" ref={headerRef}>
      <div className="container nav">
        <a className="brand" href="#" aria-label="YES-SIR home">
          <span className="brand-mark">Y</span>
          <span>YES-SIR</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#">Home</a>
          <div className="nav-dropdown">
            <button type="button" onClick={() => toggleMenu('massage')} aria-expanded={activeMenu === 'massage'} aria-controls="massage-menu">
              Massage <ChevronDown size={14} />
            </button>
            {activeMenu === 'massage' && (
              <div className="dropdown-panel" id="massage-menu">
                <a href="#experiences">Massage experiences</a>
                <a href="#booking">How booking works</a>
                <a href="#locations">Cities & pricing</a>
              </div>
            )}
          </div>
          <a href="#yesroom">YesRoom</a>
          <a href="#booking">How it works</a>
          <a href="https://yes-sir.in/about-us">About us</a>
          <a href="#faq">FAQs</a>
        </nav>
        <a className="nav-cta" href={APP_LINK} target="_blank" rel="noreferrer">Book a massage</a>
        <button className="menu-button" type="button" aria-label="Open navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>
      {mobileOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <a href="#" onClick={() => setMobileOpen(false)}>Home</a>
          <a href="#experiences" onClick={() => setMobileOpen(false)}>Massage</a>
          <a href="#yesroom" onClick={() => setMobileOpen(false)}>YesRoom</a>
          <a href="#booking" onClick={() => setMobileOpen(false)}>How it works</a>
          <a href="https://yes-sir.in/about-us" onClick={() => setMobileOpen(false)}>About us</a>
          <a href="#faq" onClick={() => setMobileOpen(false)}>FAQs</a>
          <a className="mobile-cta" href={APP_LINK} target="_blank" rel="noreferrer">Book a massage</a>
        </nav>
      )}
    </header>
  )
}

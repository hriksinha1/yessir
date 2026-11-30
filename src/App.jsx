import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X, ArrowRight, Clock3, ShieldCheck, Star } from 'lucide-react'
import './App.css'

const services = [
  ['Hourly bookings', 'hourly-bookings'],
  ['Bathroom Cleaning', 'bathroom-surface-cleaning'],
  ['Fridge Cleaning', 'fridge-surface-cleaning'],
  ['Packing or Unpacking', 'packing-unpacking'],
  ['Utensils', 'utensils'],
  ['Kitchen Prep', 'kitchen-prep'],
  ['Dusting & Wiping', 'dusting'],
  ['Sweeping & Mopping', 'sweeping-mopping'],
  ['Pre-Party Express Clean', 'pre-party-express-clean'],
  ['Complete Wardrobe Cleaning', 'complete-wardrobe-cleaning'],
  ['After-Party Express Clean', 'after-party-express-clean'],
  ['Ironing & Folding', 'ironing-folding'],
  ['Window Cleaning', 'window'],
  ['Laundry', 'laundry'],
  ['Kitchen Cleaning', 'kitchen-cleaning'],
  ['Balcony Cleaning', 'balcony'],
  ['Fan Cleaning', 'fan-cleaning'],
  ['Kitchen Cabinet Cleaning', 'kitchen-cabinet-cleaning'],
  ['Plant Care', 'plant-care'],
  ['Car Surface Cleaning', 'car-surface-cleaning'],
]

const cities = ['Bengaluru', 'Delhi', 'Noida', 'Gurgaon', 'Mumbai', 'Pune', 'Hyderabad', 'Chennai', 'Jaipur', 'Kolkata', 'Ahmedabad']

const faqs = [
  ['What is Yes-Sir?', 'Yes-Sir is a household-services brand for convenient, professional home help. Service availability and booking details are confirmed for each location.'],
  ['How do I book services?', 'Choose a service and request availability in your locality. Confirm the exact scope and timing before a booking is created.'],
  ['How quickly can a professional reach my home?', 'Arrival times depend on location and availability. Service times are confirmed when a request is processed.'],
  ['Can I schedule a booking for later?', 'Yes. You can choose scheduled booking and select a time that works for you.'],
  ['Can I create a recurring booking?', 'Yes. Recurring slots let you choose regular service on a repeat schedule.'],
  ['How is Yes-Sir different from hiring help directly?', 'Yes-Sir is designed around clear service selection, transparent scope and a convenient locality request process.'],
  ['Where is Yes-Sir available?', 'Service availability varies by locality. Use the locality request to check the latest service coverage.'],
  ['How can I contact customer support?', 'Contact details for Yes-Sir will appear here when official support channels are confirmed.'],
]

function Header() {
  const [activeMenu, setActiveMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef(null)

  useEffect(() => {
    const close = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setActiveMenu(null)
      if (event.key === 'Escape') {
        setActiveMenu(null)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
    }
  }, [])

  const toggleMenu = (name) => setActiveMenu(activeMenu === name ? null : name)

  return (
    <header className="header" ref={headerRef}>
      <div className="container nav">
        <a className="brand" href="#" aria-label="Yes-Sir home">
          <span className="brand-mark">Y</span>
          <span>Yes-Sir</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#why-us">Why us</a>
          <div className="nav-dropdown">
            <button type="button" onClick={() => toggleMenu('services')} aria-expanded={activeMenu === 'services'}>
              Services <ChevronDown size={14} />
            </button>
            {activeMenu === 'services' && (
              <div className="dropdown-panel services-panel">
                {services.map(([name]) => <a key={name} href="#services">{name}</a>)}
              </div>
            )}
          </div>
          <div className="nav-dropdown">
            <button type="button" onClick={() => toggleMenu('cities')} aria-expanded={activeMenu === 'cities'}>
              Cities <ChevronDown size={14} />
            </button>
            {activeMenu === 'cities' && (
              <div className="dropdown-panel cities-panel">
                {cities.map((city) => <a key={city} href="#footer">{city}</a>)}
              </div>
            )}
          </div>
          <a href="#how-it-works">How it works</a>
          <a href="#faq">FAQs</a>
        </nav>
        <button className="menu-button" type="button" aria-label="Open menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>
      {mobileOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <a href="#why-us" onClick={() => setMobileOpen(false)}>Why us</a>
          <button type="button" onClick={() => toggleMenu('mobile-services')} aria-expanded={activeMenu === 'mobile-services'}>
            Services <ChevronDown size={16} />
          </button>
          {activeMenu === 'mobile-services' && <div className="mobile-submenu">{services.map(([name]) => <a key={name} href="#services" onClick={() => setMobileOpen(false)}>{name}</a>)}</div>}
          <button type="button" onClick={() => toggleMenu('mobile-cities')} aria-expanded={activeMenu === 'mobile-cities'}>
            Cities <ChevronDown size={16} />
          </button>
          {activeMenu === 'mobile-cities' && <div className="mobile-submenu">{cities.map((city) => <a key={city} href="#footer" onClick={() => setMobileOpen(false)}>{city}</a>)}</div>}
          <a href="#how-it-works" onClick={() => setMobileOpen(false)}>How it works</a>
          <a href="#faq" onClick={() => setMobileOpen(false)}>FAQs</a>
        </nav>
      )}
    </header>
  )
}

function StoreBadges({ compact = false }) {
  return null
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="availability"><span />Trusted home support · availability by locality</p>
          <h1>Trusted house help<br />in minutes!</h1>
          <p className="hero-description">Your home, professionally cared for — exactly when you need it.</p>
          <a className="locality-button" href="#footer">Request Yes-Sir in your locality <ArrowRight size={16} /></a>
          <div className="hero-actions">
            <div className="rating">
              <span className="rating-stars">★★★★★</span>
              <strong>Trusted</strong>
              <span>professionals, clear service scope</span>
              <small>Availability varies by locality</small>
            </div>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img src="/assets/hero-pro-namaste.png" alt="A household professional welcoming a customer" fetchPriority="high" />
        </div>
      </div>
    </section>
  )
}

function PressStrip() {
  const logos = [
    ['Bloomberg', 'bloomberg.svg'],
    ['Business Standard', 'business-standard.png'],
    ['The Economic Times', 'economic-times.svg'],
    ['India Today', 'india-today.png'],
    ['YourStory', 'yourstory.svg'],
    ['Inc42', 'inc42.png'],
  ]
  return (
    <section className="press-strip" aria-label="Featured press">
      <div className="container press-row">
        <span className="press-label">Featured in</span>
        <div className="press-logos">
          {logos.map(([name, file]) => <img key={name} src={`/press/${file}`} alt={name} />)}
        </div>
      </div>
    </section>
  )
}

function Stats() {
  const stats = [
    ['500,000+', 'Homes that trust us', <ShieldCheck key="shield" size={16} />],
    ['1,000,000+', 'Hours saved', <Clock3 key="clock" size={16} />],
    ['10,000+', 'Professionals', <Star key="star" size={16} />],
  ]
  return (
    <section className="why-us" id="why-us">
      <div className="container">
        <p className="eyebrow">Why us</p>
        <h2>No more planning<br />around your house help.</h2>
        <p className="section-description">Our professional team is focused on dependable, carefully scoped help.</p>
        <div className="stats-grid">
          {stats.map(([value, label, icon]) => (
            <article className="stat-card" key={label}>
              <div className="stat-icon">{icon}</div>
              <strong>{value}</strong>
              <span>{label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <p className="eyebrow">Our Services</p>
        <h2>Book trusted house help.</h2>
        <p className="section-description">From hourly bookings to express cleans to daily upkeep, Yes-Sir has you covered.</p>
        <div className="service-grid">
          {services.map(([name, file]) => (
            <a className="service-card" href="#" key={name} aria-label={`Book ${name}`}>
              <img src={`/assets/${file}.webp`} alt="" loading="lazy" />
              <div className="service-card-footer"><span>{name}</span><ArrowRight size={13} /></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    {
      title: 'Pick from 20 trusted services',
      copy: 'Browse trusted service categories - from hourly bookings to per-task jobs to express cleans.',
      screens: ['/app-screens/step-1-a.webp', '/app-screens/step-1-b.webp', '/app-screens/step-1-c.webp'],
    },
    {
      title: 'Add it to your cart',
      copy: 'Stack multiple tasks into one booking. Your Pro handles them all in a single visit.',
      screens: ['/app-screens/step-2.webp'],
    },
    {
      title: 'Choose instant, scheduled, or recurring. Pay & done!',
      copy: 'Request help promptly, book for later or arrange a recurring visit.',
      screens: ['/app-screens/step-3-a-instant.webp', '/app-screens/step-3-b-scheduled.webp', '/app-screens/step-3-c-recurring.webp'],
    },
  ]
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <h2>Simple steps to a cleaner home.</h2>
        <p>Follow these simple steps to get house help in 15 minutes.</p>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <article className="step-card" key={step.title}>
              <div className={`phone-stage stage-${index + 1}`}>
                {step.screens.map((screen, screenIndex) => (
                  <img key={screen} src={screen} alt="" loading="lazy" className={`phone phone-${screenIndex + 1}`} />
                ))}
              </div>
              <span className="step-number">STEP {index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const reviews = [
    ['“A clear, convenient way to arrange household help around the week.”', 'A', 'Illustrative review', 'Community'],
    ['“A simple service request that keeps the scope and timing easy to understand.”', 'B', 'Illustrative review', 'Community'],
    ['“Professional help with attention to detail makes everyday upkeep easier.”', 'C', 'Illustrative review', 'Community'],
    ['“Flexible options are helpful for both quick visits and regular support.”', 'D', 'Illustrative review', 'Community'],
  ]
  return (
    <section className="testimonials">
      <div className="container">
        <p className="eyebrow">Our Community</p>
        <h2>Loved by Yes-Sir<br />homes.</h2>
        <p className="section-description">Illustrative customer feedback — replace with verified reviews before publishing.</p>
        <div className="testimonial-grid">
          {reviews.map(([text, initial, name, locality]) => (
            <article className="testimonial-card" key={name}>
              <div className="testimonial-stars">★★★★★</div>
              <p>{text}</p>
              <div className="reviewer"><span>{initial}</span><div><strong>{name}</strong><small>{locality}</small></div></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq" id="faq">
      <div className="container faq-container">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <article className={`faq-item ${open === index ? 'open' : ''}`} key={question}>
              <h3>
                <button type="button" aria-expanded={open === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(open === index ? -1 : index)}>
                  <span>{question}</span><ChevronDown size={16} />
                </button>
              </h3>
              <div className="faq-answer" id={`faq-answer-${index}`} hidden={open !== index}><p>{answer}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function DownloadCta() {
  return (
    <section className="download-section">
      <div className="container">
        <div className="download-card">
          <div className="cta-phones" aria-hidden="true">
            <img src="/app-screens/step-1-a.webp" alt="" className="cta-phone left" />
            <img src="/app-screens/step-2.webp" alt="" className="cta-phone center" />
            <img src="/app-screens/step-3-a-instant.webp" alt="" className="cta-phone right" />
          </div>
          <h2>Get trusted house help in<br />minutes.</h2>
          <p>Discover convenient home services, whenever you need them.</p>
          <a className="locality-button" href="#footer">Request availability <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div><div className="footer-brand"><span className="brand-mark">Y</span><span>Yes-Sir</span></div><p>Trusted household support for modern homes.</p><span>Official contact details to be confirmed</span></div>
          <div><h3>Support</h3><a href="#faq">FAQs</a><a href="#faq">Customer support</a><a href="#how-it-works">How it works</a></div>
          <div><h3>Company</h3><a href="#why-us">Why Yes-Sir</a><a href="#footer">Careers</a><a href="#footer">Press</a></div>
          <div><h3>Legal</h3><a href="#footer">Privacy policy</a><a href="#footer">Terms</a><a href="#footer">Safety</a></div>
          <div><h3>Press</h3><a href="#footer">Bloomberg</a><a href="#footer">Reuters</a><a href="#footer">Economic Times</a></div>
        </div>
        <div className="footer-links"><div><b>All Services</b><span>Hourly bookings · Cleaning · Laundry · Ironing · Kitchen prep</span></div><div><b>All Cities</b><span>{cities.join(' · ')}</span></div></div>
        <div className="footer-bottom"><span>© 2026 Yes-Sir. All rights reserved.</span><div><a href="#footer">Official social profiles pending</a></div></div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PressStrip />
        <Stats />
        <Services />
        <HowItWorks />
        <Testimonials />
        <Faq />
        <DownloadCta />
      </main>
      <Footer />
    </>
  )
}

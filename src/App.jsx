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
  ['What is Pronto?', 'Pronto is an on-demand and subscription-based house help platform for urban homes. It connects trained professionals with people who need help with cleaning, laundry, kitchen and bathroom upkeep.'],
  ['What is Pronto Verified?', 'Pronto Verified is a premium booking with an additional recorded safety check. Footage is encrypted and anonymised, retained only for a short dispute period and deleted afterwards.'],
  ['How do I book services?', 'Download the Pronto app, select the chores you need help with, choose a time and confirm. A verified professional will take it from there.'],
  ['How quickly can a Pronto Professional reach my home?', 'Instant bookings can bring a verified professional to eligible homes in as little as 15 minutes.'],
  ['Can I schedule a booking for later?', 'Yes. You can choose scheduled booking and select a time that works for you.'],
  ['Can I create a recurring booking?', 'Yes. Recurring slots let you choose regular service on a repeat schedule.'],
  ['How is Pronto different from hiring house help directly?', 'Pronto provides trained, background-verified professionals, transparent app pricing, instant reassignment and easy rescheduling.'],
  ['How do I download the Pronto app?', 'The app is available on Google Play for Android and the Apple App Store for iPhone. Search for “Pronto - house help”.'],
  ['What cities is Pronto available in?', 'Pronto is live in Bengaluru, Delhi, Noida, Gurgaon, Mumbai, Pune, Hyderabad and several more cities.'],
  ['How can I contact customer support?', 'You can reach the Pronto support team through in-app support chat after creating a booking.'],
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
        <a className="brand" href="#" aria-label="Pronto home">
          <span className="brand-mark">P</span>
          <span>Pronto</span>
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
  return (
    <div className={`store-badges ${compact ? 'compact' : ''}`}>
      <a href="https://play.google.com/store/apps/details?id=com.company.pronto&hl=en_IN" aria-label="Get Pronto on Google Play">
        <img src="/assets/badge-google-play.png" alt="Get it on Google Play" />
      </a>
      <a href="https://apps.apple.com/in/app/pronto-house-help-in-minutes/id6743402816" aria-label="Download Pronto on the App Store">
        <img src="/assets/badge-app-store.png" alt="Download on the App Store" />
      </a>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="availability"><span />Trusted by 500,000+ homes · 11 cities live</p>
          <h1>Trusted house help<br />in minutes!</h1>
          <p className="hero-description">Your home, professionally cleaned - exactly when you need it.</p>
          <a className="locality-button" href="https://tally.so/r/rjRabo" target="_blank" rel="noreferrer">Request Pronto in your locality <ArrowRight size={16} /></a>
          <div className="hero-actions">
            <StoreBadges />
            <div className="rating">
              <span className="rating-stars">★★★★★</span>
              <strong>4.5</strong>
              <span>from 42,700+ ratings</span>
              <small>Live in Bengaluru, Delhi, Noida, Gurgaon, Mumbai, Pune, Hyderabad <b>+ 4 more cities</b></small>
            </div>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img src="/assets/hero-pro-namaste.png" alt="A smiling Pronto professional welcoming you" fetchPriority="high" />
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
    ['10,000+', 'Pronto Professionals', <Star key="star" size={16} />],
  ]
  return (
    <section className="why-us" id="why-us">
      <div className="container">
        <p className="eyebrow">Why us</p>
        <h2>No more planning<br />around your house help.</h2>
        <p className="section-description">Our team of verified Pronto Professionals are always on time.</p>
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
        <p className="section-description">From hourly bookings to express cleans to daily upkeep, Pronto's got you covered. 20 services, transparent flat pricing.</p>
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
      copy: 'Browse 20 services in the Pronto app - from hourly bookings to per-task jobs to express cleans.',
      screens: ['/app-screens/step-1-a.webp', '/app-screens/step-1-b.webp', '/app-screens/step-1-c.webp'],
    },
    {
      title: 'Add it to your cart',
      copy: 'Stack multiple tasks into one booking. Your Pro handles them all in a single visit.',
      screens: ['/app-screens/step-2.webp'],
    },
    {
      title: 'Choose instant, scheduled, or recurring. Pay & done!',
      copy: 'Get a Pro in minutes, book for later, or set up a recurring slot.',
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
    ['“I’d say it was great value for money. The urgency was handled well, without compromising quality. Really satisfied with the experience.”', 'K', 'Kirti', 'Sector 56'],
    ['“The service was simple and effective. It met my expectations without any hassle. Good overall experience.”', 'N', 'Neha', 'Sector 57'],
    ['“Great work, my home was left spotless and fresh. The cleaning was thorough, and I appreciated the attention to detail.”', 'P', 'Pradnyesh', 'Suncity'],
    ['“The services have definitely improved from the first time. Preferences are kept as top priority. Thank you for making our lives easier with Pronto!”', 'R', 'Ridhi Saluja', 'Sector 56'],
  ]
  return (
    <section className="testimonials">
      <div className="container">
        <p className="eyebrow">Our Testimonials</p>
        <h2>Loved by Pronto<br />homes.</h2>
        <p className="section-description">Real reviews from real homes across India.</p>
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
          <p>Download the Pronto app and book your first service today.</p>
          <StoreBadges compact />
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
          <div><div className="footer-brand"><span className="brand-mark">P</span><span>Pronto</span></div><p>Trusted house help for modern homes.</p><a href="mailto:support@withpronto.com">support@withpronto.com</a></div>
          <div><h3>Support</h3><a href="#faq">FAQs</a><a href="#faq">Customer support</a><a href="#how-it-works">How it works</a></div>
          <div><h3>Company</h3><a href="#why-us">Why Pronto</a><a href="#footer">Careers</a><a href="#footer">Press</a></div>
          <div><h3>Legal</h3><a href="#footer">Privacy policy</a><a href="#footer">Terms</a><a href="#footer">Safety</a></div>
          <div><h3>Press</h3><a href="#footer">Bloomberg</a><a href="#footer">Reuters</a><a href="#footer">Economic Times</a></div>
        </div>
        <div className="footer-links"><div><b>All Services</b><span>Hourly bookings · Cleaning · Laundry · Ironing · Kitchen prep</span></div><div><b>All Cities</b><span>{cities.join(' · ')}</span></div></div>
        <div className="footer-bottom"><span>© 2026 Pronto. All rights reserved.</span><div><a href="#footer">Instagram</a><a href="#footer">LinkedIn</a></div></div>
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

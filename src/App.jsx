import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, ChevronDown, Menu, X, ShieldCheck, LockKeyhole, Clock3,
  UserRoundCheck, MapPin, Star, MessageCircle, CalendarCheck, Smartphone,
  BadgeCheck, HeartHandshake, Building2, House,
} from 'lucide-react'
import './App.css'

const APP_LINK = 'https://play.google.com/store/apps/details?id=com.kvar.yes_sir&hl=en-US'
const IOS_APP_LINK = 'https://apps.apple.com/in/app/yes-sir-services/id6747015283'
const WHATSAPP_LINK = 'https://wa.me/917603070744'

const cities = [
  ['Kolkata', '₹999', 'https://yes-sir.in/male-to-male-massage-kolkata'],
  ['Mumbai', '₹1,599', 'https://yes-sir.in/male-to-male-massage-mumbai'],
  ['Delhi', '₹1,599', 'https://yes-sir.in/male-to-male-massage-delhi'],
  ['Gurgaon', '₹1,599', 'https://yes-sir.in/male-to-male-massage-gurgaon'],
  ['Noida', '₹1,599', 'https://yes-sir.in/male-to-male-massage-noida'],
  ['Bengaluru', '₹1,599', 'https://yes-sir.in/male-to-male-massage-bangalore'],
  ['Hyderabad', '₹1,599', 'https://yes-sir.in/male-to-male-massage-hyderabad'],
  ['Ahmedabad', '₹1,599', 'https://yes-sir.in/male-to-male-massage-ahmedabad'],
  ['Pune', '₹1,599', 'https://yes-sir.in/male-to-male-massage-pune'],
  ['Lucknow', '₹1,599', 'https://yes-sir.in/male-to-male-massage-lucknow'],
]

const reviews = [
  ['“Amazing service. Well trained professionals. Etiquette and manners are upheld by the team. Its easy to book and plan and affordable as well.”', 'Nicholas Kumar', 'Google'],
  ['“The masseuse was really professional and polite, and he knew the pressure points well. The session was relieving and satisfactory.”', 'Lalit Chetan', 'Play Store'],
  ['“The massage services provided by Yes Sir are really very good. His etiquette and massage skills are excellent.”', 'Govind Naidu', 'Google'],
  ['“All the therapists and staff are punctual, serious about their work, disciplined and professional.”', 'Shagnik Bhattacharyya', 'Play Store'],
  ['“Both masseurs were very professional, clean and good at their job. Definitely will only be using Yes Sir app in the future.”', 'Rahul Raja', 'Google'],
  ['“Easy booking, punctual therapist, clean setup, and professional service. Felt relaxed and refreshed.”', 'Ankur Poddar', 'Play Store'],
]

const faqs = [
  ['What is Yes Sir?', 'Yes Sir is a male-to-male home massage booking service in India. Men can book verified male therapists for private wellness sessions at home, in a hotel or in a YesRoom where available.'],
  ['How does booking work?', 'Choose a verified therapist, pick a timeslot between 8 AM and 11 PM, confirm your address and complete the booking in the app.'],
  ['Who are the therapists?', 'Yes Sir provides male therapists for a male-to-male massage experience. Profiles show experience and preferences so you can choose with confidence.'],
  ['How are therapists verified?', 'The official Yes Sir process includes identity checks, training review and service onboarding before therapists appear in the app.'],
  ['Is the service private and safe?', 'Bookings are designed to be discreet, with secure therapist details and clear hygiene and boundary guidelines. Human support is available before or after a session.'],
  ['Can I book at home or in a hotel?', 'Yes Sir supports at-home massage, and hotel sessions are available where supported. Final availability depends on location and the booking address.'],
  ['What is YesRoom?', 'YesRoom is Yes Sir’s private-suite option in select cities. It is available when you prefer not to host the session at home.'],
  ['Which cities are covered?', 'Yes Sir serves Kolkata, Mumbai, Delhi, Gurgaon, Noida, Bengaluru, Hyderabad, Ahmedabad, Pune and Lucknow.'],
  ['What does a session cost?', 'Doorstep sessions start from ₹999 + GST per hour in Kolkata and ₹1,599 + GST per hour in other listed cities. Final pricing depends on city, therapist, slot and add-ons.'],
  ['How can I contact support?', 'Call +91 760 307 0744, email accounts@yes-sir.in or use WhatsApp chat. Support follows the 8 AM–11 PM booking window.'],
]

function Header() {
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
            <button type="button" onClick={() => toggleMenu('massage')} aria-expanded={activeMenu === 'massage'}>
              Massage <ChevronDown size={14} />
            </button>
            {activeMenu === 'massage' && (
              <div className="dropdown-panel">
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

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="availability"><span />Exclusively for men · Male therapists</p>
          <h1>Elite Pampering<br />for Men, by Men.</h1>
          <p className="hero-description">Book verified male therapists for a private massage experience, right at your doorstep.</p>
          <div className="hero-actions">
            <a className="primary-button" href={APP_LINK} target="_blank" rel="noreferrer">Book a massage <ArrowRight size={16} /></a>
            <a className="text-button" href="#experiences">Explore experiences <ArrowRight size={16} /></a>
          </div>
          <div className="hero-trust">
            <span><ShieldCheck />Verified male therapists</span>
            <span><LockKeyhole />Private booking</span>
            <span><MessageCircle />Human support</span>
          </div>
        </div>
        <div className="hero-media">
          <img src="/assets/massage/massage-06.png" alt="Professional male massage therapist providing a private wellness session" fetchPriority="high" />
          <div className="hero-badge"><span>300+</span><small>Verified profiles</small></div>
        </div>
      </div>
    </section>
  )
}

function TrustIndicators() {
  return (
    <section className="trust-strip" aria-label="Yes Sir trust indicators">
      <div className="container trust-grid">
        <article><strong>1,50,000+</strong><span>men have trusted Yes Sir</span></article>
        <article><strong>300+</strong><span>verified therapist profiles</span></article>
        <article><strong>10</strong><span>cities currently served</span></article>
        <article><strong>8 AM–11 PM</strong><span>booking window</span></article>
      </div>
    </section>
  )
}

function MassageServices() {
  const experiences = [
    { title: 'Massage at home', text: 'Professional wellness brought to your private space, with availability confirmed for your address.', image: 'massage-03.png' },
    { title: 'Hotel session', text: 'A discreet option for supported hotel locations, with the same profile and booking experience.', image: 'massage-05.png' },
    { title: 'YesRoom', text: 'A private-suite alternative in select cities, available when you prefer not to host the session.', image: 'massage-09.png' },
  ]
  return (
    <section className="experiences" id="experiences">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Massage experiences</p>
          <h2>Professional care,<br />where you feel comfortable.</h2>
        </div>
        <div className="experience-grid">
          {experiences.map((item) => (
            <article className="experience-card" key={item.title}>
              <img src={`/assets/massage/${item.image}`} alt={`${item.title} massage experience`} loading="lazy" />
              <div className="experience-copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a href={APP_LINK} target="_blank" rel="noreferrer">Check availability <ArrowRight size={15} /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function BookingProcess() {
  const steps = [
    ['01', 'Select therapist', 'Browse 300+ verified male profiles and choose by experience, preferences and availability.', Smartphone],
    ['02', 'Schedule timeslot', 'Choose an available date and time between 8 AM and 11 PM.', CalendarCheck],
    ['03', 'Confirm booking', 'Review your details, confirm the final price and relax while your therapist arrives.', BadgeCheck],
  ]
  return (
    <section className="booking" id="booking">
      <div className="container">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">Simple booking</p><h2>Book a massage<br />in three steps.</h2></div>
          <p>Choose a professional, find a convenient time and confirm the details in a few clear steps.</p>
        </div>
        <div className="booking-grid">
          {steps.map(([number, title, text, Icon]) => (
            <article className="booking-card" key={number}>
              <div className="booking-top"><span>{number}</span><Icon /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceOptions() {
  return (
    <section className="place-options" id="yesroom">
      <div className="container">
        <div className="option-grid">
          <article className="option-card">
            <img src="/assets/massage/massage-07.png" alt="Professional massage session delivered at a private location" loading="lazy" />
            <div className="option-copy"><House /><p>At your place</p><h3>Home or hotel,<br />without compromise.</h3><a href={APP_LINK} target="_blank" rel="noreferrer">Check your address <ArrowRight size={15} /></a></div>
          </article>
          <article className="option-card">
            <img src="/assets/massage/massage-10.png" alt="Private premium wellness space" loading="lazy" />
            <div className="option-copy"><Building2 /><p>YesRoom</p><h3>A private suite<br />in selected cities.</h3><a href="https://yes-sir.in/" target="_blank" rel="noreferrer">Explore availability <ArrowRight size={15} /></a></div>
          </article>
        </div>
      </div>
    </section>
  )
}

function TherapistShowcase() {
  return (
    <section className="therapists">
      <div className="container therapist-grid">
        <div className="therapist-image">
          <img src="/assets/massage/massage-02.png" alt="Male therapist preparing for a professional massage session" loading="lazy" />
          <div className="profile-note"><UserRoundCheck /><span><strong>300+</strong> verified profiles</span></div>
        </div>
        <div className="therapist-copy">
          <p className="eyebrow">Therapist experience</p>
          <h2>Choose with confidence.</h2>
          <p>Compare available male therapists by profile experience and preferences before confirming a private session.</p>
          <ul>
            <li><UserRoundCheck />Identity and training review</li>
            <li><HeartHandshake />Clear service boundaries</li>
            <li><LockKeyhole />Discreet booking details</li>
          </ul>
          <a className="secondary-button" href={APP_LINK} target="_blank" rel="noreferrer">Browse therapists <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}

function CityAvailability() {
  const [city, setCity] = useState('Kolkata')
  const selected = cities.find(([name]) => name === city) || cities[0]
  return (
    <section className="locations" id="locations">
      <div className="container">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">Cities & pricing</p><h2>Find your city.</h2></div>
          <p>Starting rates help you plan. Confirm the final price in the app for your exact location, therapist and slot.</p>
        </div>
        <div className="city-layout">
          <div className="city-selector" aria-label="Choose a city">
            {cities.map(([name]) => (
              <button type="button" key={name} className={city === name ? 'active' : ''} onClick={() => setCity(name)} aria-pressed={city === name}>{name}</button>
            ))}
          </div>
          <article className="price-card">
            <MapPin />
            <p>{selected[0]}</p>
            <span>Starting from</span>
            <strong>{selected[1]}<small>/hr</small></strong>
            <small>+ GST · doorstep male massage</small>
            <a href={selected[2]} target="_blank" rel="noreferrer">View city booking <ArrowRight size={15} /></a>
          </article>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">Client reviews</p><h2>Real experiences.<br />Private, professional.</h2></div>
          <p>Verified feedback published from Yes Sir’s official Google and Play Store review presence.</p>
        </div>
        <div className="review-grid">
          {reviews.map(([text, name, source]) => (
            <article className="review-card" key={name}>
              <div className="review-stars">★★★★★</div>
              <p>{text}</p>
              <div className="reviewer"><span>{name[0]}</span><div><strong>{name}</strong><small>{source}</small></div></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function TrustStandards() {
  return (
    <section className="standards">
      <div className="container standards-grid">
        <div>
          <p className="eyebrow">Your privacy matters</p>
          <h2>Professional care.<br />Clear boundaries.</h2>
        </div>
        <div className="standards-list">
          <article><ShieldCheck /><div><h3>Verified profiles</h3><p>Identity checks and service onboarding before therapists appear in the app.</p></div></article>
          <article><LockKeyhole /><div><h3>Discreet booking</h3><p>Private appointment details and confidential sessions.</p></div></article>
          <article><HeartHandshake /><div><h3>Clear service standards</h3><p>Hygiene and boundary guidelines support a respectful experience.</p></div></article>
          <article><Clock3 /><div><h3>Human support</h3><p>Help is available before or after your session through the official support channels.</p></div></article>
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq" id="faq">
      <div className="container faq-container">
        <div className="section-heading centered"><p className="eyebrow">Questions</p><h2>Before your session</h2></div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <article className={`faq-item ${open === index ? 'open' : ''}`} key={question}>
              <h3><button type="button" aria-expanded={open === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(open === index ? -1 : index)}><span>{question}</span><ChevronDown /></button></h3>
              <div className="faq-answer" id={`faq-answer-${index}`} hidden={open !== index}><p>{answer}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container final-grid">
        <img src="/assets/massage/massage-10.png" alt="Relaxed private professional massage experience" loading="lazy" />
        <div className="final-copy">
          <p className="eyebrow">Your next reset</p>
          <h2>Choose your therapist.<br />Set your time. Relax.</h2>
          <p>Select a location, browse verified male therapists and schedule a private session between 8 AM and 11 PM.</p>
          <div className="final-actions">
            <a className="primary-button" href={APP_LINK} target="_blank" rel="noreferrer">Book a massage <ArrowRight size={16} /></a>
            <a className="whatsapp-button" href={WHATSAPP_LINK} target="_blank" rel="noreferrer"><MessageCircle />Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-column"><a className="footer-brand" href="#"><span className="brand-mark">Y</span><span>YES-SIR</span></a><p>Elite pampering for men, by men.</p><a href="tel:+917603070744">+91 760 307 0744</a><a href="mailto:accounts@yes-sir.in">accounts@yes-sir.in</a></div>
          <div><h3>Experience</h3><a href="#experiences">Massage</a><a href="#yesroom">YesRoom</a><a href="#booking">How it works</a></div>
          <div><h3>Company</h3><a href="https://yes-sir.in/about-us">About us</a><a href="https://yes-sir.in/contact-us">Contact</a><a href="https://yes-sir.in/">Official website</a></div>
          <div><h3>Legal</h3><a href="https://yes-sir.in/privacy-policy">Privacy policy</a><a href="https://yes-sir.in/terms-of-service">Terms of service</a><a href="https://yes-sir.in/cancellation-refund">Cancellation & refund</a></div>
          <div><h3>Download</h3><a href={APP_LINK} target="_blank" rel="noreferrer">Google Play</a><a href={IOS_APP_LINK} target="_blank" rel="noreferrer">App Store</a><a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">WhatsApp support</a></div>
        </div>
        <div className="city-footer"><strong>Available cities</strong><p>{cities.map(([name]) => name).join(' · ')}</p></div>
        <div className="footer-bottom"><span>© 2026 YES-SIR. All rights reserved.</span><span>Male-to-male wellness, exclusively for men.</span></div>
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
        <TrustIndicators />
        <MassageServices />
        <BookingProcess />
        <ExperienceOptions />
        <TherapistShowcase />
        <CityAvailability />
        <Testimonials />
        <TrustStandards />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

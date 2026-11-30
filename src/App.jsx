import { useRef, useState } from 'react'
import {
  ArrowRight, ShieldCheck, LockKeyhole, Clock3,
  UserRoundCheck, MapPin, MessageCircle, CalendarCheck, Smartphone,
  BadgeCheck, HeartHandshake, Building2, House, ChevronDown,
} from 'lucide-react'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import Preloader from './components/layout/Preloader.jsx'
import Picture from './components/ui/Picture.jsx'
import CountUp from './components/ui/CountUp.jsx'
import { APP_LINK, WHATSAPP_LINK, cities, reviews, faqs } from './content/data.js'
import { gsap, SplitText, Flip, ScrollTrigger, useGSAP } from './motion/gsap.js'
import { DUR, DIST, STAGGER, TRIGGER } from './motion/tokens.js'
import useReducedMotion from './hooks/useReducedMotion.js'
import useFinePointer from './hooks/useFinePointer.js'
import useFontsReady from './hooks/useFontsReady.js'
import { useMotionStore } from './store/useMotionStore.js'
import { useBookingStore } from './store/useBookingStore.js'
import Magnetic from './components/ui/Magnetic.jsx'
import './App.css'

function Hero() {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const finePointer = useFinePointer()
  const fontsReady = useFontsReady()
  const preloaderDone = useMotionStore((state) => state.preloaderDone)

  useGSAP(() => {
    if (reducedMotion) return
    if (!preloaderDone) return
    if (!ref.current) return

    let split
    try {
      split = new SplitText(ref.current.querySelector('h1'), {
        type: 'lines',
        mask: 'lines',
        aria: 'hidden',
        autoSplit: true,
      })
    } catch {
      split = null
    }

    const timeline = gsap.timeline({ defaults: { ease: 'expo.out' } })
    timeline
      .from(ref.current.querySelector('.availability'), { opacity: 0, y: DIST.sm, duration: DUR.base })
      .from(split?.lines || ref.current.querySelector('h1'), { yPercent: 110, duration: 1.1, stagger: STAGGER.base }, 0.12)
      .from(ref.current.querySelector('.hero-description'), { opacity: 0, y: DIST.sm, duration: DUR.base }, 0.58)
      .from(ref.current.querySelectorAll('.hero-actions > *'), { opacity: 0, y: DIST.sm, duration: DUR.base, stagger: 0.08 }, 0.72)
      .from(ref.current.querySelectorAll('.hero-trust > span'), { opacity: 0, y: DIST.sm, duration: DUR.base, stagger: STAGGER.tight }, 0.88)
      .from(ref.current.querySelector('.hero-media'), { clipPath: 'inset(100% 0 0 0 round 18px 18px 0 0)', duration: DUR.hero, ease: 'power4.inOut' }, 0.2)
      .from(ref.current.querySelector('.hero-media img'), { scale: 1.15, duration: DUR.hero, ease: 'power3.out' }, 0.2)
      .from(ref.current.querySelector('.hero-badge'), { scale: 0.6, duration: DUR.base, ease: 'back.out(1.4)' }, 0.95)

    const media = ref.current.querySelector('.hero-media')
    const copy = ref.current.querySelector('.hero-copy')
    const scrub = gsap.timeline({
      scrollTrigger: {
        trigger: ref.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      },
    })
    scrub
      .to(media, { yPercent: 8, scale: 1.06, ease: 'none' }, 0)
      .to(copy, { y: -32, ease: 'none' }, 0)

    if (finePointer && media) {
      const moveX = gsap.quickTo(media, 'x', { duration: 0.8, ease: 'power3.out' })
      const moveY = gsap.quickTo(media, 'y', { duration: 0.8, ease: 'power3.out' })
      const handleMove = (event) => {
        const bounds = media.getBoundingClientRect()
        const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 20
        const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 20
        moveX(x)
        moveY(y)
      }
      const handleLeave = () => {
        moveX(0)
        moveY(0)
      }
      media.addEventListener('pointermove', handleMove)
      media.addEventListener('pointerleave', handleLeave)
      return () => {
        media.removeEventListener('pointermove', handleMove)
        media.removeEventListener('pointerleave', handleLeave)
        split?.revert()
      }
    }

    return () => split?.revert()
  }, { scope: ref, dependencies: [reducedMotion, finePointer, fontsReady, preloaderDone] })

  return (
    <section className="hero" ref={ref}>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="availability"><span />Exclusively for men · Male therapists</p>
          <h1 aria-label="Elite Pampering for Men, by Men.">Elite Pampering<br />for Men, by Men.</h1>
          <p className="hero-description">Book verified male therapists for a private massage experience, right at your doorstep.</p>
          <div className="hero-actions">
            <Magnetic><a className="primary-button" href={APP_LINK} target="_blank" rel="noreferrer">Book a massage <ArrowRight size={16} /></a></Magnetic>
            <a className="text-button" href="#experiences">Explore experiences <ArrowRight size={16} /></a>
          </div>
          <div className="hero-trust">
            <span><ShieldCheck />Verified male therapists</span>
            <span><LockKeyhole />Private booking</span>
            <span><MessageCircle />Human support</span>
          </div>
        </div>
        <div className="hero-media">
          <Picture src="/assets/massage/massage-06.png" alt="Male therapist providing a professional massage session in a private setting" width={1152} height={768} priority sizes="(max-width: 600px) 100vw, 48vw" />
          <div className="hero-badge"><span>300+</span><small>Verified profiles</small></div>
        </div>
      </div>
    </section>
  )
}

function TrustIndicators() {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()

  useGSAP(() => {
    if (reducedMotion || !ref.current) return
    gsap.from(ref.current.querySelectorAll('.trust-grid article'), {
      opacity: 0,
      y: DIST.sm,
      duration: DUR.base,
      stagger: STAGGER.base,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start: TRIGGER.start,
        once: TRIGGER.once,
      },
    })
  }, { scope: ref, dependencies: [reducedMotion] })

  return (
    <section className="trust-strip" ref={ref} aria-label="Yes Sir trust indicators">
      <div className="container trust-grid">
        <article><strong><CountUp to={150000} format="indian" suffix="+" /></strong><span>men have trusted Yes Sir</span></article>
        <article><strong><CountUp to={300} suffix="+" /></strong><span>verified therapist profiles</span></article>
        <article><strong><CountUp to={10} /></strong><span>cities currently served</span></article>
        <article><strong>8 AM–11 PM</strong><span>booking window</span></article>
      </div>
    </section>
  )
}

function MassageServices() {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const finePointer = useFinePointer()
  useGSAP(() => {
    if (reducedMotion || !ref.current) return
    gsap.fromTo(ref.current.querySelectorAll('.experience-card'), {
      opacity: 0,
      y: DIST.lg,
    }, {
      opacity: 1,
      y: 0,
      duration: DUR.base,
      stagger: STAGGER.tight,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current.querySelector('.experience-grid'),
        start: TRIGGER.start,
        once: TRIGGER.once,
      },
    })
  }, { scope: ref, dependencies: [reducedMotion] })

  useGSAP(() => {
    if (reducedMotion || !finePointer || !ref.current) return
    const cards = [...ref.current.querySelectorAll('.experience-card')]
    const cleanups = cards.map((card) => {
      const handleMove = (event) => {
      const bounds = card.getBoundingClientRect()
        const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 7
        const rotateX = -((event.clientY - bounds.top) / bounds.height - 0.5) * 7
        gsap.to(card, { rotateX, rotateY, transformPerspective: 900, duration: 0.35, ease: 'power3.out' })
      }
      const handleLeave = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.35, ease: 'power3.out' })
      card.addEventListener('pointermove', handleMove)
      card.addEventListener('pointerleave', handleLeave)
      return () => {
        card.removeEventListener('pointermove', handleMove)
        card.removeEventListener('pointerleave', handleLeave)
      }
    })
    return () => cleanups.forEach((cleanup) => cleanup())
  }, { scope: ref, dependencies: [reducedMotion, finePointer] })

  const experiences = [
    { title: 'Massage at home', text: 'Professional wellness brought to your private space, with availability confirmed for your address.', image: 'massage-03.png', width: 1152, height: 768 },
    { title: 'Hotel session', text: 'A discreet option for supported hotel locations, with the same profile and booking experience.', image: 'massage-05.png', width: 1152, height: 768 },
    { title: 'YesRoom', text: 'A private-suite alternative in select cities, available when you prefer not to host the session.', image: 'massage-09.png', width: 1152, height: 768 },
  ]
  return (
    <section className="experiences" id="experiences" ref={ref}>
      <div className="container">
        <div className="section-heading"><p className="eyebrow">Massage experiences</p><h2>Professional care,<br />where you feel comfortable.</h2></div>
        <div className="experience-grid">
          {experiences.map((item) => (
            <article className="experience-card" key={item.title}>
              <Picture src={`/assets/massage/${item.image}`} alt={`${item.title} with a professional male therapist`} width={item.width} height={item.height} sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 820px) 50vw, 33vw" />
              <div className="experience-copy"><h3>{item.title}</h3><p>{item.text}</p><a href={APP_LINK} target="_blank" rel="noreferrer">Check availability <ArrowRight size={15} /></a></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function BookingProcess() {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  useGSAP(() => {
    if (reducedMotion || !ref.current) return
    gsap.fromTo(ref.current.querySelectorAll('.booking-card'), {
      opacity: 0,
      y: DIST.md,
    }, {
      opacity: 1,
      y: 0,
      duration: DUR.base,
      stagger: STAGGER.tight,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current.querySelector('.booking-grid'),
        start: TRIGGER.start,
        once: TRIGGER.once,
      },
    })
  }, { scope: ref, dependencies: [reducedMotion] })

  const steps = [
    ['01', 'Select therapist', 'Browse 300+ verified male profiles and choose by experience, preferences and availability.', Smartphone],
    ['02', 'Schedule timeslot', 'Choose an available date and time between 8 AM and 11 PM.', CalendarCheck],
    ['03', 'Confirm booking', 'Review your details, confirm the final price and relax while your therapist arrives.', BadgeCheck],
  ]
  return (
    <section className="booking" id="booking" ref={ref}>
      <div className="container">
        <div className="section-heading split-heading"><div><p className="eyebrow">Simple booking</p><h2>Book a massage<br />in three steps.</h2></div><p>Choose a professional, find a convenient time and confirm the details in a few clear steps.</p></div>
        <div className="booking-grid">
          {steps.map(([number, title, text, Icon]) => (
            <article className="booking-card" key={number}><div className="booking-top"><span>{number}</span><Icon /></div><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceOptions() {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  useGSAP(() => {
    if (reducedMotion || !ref.current) return
    const cards = ref.current.querySelectorAll('.option-card')
    gsap.fromTo(cards[0], {
      clipPath: 'inset(0 100% 0 0)',
    }, {
      clipPath: 'inset(0)',
      duration: 1.1,
      ease: 'power4.inOut',
      scrollTrigger: { trigger: ref.current, start: TRIGGER.start, once: TRIGGER.once },
    })
    gsap.fromTo(cards[1], {
      clipPath: 'inset(0 0 0 100%)',
    }, {
      clipPath: 'inset(0)',
      duration: 1.1,
      ease: 'power4.inOut',
      scrollTrigger: { trigger: ref.current, start: TRIGGER.start, once: TRIGGER.once },
    })
  }, { scope: ref, dependencies: [reducedMotion] })

  return (
    <section className="place-options" id="yesroom" ref={ref}>
      <div className="container">
        <div className="option-grid">
          <article className="option-card">
            <Picture src="/assets/massage/massage-07.png" alt="Professional massage session in a private indoor setting" width={1152} height={768} sizes="(max-width: 600px) calc(100vw - 40px), 50vw" />
            <div className="option-copy"><House /><p>At your place</p><h3>Home or hotel,<br />without compromise.</h3><a href={APP_LINK} target="_blank" rel="noreferrer">Check your address <ArrowRight size={15} /></a></div>
          </article>
          <article className="option-card">
            <Picture src="/assets/massage/massage-10.png" alt="Private wellness setting prepared for a massage session" width={1152} height={768} sizes="(max-width: 600px) calc(100vw - 40px), 50vw" />
            <div className="option-copy"><Building2 /><p>YesRoom</p><h3>A private suite<br />in selected cities.</h3><a href="https://yes-sir.in/" target="_blank" rel="noreferrer">Explore availability <ArrowRight size={15} /></a></div>
          </article>
        </div>
      </div>
    </section>
  )
}

function TherapistShowcase() {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  useGSAP(() => {
    if (reducedMotion || !ref.current) return
    gsap.fromTo(ref.current.querySelector('.therapist-image'), {
      clipPath: 'inset(0 100% 0 0)',
    }, {
      clipPath: 'inset(0)',
      duration: 1.1,
      ease: 'power4.inOut',
      scrollTrigger: { trigger: ref.current, start: TRIGGER.start, once: TRIGGER.once },
    })
    gsap.fromTo(ref.current.querySelector('.profile-note'), {
      opacity: 0,
      x: DIST.md,
    }, {
      opacity: 1,
      x: 0,
      duration: DUR.base,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: TRIGGER.start, once: TRIGGER.once },
    })
  }, { scope: ref, dependencies: [reducedMotion] })

  return (
    <section className="therapists" ref={ref}>
      <div className="container therapist-grid">
        <div className="therapist-image">
          <Picture src="/assets/massage/massage-02.png" alt="Hands providing a professional back massage" width={687} height={1031} sizes="(max-width: 600px) calc(100vw - 40px), 52vw" />
          <div className="profile-note"><UserRoundCheck /><span><strong>300+</strong> verified profiles</span></div>
        </div>
        <div className="therapist-copy">
          <p className="eyebrow">Therapist experience</p><h2>Choose with confidence.</h2>
          <p>Compare available male therapists by profile experience and preferences before confirming a private session.</p>
          <ul><li><UserRoundCheck />Identity and training review</li><li><HeartHandshake />Clear service boundaries</li><li><LockKeyhole />Discreet booking details</li></ul>
          <a className="secondary-button" href={APP_LINK} target="_blank" rel="noreferrer">Browse therapists <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}

function CityAvailability() {
  const city = useBookingStore((state) => state.selectedCity)
  const setCity = useBookingStore((state) => state.setCity)
  const reducedMotion = useReducedMotion()
  const selectorRef = useRef(null)
  const priceRef = useRef(null)
  const cityNameRef = useRef(null)
  const priceValueRef = useRef(null)
  const selected = cities.find(([name]) => name === city) || cities[0]

  useGSAP(() => {
    if (!priceRef.current || reducedMotion) return
    gsap.killTweensOf([cityNameRef.current, priceValueRef.current])
    gsap.fromTo(
      cityNameRef.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' },
    )
    gsap.fromTo(
      priceValueRef.current,
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.45, ease: 'expo.out' },
    )
  }, { scope: priceRef, dependencies: [city, reducedMotion] })

  const selectCity = (name) => {
    if (name === city) return
    const selector = selectorRef.current
    const next = [...(selector?.querySelectorAll('button') || [])].find((button) => button.textContent.trim() === name)
    const indicator = selector?.querySelector('.city-selector-indicator')
    if (next && indicator && !reducedMotion) {
      const state = Flip.getState(indicator)
      setCity(name)
      requestAnimationFrame(() => {
        const selectorBounds = selector.getBoundingClientRect()
        const nextBounds = next.getBoundingClientRect()
        gsap.set(indicator, {
          left: nextBounds.left - selectorBounds.left,
          top: nextBounds.top - selectorBounds.top,
          width: nextBounds.width,
          height: nextBounds.height,
        })
        Flip.from(state, { duration: 0.5, ease: 'expo.out', scale: true })
      })
    } else {
      setCity(name)
    }
  }

  useGSAP(() => {
    const selector = selectorRef.current
    const indicator = selector?.querySelector('.city-selector-indicator')
    const active = selector?.querySelector('.active')
    if (!selector || !indicator || !active) return
    const selectorBounds = selector.getBoundingClientRect()
    const activeBounds = active.getBoundingClientRect()
    gsap.set(indicator, {
      left: activeBounds.left - selectorBounds.left,
      top: activeBounds.top - selectorBounds.top,
      width: activeBounds.width,
      height: activeBounds.height,
    })
  }, { scope: selectorRef, dependencies: [city] })

  return (
    <section className="locations" id="locations">
      <div className="container">
        <div className="section-heading split-heading"><div><p className="eyebrow">Cities & pricing</p><h2>Find your city.</h2></div><p>Starting rates help you plan. Confirm the final price in the app for your exact location, therapist and slot.</p></div>
        <div className="city-layout">
          <div className="city-selector" ref={selectorRef} aria-label="Choose a city">
            {cities.map(([name]) => (
              <button type="button" key={name} className={city === name ? 'active' : ''} onClick={() => selectCity(name)} aria-pressed={city === name}>{name}</button>
            ))}
            <span className="city-selector-indicator" aria-hidden="true" />
          </div>
          <article className="price-card" ref={priceRef} aria-live="polite"><MapPin /><p ref={cityNameRef}>{selected[0]}</p><span>Starting from</span><strong ref={priceValueRef}>{selected[1]}<small>/hr</small></strong><small>+ GST · doorstep male massage</small><a href={selected[2]} target="_blank" rel="noreferrer">View city booking <ArrowRight size={15} /></a></article>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  useGSAP(() => {
    if (reducedMotion || !ref.current) return
    gsap.fromTo(ref.current.querySelectorAll('.review-card'), {
      opacity: 0,
      y: DIST.lg,
    }, {
      opacity: 1,
      y: 0,
      duration: DUR.base,
      stagger: STAGGER.tight,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current.querySelector('.review-grid'),
        start: TRIGGER.start,
        once: TRIGGER.once,
      },
    })
  }, { scope: ref, dependencies: [reducedMotion] })

  return (
    <section className="testimonials" ref={ref}>
      <div className="container">
        <div className="section-heading split-heading"><div><p className="eyebrow">Client reviews</p><h2>Real experiences.<br />Private, professional.</h2></div><p>Verified feedback published from Yes Sir’s official Google and Play Store review presence.</p></div>
        <div className="review-grid">
          {reviews.map(([text, name, source]) => (
            <article className="review-card" key={name}><div className="review-stars" role="img" aria-label="Rated 5 out of 5"><span aria-hidden="true">★★★★★</span></div><p>{text}</p><div className="reviewer"><span>{name[0]}</span><div><strong>{name}</strong><small>{source}</small></div></div></article>
          ))}
        </div>
      </div>
    </section>
  )
}

function TrustStandards() {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  useGSAP(() => {
    if (reducedMotion || !ref.current) return
    gsap.fromTo(ref.current.querySelectorAll('.standards-list article'), {
      opacity: 0,
      y: DIST.md,
    }, {
      opacity: 1,
      y: 0,
      duration: DUR.base,
      stagger: STAGGER.tight,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current.querySelector('.standards-list'),
        start: TRIGGER.start,
        once: TRIGGER.once,
      },
    })
  }, { scope: ref, dependencies: [reducedMotion] })

  return (
    <section className="standards" ref={ref}>
      <div className="container standards-grid">
        <div><p className="eyebrow">Your privacy matters</p><h2>Professional care.<br />Clear boundaries.</h2></div>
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
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()

  const toggleFaq = (index) => {
    if (index === open) {
      const answer = ref.current?.querySelector(`#faq-answer-${index}`)
      if (!answer) return
      if (reducedMotion) {
        answer.hidden = true
        setOpen(-1)
        return
      }
      gsap.killTweensOf(answer)
      gsap.to(answer, {
        height: 0,
        opacity: 0,
        duration: 0.35,
        ease: 'power3.out',
        onComplete: () => {
          answer.hidden = true
          setOpen(-1)
          requestAnimationFrame(() => ScrollTrigger.refresh())
        },
      })
      return
    }

    if (open >= 0) {
      const oldAnswer = ref.current?.querySelector(`#faq-answer-${open}`)
      if (oldAnswer) {
        gsap.killTweensOf(oldAnswer)
        gsap.to(oldAnswer, {
          height: 0,
          opacity: 0,
          duration: 0.25,
          ease: 'power3.out',
          onComplete: () => {
            oldAnswer.hidden = true
          },
        })
      }
    }

    const answer = ref.current?.querySelector(`#faq-answer-${index}`)
    if (!answer) {
      setOpen(index)
      return
    }
    if (reducedMotion) {
      answer.hidden = false
      setOpen(index)
      return
    }
    gsap.killTweensOf(answer)
    answer.hidden = false
    gsap.set(answer, { height: 0, opacity: 0 })
    gsap.to(answer, {
      height: 'auto',
      opacity: 1,
      duration: 0.45,
      ease: 'power3.out',
      onComplete: () => requestAnimationFrame(() => ScrollTrigger.refresh()),
    })
    setOpen(index)
  }

  return (
    <section className="faq" id="faq" ref={ref}>
      <div className="container faq-container">
        <div className="section-heading centered"><p className="eyebrow">Questions</p><h2>Before your session</h2></div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <article className={`faq-item ${open === index ? 'open' : ''}`} key={question}>
              <h3><button type="button" aria-expanded={open === index} aria-controls={`faq-answer-${index}`} onClick={() => toggleFaq(index)}><span>{question}</span><ChevronDown /></button></h3>
              <div className="faq-answer" id={`faq-answer-${index}`} hidden={open !== index}><p>{answer}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCTA() {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  useGSAP(() => {
    if (reducedMotion || !ref.current) return
    gsap.fromTo(ref.current.querySelector('.final-grid'), {
      opacity: 0,
      y: DIST.md,
    }, {
      opacity: 1,
      y: 0,
      duration: DUR.slow,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start: TRIGGER.start,
        once: TRIGGER.once,
      },
    })
    gsap.fromTo(ref.current.querySelector('.final-grid > picture'), {
      clipPath: 'inset(100% 0 0 0)',
    }, {
      clipPath: 'inset(0)',
      duration: DUR.hero,
      ease: 'power4.inOut',
      scrollTrigger: {
        trigger: ref.current,
        start: TRIGGER.start,
        once: TRIGGER.once,
      },
    })
  }, { scope: ref, dependencies: [reducedMotion] })

  return (
    <section className="final-cta" ref={ref}>
      <div className="container final-grid">
        <Picture src="/assets/massage/massage-08.png" alt="A smiling client relaxing during a professional massage session" width={644} height={408} sizes="(max-width: 600px) calc(100vw - 40px), 48vw" />
        <div className="final-copy"><p className="eyebrow">Your next reset</p><h2>Choose your therapist.<br />Set your time. Relax.</h2><p>Select a location, browse verified male therapists and schedule a private session between 8 AM and 11 PM.</p><div className="final-actions"><Magnetic><a className="primary-button" href={APP_LINK} target="_blank" rel="noreferrer">Book a massage <ArrowRight size={16} /></a></Magnetic><a className="whatsapp-button" href={WHATSAPP_LINK} target="_blank" rel="noreferrer"><MessageCircle />Chat on WhatsApp</a></div></div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <Hero /><TrustIndicators /><MassageServices /><BookingProcess /><ExperienceOptions />
        <TherapistShowcase /><CityAvailability /><Testimonials /><TrustStandards /><FAQ /><FinalCTA />
      </main>
      <Footer />
    </>
  )
}

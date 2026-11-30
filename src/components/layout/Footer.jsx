import { APP_LINK, IOS_APP_LINK, WHATSAPP_LINK, cities } from '../../content/data.js'
import { scrollToTarget } from '../../motion/scrollTo.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-column">
            <a className="footer-brand" href="#" aria-label="YES-SIR" onClick={(event) => { event.preventDefault(); scrollToTarget('#') }}><span className="brand-mark" aria-hidden="true">Y</span><span>YES-SIR</span></a>
            <p>Elite pampering for men, by men.</p>
            <a href="tel:+917603070744">+91 760 307 0744</a>
            <a href="mailto:accounts@yes-sir.in">accounts@yes-sir.in</a>
          </div>
          <div><h2>Experience</h2><a href="#experiences">Massage</a><a href="#yesroom">YesRoom</a><a href="#booking">How it works</a></div>
          <div><h2>Company</h2><a href="https://yes-sir.in/about-us">About us</a><a href="https://yes-sir.in/contact-us">Contact</a><a href="https://yes-sir.in/">Official website</a></div>
          <div><h2>Legal</h2><a href="https://yes-sir.in/privacy-policy">Privacy policy</a><a href="https://yes-sir.in/terms-of-service">Terms of service</a><a href="https://yes-sir.in/cancellation-refund">Cancellation & refund</a></div>
          <div><h2>Download</h2><a href={APP_LINK} target="_blank" rel="noreferrer">Google Play</a><a href={IOS_APP_LINK} target="_blank" rel="noreferrer">App Store</a><a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">WhatsApp support</a></div>
        </div>
        <div className="city-footer"><strong>Available cities</strong><p>{cities.map(([name]) => name).join(' · ')}</p></div>
        <div className="footer-bottom"><span>© 2026 YES-SIR. All rights reserved.</span><span>Male-to-male wellness, exclusively for men.</span></div>
      </div>
    </footer>
  )
}

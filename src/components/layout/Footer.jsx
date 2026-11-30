import { APP_LINK, IOS_APP_LINK, WHATSAPP_LINK, cities } from '../../content/data.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-column">
            <a className="footer-brand" href="#"><span className="brand-mark">Y</span><span>YES-SIR</span></a>
            <p>Elite pampering for men, by men.</p>
            <a href="tel:+917603070744">+91 760 307 0744</a>
            <a href="mailto:accounts@yes-sir.in">accounts@yes-sir.in</a>
          </div>
        </div>
        <div className="city-footer"><strong>Available cities</strong><p>{cities.map(([name]) => name).join(' · ')}</p></div>
        <div className="footer-bottom"><span>© 2026 YES-SIR. All rights reserved.</span><span>Male-to-male wellness, exclusively for men.</span></div>
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'
import { Activity, ArrowUpRight } from 'lucide-react'

const whatsappUrl = 'https://wa.me/254707235863?text=Hello%20TECH%20INSTRUMENTS%20SOLUTIONS%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20your%20services.'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-main">

        <div className="footer-brand-column">
          <Link to="/" className="brand footer-brand">
            <span className="brand-symbol">
              <Activity size={25} strokeWidth={1.7} />
            </span>
            <span className="brand-copy">
              <strong>TECH INSTRUMENTS</strong>
              <small>SOLUTIONS</small>
            </span>
          </Link>

          <p>Precision engineering.<br />Reliable solutions.</p>
        </div>

        <div className="footer-column">
          <h4>EXPLORE</h4>
          <Link to="/about">About us</Link>
          <Link to="/services">Our expertise</Link>
          <Link to="/industries">Industries</Link>
          <Link to="/capabilities">Capabilities</Link>
          <Link to="/approach">Our approach</Link>
        </div>

        <div className="footer-column">
          <h4>SERVICES</h4>
          <Link to="/services">Instrumentation</Link>
          <Link to="/services">Automation</Link>
          <Link to="/services">Safety systems</Link>
          <Link to="/services">Engineering & connectivity</Link>
        </div>

        <div className="footer-column footer-contact">
          <h4>GET IN TOUCH</h4>
          <p>
            For project enquiries and service information,
            reach our team directly on WhatsApp.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-enquiry"
          >
            Chat on WhatsApp <ArrowUpRight size={15} />
          </a>
        </div>

      </div>

      <div className="site-container footer-bottom">
        <span>© {new Date().getFullYear()} TECH INSTRUMENTS SOLUTIONS</span>
        <span>PRECISION · INTEGRITY · RELIABILITY</span>
      </div>
    </footer>
  )
}

export default Footer

import { ArrowUpRight, MessageCircle, Mail } from 'lucide-react'

const whatsappUrl = 'https://wa.me/254707235863?text=Hello%20TECH%20INSTRUMENTS%20SOLUTIONS%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20your%20services.'

const emailAddress = 'ronaldronnie186@gmail.com'
const emailUrl = 'https://mail.google.com/mail/u/0/?view=cm&fs=1&to=ronaldronnie186@gmail.com&su=Service%20Enquiry%20-%20TECH%20INSTRUMENTS%20SOLUTIONS'

function Contact() {
  return (
    <main>
      <section className="page-hero section-space">
        <div className="site-container">
          <div className="eyebrow"><span className="eyebrow-line" /> GET IN TOUCH</div>
          <h1 className="section-title">
            Let's understand your <em>requirement.</em>
          </h1>
          <p className="section-intro">
            Have a technical requirement, project or service enquiry?
            We welcome the opportunity to understand your needs.
          </p>
        </div>
      </section>

      <section className="section-space contact-page">
        <div className="site-container">
          <div className="contact-panel">
            <div className="eyebrow">
              <span className="eyebrow-line" /> START A CONVERSATION
            </div>

            <div className="contact-icon">
              <MessageCircle size={30} strokeWidth={1.5} />
            </div>

            <h2>Talk to our team.</h2>
            <p>
              For project enquiries and service information,
              reach TECH INSTRUMENTS SOLUTIONS directly.
            </p>

            <a
              href={whatsappUrl}
              className="button button-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp <ArrowUpRight size={17} />
            </a>

            <div className="contact-email">
              <span>OR EMAIL US</span>
              <a
                href={emailUrl}
                aria-label={`Send an email to ${emailAddress}`}
                title="Compose an email in Gmail" className="contact-email-link" target="_blank" rel="noopener noreferrer"
              >
                <Mail size={17} strokeWidth={1.8} />
                {emailAddress}
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contact





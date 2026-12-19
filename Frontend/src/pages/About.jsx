import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { principles } from '../data'

function About() {
  return (
    <main>
      <section className="page-hero section-space">
        <div className="site-container">
          <div className="eyebrow"><span className="eyebrow-line" /> WHO WE ARE</div>
          <h1 className="section-title">
            Engineering a more <em>reliable</em> tomorrow.
          </h1>
          <p className="section-intro">
            Where technical understanding meets practical solutions.
          </p>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container intro-grid">
          <div className="intro-heading">
            <div className="eyebrow"><span className="eyebrow-line" /> ABOUT TIS</div>
            <h2>Technical understanding. <em>Practical solutions.</em></h2>
            <div className="intro-index">TIS <span>—</span> 001</div>
          </div>

          <div className="intro-copy">
            <p className="intro-lead">
              A considered approach to engineering and technology services.
            </p>
            <p>
              TECH INSTRUMENTS SOLUTIONS provides services across instrumentation,
              control systems, safety and protection, maintenance, engineering and
              internet connectivity.
            </p>
            <p>
              We believe good technical solutions begin with understanding the
              requirement. Our approach places emphasis on precision, reliability
              and professional service.
            </p>
            <Link to="/services" className="underlined-link">
              Explore our services <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="about-image-section section-space">
        <div className="site-container">
          <div className="about-image-frame">
            <img
              src="/images/industrial-about.webp"
              alt="Industrial environment representing technical operations"
              loading="lazy"
            />
            <span className="about-image-caption">
              TECHNICAL OPERATIONS <span>—</span> ENGINEERING & TECHNOLOGY
            </span>
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="site-container">
          <div className="eyebrow"><span className="eyebrow-line" /> OUR PRINCIPLES</div>
          <h2 className="section-title">The principles behind <em>our work.</em></h2>

          <div className="principles-grid">
            {principles.map((principle) => (
              <article className="principle-card" key={principle.no}>
                <span>{principle.no}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default About



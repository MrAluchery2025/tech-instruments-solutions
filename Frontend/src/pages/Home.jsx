import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { services, industries, capabilities, principles } from '../data'

function Home() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      'main > section:not(.hero), .service-card, .principle-card'
    )

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) return

    elements.forEach((element) => {
      element.classList.add('reveal-item')
    })

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -45px 0px',
      }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (<main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="site-container hero-content">
            <div className="eyebrow eyebrow-light">
              <span className="eyebrow-line" />
              ENGINEERING & TECHNOLOGY SOLUTIONS
            </div>
            <h1>
              Precision is not<br />
              an option. It is our<br />
              <em>standard.</em>
            </h1>
            <p className="hero-description">
              Technical expertise and dependable solutions across instrumentation,
              automation, engineering, safety systems and connectivity.
            </p>
            <div className="hero-actions">
              <Link to="/services" className="button button-gold">
                Explore our expertise <ArrowUpRight size={17} />
              </Link>
              <Link to="/about" className="text-link-light">
                Discover TIS <ArrowDownRight size={17} />
              </Link>
            </div>
            <div className="hero-bottom">
              <span>01 / TECHNICAL EXCELLENCE</span>
              <span className="hero-bottom-line" />
              <span>ENGINEERED FOR CONFIDENCE</span>
            </div>
          </div>
          <div className="hero-side-label">TECH INSTRUMENTS SOLUTIONS · ESTABLISHED FOR PERFORMANCE</div>
        </section>

        <section className="intro-section section-space" id="about">
          <div className="site-container intro-grid">
            <div className="intro-heading">
              <div className="eyebrow"><span className="eyebrow-line" /> WHO WE ARE</div>
              <h2>Engineering a more <em>reliable</em> tomorrow.</h2>
              <div className="intro-index">TIS <span>—</span> 001</div>
            </div>
            <div className="intro-copy">
              <p className="intro-lead">
                Where technical understanding meets practical solutions.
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
              <Link to="/approach" className="underlined-link">
                The principles behind our work <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section className="services-section section-space" id="services">
          <div className="site-container">
            <div className="section-topline">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> OUR EXPERTISE</div>
                <h2 className="section-title">A considered approach<br />to <em>technical solutions.</em></h2>
              </div>
              <p className="section-intro">
                Integrated technical services designed around performance,
                operational requirements and dependable delivery.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <article className="service-card" key={service.no}>
                    <div className="service-card-top">
                      <span className="service-number">{service.no}</span>
                      <span className="service-icon"><Icon size={23} strokeWidth={1.5} /></span>
                    </div>
                    <span className="service-tag">{service.tag}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <Link to="/contact" className="service-link" aria-label={`Enquire about ${service.title}`}>
                      <span>DISCUSS THIS SERVICE</span><ArrowUpRight size={16} />
                    </Link>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="industries-section section-space" id="industries">
          <div className="site-container industries-grid">
            <div className="industries-visual">
              <img
                src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=85"
                alt="Modern industrial facility with technical infrastructure"
                loading="lazy"
              />
              <div className="image-caption">
                <span>ENGINEERING IN CONTEXT</span>
                <span>02 — 06</span>
              </div>
            </div>
            <div className="industries-content">
              <div className="eyebrow"><span className="eyebrow-line" /> WHERE WE WORK</div>
              <h2 className="section-title">Solutions across<br />different <em>environments.</em></h2>
              <p className="section-intro">
                Our areas of expertise serve a range of technical and
                operational environments where performance and reliability matter.
              </p>
              <div className="industry-list">
                {industries.map((industry, index) => (
                  <div className="industry-item" key={industry}>
                    <span>0{index + 1}</span>
                    <strong>{industry}</strong>
                    <ArrowUpRight size={16} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="capabilities-section section-space" id="capabilities">
          <div className="site-container">
            <div className="section-topline capabilities-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  TECHNICAL CAPABILITIES
                </div>
                <h2 className="section-title">
                  Technical knowledge.<br />
                  <em>Practical application.</em>
                </h2>
              </div>
              <p className="section-intro">
                Explore the technical disciplines that shape our services
                across instrumentation, automation and connectivity.
              </p>
            </div>

            <div className="capabilities-grid">
              {capabilities.map((item) => (
                <article className="capability-card" key={item.no}>
                  <div className="capability-image">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                    />
                    <span className="capability-number">{item.no}</span>
                    <span className="capability-image-arrow">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>

                  <div className="capability-content">
                    <span className="capability-category">
                      {item.category}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <Link to="/contact" className="capability-link">
                      DISCUSS YOUR REQUIREMENT
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="approach-section section-space" id="approach">
          <div className="site-container">
            <div className="approach-heading">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> THE TIS APPROACH</div>
              <h2>Good engineering begins<br />with <em>good principles.</em></h2>
              <p>
                The way we approach technical work matters as much as the solutions
                themselves.
              </p>
            </div>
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

export default Home

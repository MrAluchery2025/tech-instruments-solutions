import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '../data'

function Services() {
  return (
    <main>
      <section className="page-hero section-space">
        <div className="site-container">
          <div className="eyebrow"><span className="eyebrow-line" /> OUR EXPERTISE</div>
          <h1 className="section-title">
            A considered approach to <em>technical solutions.</em>
          </h1>
          <p className="section-intro">
            Integrated technical services designed around performance,
            operational requirements and dependable delivery.
          </p>
        </div>
      </section>

      <section className="services-image-section">
        <div className="site-container">
          <div className="services-image-frame">
            <img
              src="/images/industrial-services.webp"
              alt="Industrial environment representing technical services"
              loading="lazy"
            />
            <div className="services-image-overlay">
              <span>OUR TECHNICAL EXPERTISE</span>
              <span>INSTRUMENTATION · ENGINEERING · CONNECTIVITY</span>
            </div>
          </div>
        </div>
      </section>
      <section className="services-section section-space">
        <div className="site-container">
          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon

              return (
                <article className="service-card" key={service.no}>
                  <div className="service-card-top">
                    <span className="service-number">{service.no}</span>
                    <span className="service-icon">
                      <Icon size={23} strokeWidth={1.5} />
                    </span>
                  </div>

                  <span className="service-tag">{service.tag}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <Link
                    to="/contact"
                    className="service-link"
                    aria-label={`Enquire about ${service.title}`}
                  >
                    <span>DISCUSS THIS SERVICE</span>
                    <ArrowUpRight size={16} />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Services



import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { capabilities } from '../data'

function Capabilities() {
  return (
    <main>
      <section className="page-hero section-space">
        <div className="site-container">
          <div className="eyebrow"><span className="eyebrow-line" /> TECHNICAL CAPABILITIES</div>
          <h1 className="section-title">
            Technical knowledge. <em>Practical application.</em>
          </h1>
          <p className="section-intro">
            Explore the technical disciplines that shape our services
            across instrumentation, automation and connectivity.
          </p>
        </div>
      </section>

      <section className="capabilities-section section-space">
        <div className="site-container">
          <div className="capabilities-grid">
            {capabilities.map((item) => (
              <article className="capability-card" key={item.no}>
                <div className="capability-image">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  <span className="capability-number">{item.no}</span>
                  <span className="capability-image-arrow">
                    <ArrowUpRight size={20} />
                  </span>
                </div>

                <div className="capability-content">
                  <span className="capability-category">{item.category}</span>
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
    </main>
  )
}

export default Capabilities

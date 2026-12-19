import { ArrowUpRight } from 'lucide-react'
import { industries } from '../data'

function Industries() {
  return (
    <main>
      <section className="page-hero section-space">
        <div className="site-container">
          <div className="eyebrow"><span className="eyebrow-line" /> WHERE WE WORK</div>
          <h1 className="section-title">
            Solutions across different <em>environments.</em>
          </h1>
          <p className="section-intro">
            Our areas of expertise serve a range of technical and operational
            environments where performance and reliability matter.
          </p>
        </div>
      </section>

      <section className="industries-section section-space">
        <div className="site-container industries-grid">
          <div className="industries-visual">
            <img
              src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=85"
              alt="Modern industrial facility with technical infrastructure"
              loading="lazy"
            />
            <div className="image-caption">
              <span>ENGINEERING IN CONTEXT</span>
              <span>01 — 06</span>
            </div>
          </div>

          <div className="industries-content">
            <div className="eyebrow"><span className="eyebrow-line" /> INDUSTRY AREAS</div>
            <h2 className="section-title">Technical work across <em>industries.</em></h2>

            <div className="industry-list">
              {industries.map((industry, index) => (
                <div className="industry-item" key={industry}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{industry}</strong>
                  <ArrowUpRight size={16} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Industries

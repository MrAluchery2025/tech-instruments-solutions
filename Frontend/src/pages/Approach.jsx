import { principles } from '../data'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

function Approach() {
  return (
    <main>
      <section className="page-hero section-space">
        <div className="site-container">
          <div className="eyebrow"><span className="eyebrow-line" /> THE TIS APPROACH</div>
          <h1 className="section-title">
            Good engineering begins with <em>good principles.</em>
          </h1>
          <p className="section-intro">
            The way we approach technical work matters as much as the solutions
            themselves.
          </p>
        </div>
      </section>

      <section className="approach-section section-space">
        <div className="site-container">
          <div className="approach-heading">
            <div className="eyebrow eyebrow-light">
              <span className="eyebrow-line" /> OUR GUIDING PRINCIPLES
            </div>
            <h2>What guides <em>our work.</em></h2>
            <p>
              Precision, reliability and integrity are the principles that
              shape our approach to technical requirements.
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

      <section className="section-space">
        <div className="site-container">
          <div className="eyebrow"><span className="eyebrow-line" /> NEXT STEP</div>
          <h2 className="section-title">Have a technical requirement?</h2>
          <p className="section-intro">
            Start a conversation with TECH INSTRUMENTS SOLUTIONS.
          </p>
          <Link to="/contact" className="underlined-link">
            Get in touch <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Approach

import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Activity, ArrowUpRight, Menu, X } from 'lucide-react'

const navigation = [
  { label: 'About', path: '/about' },
  { label: 'Expertise', path: '/services' },
  { label: 'Industries', path: '/industries' },
  { label: 'Capabilities', path: '/capabilities' },
  { label: 'Our approach', path: '/approach' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="topline">
        <div className="site-container topline-inner">
          <span>ENGINEERING · INSTRUMENTATION · CONNECTIVITY</span>
          <span className="topline-right">PRECISION IN EVERY DETAIL</span>
        </div>
      </div>

      <header className="site-header">
        <div className="site-container nav-inner">
          <Link
            to="/"
            className="brand"
            onClick={closeMenu}
            aria-label="Tech Instruments Solutions home"
          >
            <span className="brand-symbol">
              <Activity size={25} strokeWidth={1.7} />
            </span>
            <span className="brand-copy">
              <strong>TECH INSTRUMENTS</strong>
              <small>SOLUTIONS</small>
            </span>
          </Link>

          <nav className={`desktop-nav ${menuOpen ? 'nav-open' : ''}`}>
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={({ isActive }) => isActive ? 'active' : ''}
              >
                {item.label}
              </NavLink>
            ))}

            <NavLink
              to="/contact"
              className="nav-contact"
              onClick={closeMenu}
            >
              Get in touch <ArrowUpRight size={15} />
            </NavLink>
          </nav>

          <button
            className="mobile-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>
    </>
  )
}

export default Header

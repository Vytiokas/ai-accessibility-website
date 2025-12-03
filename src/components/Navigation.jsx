import { useState } from 'react'

function Navigation({ currentPage, setCurrentPage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'home', label: 'Pagrindinis' },
    { id: 'assistant', label: 'AI Asistentas' },
    { id: 'shop', label: 'Parduotuvė' },
    { id: 'about', label: 'Apie' }
  ]

  return (
    <nav className="navigation" role="navigation" aria-label="Pagrindinė navigacija">
      <div className="nav-container">
        <div className="nav-logo">
          <img 
            src="/images/logo/Logo_Pavadinimas.png" 
            alt="Kelionių Asistentas Logo"
            className="logo-full-image"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
          <div className="logo-fallback" style={{ display: 'none' }}>
            <div className="logo-icon">TA</div>
            <span className="logo-text">TravelAssist</span>
          </div>
        </div>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Atidaryti meniu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        <ul className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
          {navItems.map(item => (
            <li key={item.id}>
              <button
                onClick={() => {
                  setCurrentPage(item.id)
                  setMobileMenuOpen(false)
                }}
                className={currentPage === item.id ? 'active' : ''}
                aria-current={currentPage === item.id ? 'page' : undefined}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navigation

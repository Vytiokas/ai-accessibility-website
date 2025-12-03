import { useState, useEffect } from 'react'
import Navigation from './components/Navigation'
import HomePage from './components/HomePage'
import ChatBot from './components/ChatBot'
import ShopPage from './components/ShopPage'
import AboutPage from './components/AboutPage'
import PlanningPage from './components/PlanningPage'
import AccessibilityControls from './components/AccessibilityControls'

function App() {
  const [highContrast, setHighContrast] = useState(false)
  const [largeText, setLargeText] = useState(false)
  const [currentPage, setCurrentPage] = useState('home')
  const [chatOpen, setChatOpen] = useState(false)

  // Apply classes to body element
  useEffect(() => {
    if (highContrast) {
      document.body.classList.add('high-contrast')
    } else {
      document.body.classList.remove('high-contrast')
    }
  }, [highContrast])

  useEffect(() => {
    if (largeText) {
      document.body.classList.add('large-text')
    } else {
      document.body.classList.remove('large-text')
    }
  }, [largeText])

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />
      case 'planning':
        return <PlanningPage />
      case 'shop':
        return <ShopPage />
      case 'about':
        return <AboutPage />
      default:
        return <HomePage setCurrentPage={setCurrentPage} />
    }
  }



  return (
    <div className={`app ${highContrast ? 'high-contrast' : ''} ${largeText ? 'large-text' : ''}`}>
      <a href="#main-content" className="skip-link">
        Pereiti prie turinio
      </a>
      
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <main id="main-content" role="main">
        <AccessibilityControls 
          highContrast={highContrast}
          setHighContrast={setHighContrast}
          largeText={largeText}
          setLargeText={setLargeText}
        />
        
        {renderPage()}
      </main>

      <footer role="contentinfo">
        <p>© 2024 Kelionių Asistentas - Pritaikyta visiems</p>
        <p className="footer-links">
          <a href="#privacy">Privatumo politika</a> | 
          <a href="#terms">Naudojimo sąlygos</a> | 
          <a href="#contact">Kontaktai</a>
        </p>
      </footer>

      {/* Floating Chat Button */}
      <button
        className="floating-chat-button"
        onClick={() => setChatOpen(!chatOpen)}
        aria-label={chatOpen ? 'Uždaryti AI asistentą' : 'Atidaryti AI asistentą'}
      >
        {chatOpen ? '✕' : 'AI'}
      </button>

      {/* Floating Chat Window */}
      {chatOpen && (
        <div className="floating-chat-window">
          <ChatBot onClose={() => setChatOpen(false)} />
        </div>
      )}
    </div>
  )
}

export default App

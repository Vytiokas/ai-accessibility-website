import { useState } from 'react'
import Navigation from './components/Navigation'
import HomePage from './components/HomePage'
import ChatBot from './components/ChatBot'
import ShopPage from './components/ShopPage'
import AboutPage from './components/AboutPage'
import AccessibilityControls from './components/AccessibilityControls'

function App() {
  const [highContrast, setHighContrast] = useState(false)
  const [largeText, setLargeText] = useState(false)
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage />
      case 'assistant':
        return <ChatBot />
      case 'shop':
        return <ShopPage />
      case 'about':
        return <AboutPage />
      default:
        return <HomePage />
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
    </div>
  )
}

export default App

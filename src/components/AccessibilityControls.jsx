import React from 'react'

function AccessibilityControls({ highContrast, setHighContrast, largeText, setLargeText }) {
  return (
    <div className="accessibility-controls" role="region" aria-label="Prieinamumo nustatymai">
      <h2>Prieinamumo nustatymai</h2>
      
      <button
        onClick={() => setHighContrast(!highContrast)}
        aria-pressed={highContrast}
        aria-label={highContrast ? 'Išjungti didelio kontrasto režimą' : 'Įjungti didelio kontrasto režimą'}
      >
        <span aria-hidden="true">◐</span> Kontrastas
      </button>

      <button
        onClick={() => setLargeText(!largeText)}
        aria-pressed={largeText}
        aria-label={largeText ? 'Išjungti didelį tekstą' : 'Įjungti didelį tekstą'}
      >
        <span aria-hidden="true">A+</span> Šriftas
      </button>

      <button
        onClick={() => {
          // Use browser TTS
          const utterance = new SpeechSynthesisUtterance('Prieinamumo funkcijos įjungtos. Balsas veikia gerai.')
          utterance.lang = 'lt-LT'
          utterance.rate = 0.9
          window.speechSynthesis.speak(utterance)
        }}
        aria-label="Testuoti balso sintezę"
      >
        <span aria-hidden="true">🔊</span> Balsas
      </button>
    </div>
  )
}

export default AccessibilityControls

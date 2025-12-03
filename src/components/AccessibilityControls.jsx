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
        onClick={async () => {
          try {
            const response = await fetch('http://localhost:3002/api/tts', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ text: 'Prieinamumo funkcijos įjungtos. Balsas veikia gerai.' })
            })

            const data = await response.json()
            
            // Convert base64 to audio and play
            const byteCharacters = atob(data.audio)
            const byteNumbers = new Array(byteCharacters.length)
            for (let i = 0; i < byteCharacters.length; i++) {
              byteNumbers[i] = byteCharacters.charCodeAt(i)
            }
            const byteArray = new Uint8Array(byteNumbers)
            const audioBlob = new Blob([byteArray], { type: 'audio/mp3' })
            const audioUrl = URL.createObjectURL(audioBlob)
            const audio = new Audio(audioUrl)
            
            audio.onended = () => {
              URL.revokeObjectURL(audioUrl)
            }
            
            await audio.play()
          } catch (error) {
            console.error('TTS test error:', error)
            alert('Serveris nepasiekiamas. Paleiskite backend serverį.')
          }
        }}
        aria-label="Testuoti balso sintezę"
      >
        <span aria-hidden="true">🔊</span> Balsas
      </button>
    </div>
  )
}

export default AccessibilityControls

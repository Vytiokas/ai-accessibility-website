import { useState, useEffect } from 'react'

function VoiceInput({ onTranscript, disabled }) {
  const [isListening, setIsListening] = useState(false)
  const [recognition, setRecognition] = useState(null)

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognitionInstance = new SpeechRecognition()
      
      recognitionInstance.continuous = false
      recognitionInstance.interimResults = false
      recognitionInstance.lang = 'lt-LT'

      recognitionInstance.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        onTranscript(transcript)
        setIsListening(false)
      }

      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error)
        setIsListening(false)
      }

      recognitionInstance.onend = () => {
        setIsListening(false)
      }

      setRecognition(recognitionInstance)
    }
  }, [onTranscript])

  const toggleListening = () => {
    if (!recognition) {
      alert('Jūsų naršyklė nepalaiko balso atpažinimo')
      return
    }

    if (isListening) {
      recognition.stop()
      setIsListening(false)
    } else {
      recognition.start()
      setIsListening(true)
    }
  }

  return (
    <button
      onClick={toggleListening}
      disabled={disabled || !recognition}
      className={`voice-button ${isListening ? 'listening' : ''}`}
      aria-label={isListening ? 'Sustabdyti balso įrašymą' : 'Pradėti balso įrašymą'}
      aria-pressed={isListening}
    >
      🎤 {isListening ? 'Klausoma...' : 'Balsas'}
    </button>
  )
}

export default VoiceInput

import { useState, useRef, useEffect } from 'react'
import VoiceInput from './VoiceInput'

function ChatBot({ onClose }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Sveiki! Aš esu jūsų kelionių asistentas. Galiu padėti suplanuoti kelionę, surasti viešbučius su neįgaliųjų prieiga, ir atsakyti į klausimus. Kaip galiu padėti?'
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [speechEnabled, setSpeechEnabled] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Announce to screen readers
    const announcement = document.createElement('div')
    announcement.setAttribute('role', 'status')
    announcement.setAttribute('aria-live', 'polite')
    announcement.textContent = 'Siunčiama žinutė'
    document.body.appendChild(announcement)
    setTimeout(() => document.body.removeChild(announcement), 1000)

    // Call backend API
    try {
      const apiResponse = await fetch('http://localhost:3002/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: input })
      })

      const data = await apiResponse.json()
      const response = data.response

      setMessages(prev => [...prev, { role: 'assistant', content: response }])
      setIsLoading(false)

      // Read response aloud only if enabled
      if (speechEnabled) {
        await speakText(response)
      }
    } catch (error) {
      console.error('Chat error:', error)
      // Fallback to local response
      const response = generateResponse(input)
      setMessages(prev => [...prev, { role: 'assistant', content: response }])
      setIsLoading(false)

      if (speechEnabled) {
        await speakText(response)
      }
    }
  }

  const speakText = async (text) => {
    try {
      // Call backend TTS API
      const response = await fetch('http://localhost:3002/api/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text })
      })

      if (!response.ok) {
        throw new Error('TTS API failed')
      }

      const data = await response.json()
      
      // Convert base64 to audio and play
      const audioBlob = base64ToBlob(data.audio, 'audio/mp3')
      const audioUrl = URL.createObjectURL(audioBlob)
      const audio = new Audio(audioUrl)
      
      audio.onended = () => {
        URL.revokeObjectURL(audioUrl)
      }
      
      await audio.play()
      
    } catch (error) {
      console.error('Speech error:', error)
      // Fallback to browser TTS if backend fails
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'lt-LT'
      utterance.rate = 0.9
      window.speechSynthesis.speak(utterance)
    }
  }

  const base64ToBlob = (base64, mimeType) => {
    const byteCharacters = atob(base64)
    const byteNumbers = new Array(byteCharacters.length)
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i)
    }
    const byteArray = new Uint8Array(byteNumbers)
    return new Blob([byteArray], { type: mimeType })
  }

  const toggleSpeech = () => {
    setSpeechEnabled(!speechEnabled)
    if (speechEnabled) {
      window.speechSynthesis.cancel()
    }
  }

  const generateResponse = (userInput) => {
    const input = userInput.toLowerCase()
    
    if (input.includes('viešbut') || input.includes('apgyvendin')) {
      return 'Galiu padėti surasti viešbučius su neįgaliųjų prieiga. Kokiame mieste planuojate apsistoti? Ar turite specifinių poreikių (pvz., ratų kėdės prieiga, klausos sutrikimų pagalba)?'
    }
    
    if (input.includes('bilietus') || input.includes('skrydž')) {
      return 'Ieškau skrydžių su specialiomis paslaugomis neįgaliesiems. Iš kurio miesto ir į kurį norite skristi? Ar reikia specialios pagalbos oro uoste?'
    }
    
    if (input.includes('prieiga') || input.includes('neįgal')) {
      return 'Galiu pateikti informaciją apie prieinamumą: ratų kėdės prieigą, lifus, specialius kambarių įrengimus, pagalbą klausos/regėjimo negalią turintiems. Apie kokią vietą norėtumėte sužinoti?'
    }
    
    if (input.includes('kelion') || input.includes('planuoti')) {
      return 'Puiku! Padėsiu suplanuoti kelionę. Pasakykite: 1) Kur norite keliauti? 2) Kada planuojate kelionę? 3) Ar turite specifinių prieinamumo poreikių?'
    }
    
    return 'Supratau jūsų užklausą. Galiu padėti su: kelionių planavimu, viešbučių paieška su neįgaliųjų prieiga, bilietų užsakymu, ir prieinamumo informacija. Ką norėtumėte sužinoti?'
  }

  const handleVoiceInput = (transcript) => {
    setInput(transcript)
    inputRef.current?.focus()
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="chat-container" role="region" aria-label="Pokalbių langas">
      <div className="chat-header">
        <h2>AI Kelionių Asistentas</h2>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button
            onClick={toggleSpeech}
            className={`speech-toggle ${speechEnabled ? 'enabled' : ''}`}
            aria-pressed={speechEnabled}
            aria-label={speechEnabled ? 'Išjungti balso sintezę' : 'Įjungti balso sintezę'}
            title={speechEnabled ? 'Išjungti balso sintezę' : 'Įjungti balso sintezę'}
          >
            {speechEnabled ? '🔊' : '🔇'}
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="chat-close-button"
              aria-label="Uždaryti pokalbių langą"
            >
              ✕
            </button>
          )}
        </div>
      </div>
      
      <div 
        className="chat-messages" 
        role="log" 
        aria-live="polite" 
        aria-atomic="false"
        aria-label="Pokalbių istorija"
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.role}`}
            role="article"
            aria-label={`${msg.role === 'user' ? 'Jūsų žinutė' : 'Asistento atsakymas'}`}
          >
            <strong>{msg.role === 'user' ? 'Jūs: ' : 'Asistentas: '}</strong>
            {msg.content}
          </div>
        ))}
        {isLoading && (
          <div className="message assistant" aria-live="polite">
            <strong>Asistentas: </strong>Galvoju...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-container">
        <input
          id="chat-input"
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Įveskite savo klausimą..."
          disabled={isLoading}
          aria-label="Pokalbio įvesties laukas"
        />
        
        <VoiceInput onTranscript={handleVoiceInput} disabled={isLoading} />
        
        <button
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          aria-label="Siųsti žinutę"
        >
          Siųsti
        </button>
      </div>
    </div>
  )
}

export default ChatBot

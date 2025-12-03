import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import Amadeus from 'amadeus'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3002

app.use(cors())
app.use(express.json())

// Initialize Amadeus client
const amadeus = new Amadeus({
  clientId: process.env.AMADEUS_API_KEY,
  clientSecret: process.env.AMADEUS_API_SECRET
})

// Text-to-Speech endpoint using ElevenLabs API
app.post('/api/tts', async (req, res) => {
  try {
    const { text } = req.body

    if (!text) {
      return res.status(400).json({ error: 'Text is required' })
    }

    const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY
    
    if (!ELEVENLABS_API_KEY) {
      return res.status(500).json({ error: 'API key not configured' })
    }

    // ElevenLabs multilingual voice
    const voiceId = 'pNInz6obpgDQGcFmaJgB' // Adam - multilingual voice
    
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
      {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': ELEVENLABS_API_KEY
        },
        body: JSON.stringify({
          text: text,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
            style: 0.0,
            use_speaker_boost: true
          }
        })
      }
    )

    if (!response.ok) {
      throw new Error(`ElevenLabs API error: ${response.status}`)
    }

    const audioBuffer = await response.arrayBuffer()
    const audioBase64 = Buffer.from(audioBuffer).toString('base64')
    
    res.json({ audio: audioBase64 })

  } catch (error) {
    console.error('TTS Error:', error)
    res.status(500).json({ error: 'Failed to generate speech', details: error.message })
  }
})

// Flight search endpoint
app.post('/api/search-flights', async (req, res) => {
  try {
    const { origin, destination, departureDate, returnDate, adults } = req.body

    console.log('Searching flights:', { origin, destination, departureDate, returnDate, adults })

    const response = await amadeus.shopping.flightOffersSearch.get({
      originLocationCode: origin,
      destinationLocationCode: destination,
      departureDate: departureDate,
      returnDate: returnDate,
      adults: adults || 1,
      max: 10
    })

    res.json({ 
      success: true,
      flights: response.data 
    })

  } catch (error) {
    console.error('Flight Search Error:', error.response?.data || error.message)
    res.status(500).json({ 
      success: false,
      error: 'Failed to search flights',
      details: error.response?.data || error.message 
    })
  }
})

// Chat endpoint (for future AI integration)
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body
    
    // Simulate AI response (replace with actual AI API later)
    const response = generateResponse(message)
    
    res.json({ response })
  } catch (error) {
    console.error('Chat Error:', error)
    res.status(500).json({ error: 'Failed to process message' })
  }
})

function generateResponse(userInput) {
  const input = userInput.toLowerCase()
  
  if (input.includes('viešbut') || input.includes('apgyvendin')) {
    return 'Galiu padėti surasti viešbučius su neįgaliųjų prieiga. Kokiame mieste planuojate apsistoti? Ar turite specifinių poreikių, pavyzdžiui, ratų kėdės prieiga, klausos sutrikimų pagalba?'
  }
  
  if (input.includes('bilietus') || input.includes('skrydž')) {
    return 'Ieškau skrydžių su specialiomis paslaugomis neįgaliesiems. Iš kurio miesto ir į kurį norite skristi? Ar reikia specialios pagalbos oro uoste?'
  }
  
  if (input.includes('prieiga') || input.includes('neįgal')) {
    return 'Galiu pateikti informaciją apie prieinamumą: ratų kėdės prieigą, liftus, specialius kambarių įrengimus, pagalbą klausos ar regėjimo negalią turintiems žmonėms. Apie kokią vietą norėtumėte sužinoti?'
  }
  
  if (input.includes('kelion') || input.includes('planuoti')) {
    return 'Puiku! Padėsiu suplanuoti kelionę. Pasakykite: pirma, kur norite keliauti? Antra, kada planuojate kelionę? Trečia, ar turite specifinių prieinamumo poreikių?'
  }
  
  return 'Supratau jūsų užklausą. Galiu padėti su kelionių planavimu, viešbučių paieška su neįgaliųjų prieiga, bilietų užsakymu, ir prieinamumo informacija. Ką norėtumėte sužinoti?'
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

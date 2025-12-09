import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import Amadeus from 'amadeus'
import { GoogleGenerativeAI } from '@google/generative-ai'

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

// Initialize Gemini AI
let genAI = null
let model = null

if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here') {
  try {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    // Try different model names
    model = genAI.getGenerativeModel({ 
      model: 'gemini-1.5-flash-latest',
      generationConfig: {
        temperature: 0.9,
        topK: 1,
        topP: 1,
        maxOutputTokens: 2048,
      }
    })
    console.log('✅ Google Gemini AI initialized with gemini-1.5-flash-latest')
  } catch (error) {
    console.error('Failed to initialize Gemini:', error.message)
    console.log('⚠️  Using fallback responses')
  }
} else {
  console.log('⚠️  Gemini API key not configured, using fallback responses')
}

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

// Chat endpoint with Ollama AI
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body
    
    // Try Ollama first (local AI)
    try {
      const ollamaResponse = await fetch('http://127.0.0.1:11434/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama3.1:8b',
          prompt: `You are a travel assistant. Answer in Lithuanian language.

User question: ${message}

Your tasks:
- Help plan trips
- Suggest cities and countries
- Provide accessibility information for disabled people
- Answer questions about flights, hotels, prices

Important:
- Always answer in PERFECT Lithuanian language
- Be friendly and helpful
- If asked about specific flights - tell them to use "Pradėti planuoti kelionę" form
- If they don't know where to travel - suggest popular destinations (Spain, Italy, France, Greece)
- Always mention accessibility for disabled people

Answer briefly (max 150 words) in Lithuanian:`,
          stream: false
        })
      })

      if (ollamaResponse.ok) {
        const data = await ollamaResponse.json()
        res.json({ response: data.response })
        return
      }
    } catch (ollamaError) {
      console.log('Ollama not available, using fallback')
    }
    
    // Fallback to simple responses
    const response = generateResponse(message)
    res.json({ response })
    
  } catch (error) {
    console.error('Chat Error:', error)
    // Fallback on error
    const response = generateResponse(req.body.message)
    res.json({ response })
  }
})

function generateResponse(userInput) {
  const input = userInput.toLowerCase()
  
  // Extract dates if mentioned
  const months = ['sausio', 'vasario', 'kovo', 'balandžio', 'gegužės', 'birželio', 
                  'liepos', 'rugpjūčio', 'rugsėjo', 'spalio', 'lapkričio', 'gruodžio']
  const hasMonth = months.some(month => input.includes(month))
  const hasDate = /\d{4}-\d{2}-\d{2}/.test(input) || /\d{1,2}\s+\w+/.test(input)
  
  // Extract cities/countries
  const destinations = ['ispanij', 'italij', 'prancūzij', 'vokietij', 'graikij', 'portugalij', 
                       'barselon', 'rom', 'paryži', 'berlin', 'atėn', 'lisabon', 'amsterdam', 'vien']
  const foundDestination = destinations.find(dest => input.includes(dest))
  
  // Planning query
  if ((input.includes('kelion') || input.includes('planuoti') || input.includes('važiuoti') || 
       input.includes('skristi') || input.includes('vykti') || input.includes('padek')) && 
      (foundDestination || hasMonth || hasDate)) {
    let response = 'Puiku! Padėsiu suplanuoti kelionę. '
    
    if (foundDestination) {
      let destName = foundDestination
      if (destName === 'ispanij') destName = 'Ispaniją'
      else if (destName === 'italij') destName = 'Italiją'
      else if (destName === 'prancūzij') destName = 'Prancūziją'
      else if (destName === 'vokietij') destName = 'Vokietiją'
      else if (destName === 'graikij') destName = 'Graikiją'
      else destName = destName.charAt(0).toUpperCase() + destName.slice(1)
      
      response += `Matau, kad norite keliauti į ${destName}! `
    }
    
    if (hasMonth) {
      const foundMonth = months.find(m => input.includes(m))
      if (foundMonth) {
        response += `Kelionės laikas: ${foundMonth} mėnuo. `
      }
    }
    
    response += '\n\nRekomenduoju:\n'
    response += '1. Eikite į "Pradėti planuoti kelionę" mygtuką pagrindiniame puslapyje\n'
    response += '2. Užpildykite formą su datomis ir pasirinkite miestą\n'
    response += '3. Sistema automatiškai ieškos skrydžių su Amadeus API\n'
    response += '4. Pamatysite tikrus skrydžius su kainomis!\n\n'
    response += 'Ar turite specifinių prieinamumo poreikių?'
    
    return response
  }
  
  // Hotel query
  if (input.includes('viešbut') || input.includes('apgyvendin') || input.includes('nakvyn')) {
    return 'Galiu padėti surasti viešbučius su neįgaliųjų prieiga. Kokiame mieste planuojate apsistoti? Ar turite specifinių poreikių:\n\n' +
           '• Ratų kėdės prieiga\n' +
           '• Klausos sutrikimų pagalba\n' +
           '• Regėjimo negalios pagalba\n' +
           '• Specialūs kambarių įrengimai\n\n' +
           'Pasakykite miestą ir poreikius, ieškosiu tinkamų variantų!'
  }
  
  // Flight query
  if (input.includes('bilietus') || input.includes('skrydž') || input.includes('lėktuv')) {
    return 'Ieškau skrydžių su specialiomis paslaugomis neįgaliesiems:\n\n' +
           '• Pagalba oro uoste\n' +
           '• Ratų kėdės transportavimas\n' +
           '• Prioritetinis įlaipinimas\n' +
           '• Medicininė įranga lėktuve\n\n' +
           'Naudokite "Pradėti planuoti kelionę" formą - ten rasite tikrus skrydžius su Amadeus API!'
  }
  
  // Accessibility query
  if (input.includes('prieiga') || input.includes('neįgal') || input.includes('pritaikyt')) {
    return 'Mūsų platforma pilnai pritaikyta neįgaliesiems:\n\n' +
           '✓ WCAG 2.1 AA standartai\n' +
           '✓ Ekrano skaitytuvų palaikymas\n' +
           '✓ Klaviatūros navigacija\n' +
           '✓ Didelis kontrastas\n' +
           '✓ Šrifto didinimas\n' +
           '✓ Balso valdymas\n\n' +
           'Visos kelionės paslaugos turi prieinamumo informaciją. Apie kokią vietą norėtumėte sužinoti?'
  }
  
  // Price query
  if (input.includes('kain') || input.includes('kiek kainuoj') || input.includes('brang')) {
    return 'Kainos priklauso nuo:\n' +
           '• Kelionės datos (sezonas)\n' +
           '• Pasirinkto miesto\n' +
           '• Keleivių skaičiaus\n' +
           '• Skrydžio tipo (tiesioginis/su sustojimais)\n\n' +
           'Naudokite planavimo formą - sistema automatiškai parodys tikras kainas iš Amadeus API!'
  }
  
  // Don't know where to go
  if (input.includes('nežinau') || input.includes('nezinau') || input.includes('neapsisprendžiau')) {
    return 'Puiku! Galiu pasiūlyti populiariausias kryptis:\n\n' +
           '🇪🇸 **Ispanija** - Barselona, Madridas (šilta, paplūdimiai, kultūra)\n' +
           '🇮🇹 **Italija** - Roma, Venecija (istorija, maistas, menas)\n' +
           '🇫🇷 **Prancūzija** - Paryžius, Nica (romantika, architektūra)\n' +
           '🇬🇷 **Graikija** - Atėnai, Santorinis (salos, saulė, jūra)\n' +
           '🇵🇹 **Portugalija** - Lisabona, Porto (pigiau, gražu, maistas)\n' +
           '🇳🇱 **Nyderlandai** - Amsterdamas (dviračiai, kanalai, muziejai)\n\n' +
           'Visos šios vietos turi gerą prieinamumą neįgaliesiems!\n\n' +
           'Pasakykite:\n' +
           '• Kokį sezoną planuojate? (vasara/žiema)\n' +
           '• Ką mėgstate? (paplūdimiai/kultūra/maistas)\n' +
           '• Koks biudžetas?\n\n' +
           'Arba tiesiog pasirinkite šalį ir naudokite "Pradėti planuoti kelionę" formą!'
  }
  
  // General help
  if (input.includes('padėk') || input.includes('help') || input.includes('kaip')) {
    return 'Galiu padėti su:\n\n' +
           '🛫 Skrydžių paieška (Amadeus API)\n' +
           '🏨 Viešbučių paieška su prieinamumu\n' +
           '♿ Prieinamumo informacija\n' +
           '📅 Kelionės planavimas\n' +
           '💰 Kainų palyginimas\n\n' +
           'Tiesiog pasakykite kur ir kada norite keliauti, arba naudokite "Pradėti planuoti kelionę" mygtuką!'
  }
  
  return 'Supratau jūsų užklausą. Galiu padėti su kelionių planavimu, viešbučių paieška su neįgaliųjų prieiga, bilietų užsakymu, ir prieinamumo informacija.\n\n' +
         'Pasakykite:\n' +
         '• Kur norite keliauti?\n' +
         '• Kada planuojate kelionę?\n' +
         '• Kiek žmonių keliaus?\n\n' +
         'Arba naudokite "Pradėti planuoti kelionę" mygtuką pagrindiniame puslapyje!'
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

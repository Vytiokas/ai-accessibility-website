# Kelionių Asistentas - Pritaikyta Visiems

An AI-powered website that helps you plan trips and is accessible for people with disabilities.

Kelionių planavimo svetainė su AI asistentu, pritaikyta neįgaliesiems.

## Funkcijos

- ♿ **Pilnas prieinamumas**: WCAG 2.1 AA standartai
- 🤖 **AI Chatbot**: Natūralios kalbos supratimas lietuvių kalba
- 🎤 **Balso įvestis**: Web Speech API integracija
- 🔊 **Balso sintezė**: Automatinis atsakymų skaitymas
- 👁️ **Didelis kontrastas**: Specialus režimas regėjimo negalią turintiems
- 📝 **Didelis tekstas**: Keičiamas šrifto dydis
- ⌨️ **Klaviatūros navigacija**: Pilnas palaikymas
- 📱 **Responsive dizainas**: Veikia visuose įrenginiuose

## Kaip paleisti

### 1. Backend serveris (rekomenduojama lietuvių balso sintezei)

```bash
cd server
npm install
```

**ElevenLabs TTS Setup (PAPRASTAS):**
1. Eikite į https://elevenlabs.io/ ir užsiregistruokite
2. Nemokama: 10,000 simbolių/mėn
3. Profile > API Keys > Sukurkite naują key
4. Sukurkite `server/.env` failą:
```
ELEVENLABS_API_KEY=jūsų_api_key
PORT=3002
```

Paleiskite serverį:
```bash
npm start
```

**ARBA naudokite be backend'o** - frontend automatiškai naudos browser TTS

### 2. Frontend aplikacija

```bash
npm install
npm run dev
```

Atidarykite naršyklėje: http://localhost:5174

## Technologijos

**Frontend:**
- React 18
- Vite
- Web Speech API (balso įvestis)
- ARIA accessibility standards

**Backend:**
- Node.js + Express
- ElevenLabs Text-to-Speech API (lietuvių kalba)
- CORS support

## Tolimesni žingsniai

- [ ] Integruoti tikrą AI API (OpenAI, Anthropic)
- [ ] Pridėti kelionių API (Amadeus, Skyscanner)
- [ ] Sukurti backend su duomenų baze
- [ ] Pridėti autentifikaciją
- [ ] Išplėsti prieinamumo funkcijas
- [ ] Pridėti daugiau kalbų palaikymą

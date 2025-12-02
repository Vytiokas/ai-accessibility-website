# Backend Serveris

## ElevenLabs TTS Setup

1. Eikite į https://elevenlabs.io/
2. Užsiregistruokite (nemokama: 10,000 simbolių/mėn)
3. Eikite į Profile > API Keys
4. Sukurkite naują API key
5. Nukopijuokite API key

## Kaip paleisti

1. Įdiekite priklausomybes:
```bash
npm install
```

2. Sukurkite `.env` failą su savo API key:
```
ELEVENLABS_API_KEY=jūsų_api_key
PORT=3001
```

3. Paleiskite serverį:
```bash
npm start
```

Serveris veiks ant http://localhost:3001

## Alternatyva: Naudoti be API (tik browser TTS)

Jei nenorite naudoti ElevenLabs, galite tiesiog nenaudoti backend'o.
Frontend automatiškai naudos browser TTS kaip fallback.

## API Endpoints

- `POST /api/tts` - Text-to-Speech
  ```json
  { "text": "Tekstas kurį reikia paversti balsu" }
  ```

- `POST /api/chat` - Chat su AI
  ```json
  { "message": "Jūsų žinutė" }
  ```

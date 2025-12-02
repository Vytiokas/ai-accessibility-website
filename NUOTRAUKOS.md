# Nuotraukų vadovas

## Kur gauti nemokamas nuotraukas

### Nemokamos stock nuotraukų svetainės:

1. **Unsplash** - https://unsplash.com/
   - Aukštos kokybės, nemokamai komerciniam naudojimui
   - Paieškos žodžiai: "travel", "airplane", "vacation", "accessibility"

2. **Pexels** - https://www.pexels.com/
   - Didelis pasirinkimas kelionių nuotraukų
   - Paieškos žodžiai: "travel accessories", "backpack", "water bottle"

3. **Pixabay** - https://pixabay.com/
   - Nemokamos nuotraukos ir iliustracijos

### Rekomenduojamos paieškos:

**Hero banner:**
- "travel destination"
- "airplane window view"
- "beach vacation" (naudokite beach_banner.jpg)
- "mountain landscape"
- "tropical beach"
- "ocean view"

**Produktai:**
- "travel pillow"
- "water bottle"
- "backpack"
- "travel adapter"
- "sleep mask"
- "wallet"

## Kaip pridėti nuotraukas

### 1. Atsisiųskite nuotraukas

Pavyzdžiui iš Unsplash:
- Eikite į https://unsplash.com/s/photos/travel
- Pasirinkite nuotrauką
- Spauskite "Download free"
- Išsaugokite į kompiuterį

### 2. Optimizuokite nuotraukas

Prieš įkeliant, sumažinkite dydį:
- Eikite į https://tinypng.com/
- Įkelkite nuotrauką
- Atsisiųskite optimizuotą versiją

### 3. Pervadinkite ir įdėkite

Įdėkite nuotraukas į `public/images/` aplankus:

```
public/images/
├── logo/
│   ├── logo.png              (jūsų logotipas)
│   ├── logo-white.png        (baltas logotipas)
│   └── favicon.ico           (32x32px)
├── products/
│   ├── pillow.jpg
│   ├── bottle.jpg
│   ├── backpack.jpg
│   ├── sleep-mask.jpg
│   ├── adapter.jpg
│   └── wallet.jpg
└── banners/
    ├── hero-banner.jpg       (1920x600px)
    ├── beach_banner.jpg      (1920x400px)
    └── about-banner.jpg      (1920x400px)
```

### 4. Patikrinkite svetainėje

Atverkite http://localhost:5174 ir pamatysite nuotraukas!

## Logotipo kūrimas

Jei neturite logotipo, galite:

1. **Canva** - https://www.canva.com/
   - Nemokamas dizaino įrankis
   - Turi "Logo" šablonus
   - Galite eksportuoti PNG

2. **Looka** - https://looka.com/
   - AI logotipų generatorius
   - Nemokamas preview

3. **Hatchful** (Shopify) - https://www.shopify.com/tools/logo-maker
   - Paprastas logotipų kūrėjas
   - Nemokamas atsisiuntimas

## Favicon generavimas

Kai turėsite logotipą:
1. Eikite į https://favicon.io/
2. Įkelkite savo logo PNG
3. Atsisiųskite favicon.ico
4. Įdėkite į `public/images/logo/`

## Dabartinė būsena

Dabar svetainė naudoja emoji kaip placeholder'ius. Kai pridėsite nuotraukas:
- Jos automatiškai atsiras vietoj emoji
- Jei nuotraukos nerastos, rodys emoji
- Nereikia keisti kodo!

## Pavyzdžiai

### Produktų nuotraukos (Unsplash):
- Pagalvė: https://unsplash.com/s/photos/travel-pillow
- Gertuvė: https://unsplash.com/s/photos/water-bottle
- Krepšys: https://unsplash.com/s/photos/backpack

### Hero banner (Unsplash):
- https://unsplash.com/s/photos/travel-destination
- https://unsplash.com/s/photos/airplane-view

## Klausimai?

Jei reikia pagalbos su nuotraukomis, pasakykite!

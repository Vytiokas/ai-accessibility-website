import { useState } from 'react'

function PlanningPage() {
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    travelers: 1,
    knowsDestination: null,
    selectedCountry: '',
    selectedCity: ''
  })

  const [showResults, setShowResults] = useState(false)
  const [loading, setLoading] = useState(false)
  const [flights, setFlights] = useState([])
  const [error, setError] = useState(null)

  const countries = [
    { name: 'Ispanija', cities: ['Barselona', 'Madridas', 'Valensija', 'Sevilija'] },
    { name: 'Italija', cities: ['Roma', 'Milanas', 'Venecija', 'Florencija'] },
    { name: 'Prancūzija', cities: ['Paryžius', 'Lionas', 'Marselis', 'Nica'] },
    { name: 'Vokietija', cities: ['Berlynas', 'Miunchenas', 'Hamburgas', 'Kelnas'] },
    { name: 'Graikija', cities: ['Atėnai', 'Salonikiai', 'Kreta', 'Santorinis'] },
    { name: 'Portugalija', cities: ['Lisabona', 'Porto', 'Faro', 'Madeira'] },
    { name: 'Nyderlandai', cities: ['Amsterdamas', 'Roterdamas', 'Haga', 'Utrechtas'] },
    { name: 'Austrija', cities: ['Viena', 'Zalcburgas', 'Insbrukas', 'Gracas'] }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setFlights([])
    
    try {
      // Get airport codes
      const airportCodes = {
        'Vilnius': 'VNO',
        'Barselona': 'BCN',
        'Madridas': 'MAD',
        'Valensija': 'VLC',
        'Sevilija': 'SVQ',
        'Roma': 'FCO',
        'Milanas': 'MXP',
        'Venecija': 'VCE',
        'Florencija': 'FLR',
        'Paryžius': 'CDG',
        'Lionas': 'LYS',
        'Marselis': 'MRS',
        'Nica': 'NCE',
        'Berlynas': 'BER',
        'Miunchenas': 'MUC',
        'Hamburgas': 'HAM',
        'Kelnas': 'CGN',
        'Atėnai': 'ATH',
        'Salonikiai': 'SKG',
        'Kreta': 'HER',
        'Santorinis': 'JTR',
        'Lisabona': 'LIS',
        'Porto': 'OPO',
        'Faro': 'FAO',
        'Madeira': 'FNC',
        'Amsterdamas': 'AMS',
        'Roterdamas': 'RTM',
        'Haga': 'AMS',
        'Utrechtas': 'AMS',
        'Viena': 'VIE',
        'Zalcburgas': 'SZG',
        'Insbrukas': 'INN',
        'Gracas': 'GRZ'
      }

      const origin = 'VNO' // Vilnius
      
      // If knows destination and selected city
      let destination = 'BCN' // Default
      
      if (formData.knowsDestination === 'yes' && formData.selectedCity) {
        destination = airportCodes[formData.selectedCity] || 'BCN'
      } else if (formData.knowsDestination === 'no') {
        // Random popular destination
        const popularDestinations = ['BCN', 'CDG', 'FCO', 'BER', 'AMS', 'LIS', 'ATH', 'VIE']
        destination = popularDestinations[Math.floor(Math.random() * popularDestinations.length)]
      }

      const response = await fetch('http://localhost:3002/api/search-flights', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          origin,
          destination,
          departureDate: formData.startDate,
          returnDate: formData.endDate,
          adults: parseInt(formData.travelers)
        })
      })

      const data = await response.json()
      
      if (data.success) {
        setFlights(data.flights)
        setShowResults(true)
      } else {
        setError(data.error || 'Nepavyko rasti skrydžių')
      }
    } catch (err) {
      console.error('Search error:', err)
      setError('Serveris nepasiekiamas. Paleiskite backend serverį.')
    } finally {
      setLoading(false)
    }
  }

  const selectedCountryData = countries.find(c => c.name === formData.selectedCountry)

  return (
    <div className="planning-page">
      <div className="planning-header">
        <h1>Suplanuokite savo kelionę</h1>
        <p>Užpildykite formą ir mes pasiūlysime geriausius variantus</p>
      </div>

      <div className="planning-container">
        <form onSubmit={handleSubmit} className="planning-form">
          {/* Datos */}
          <div className="form-section">
            <h2>Kelionės datos</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="startDate">
                  Pradžios data *
                </label>
                <input
                  type="date"
                  id="startDate"
                  required
                  value={formData.startDate}
                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  aria-required="true"
                />
              </div>

              <div className="form-group">
                <label htmlFor="endDate">
                  Pabaigos data *
                </label>
                <input
                  type="date"
                  id="endDate"
                  required
                  value={formData.endDate}
                  onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  aria-required="true"
                />
              </div>
            </div>
          </div>

          {/* Keleivių skaičius */}
          <div className="form-section">
            <h2>Keleiviai</h2>
            <div className="form-group">
              <label htmlFor="travelers">
                Kiek žmonių keliaus? *
              </label>
              <input
                type="number"
                id="travelers"
                min="1"
                max="20"
                required
                value={formData.travelers}
                onChange={(e) => setFormData({...formData, travelers: e.target.value})}
                aria-required="true"
              />
            </div>
          </div>

          {/* Ar žino kur nori keliauti */}
          <div className="form-section">
            <h2>Kelionės kryptis</h2>
            <div className="form-group">
              <label>Ar žinote į kokią šalį norite keliauti? *</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input
                    type="radio"
                    name="knowsDestination"
                    value="yes"
                    checked={formData.knowsDestination === 'yes'}
                    onChange={(e) => setFormData({
                      ...formData, 
                      knowsDestination: e.target.value,
                      selectedCountry: '',
                      selectedCity: ''
                    })}
                    required
                  />
                  <span>Taip, žinau</span>
                </label>

                <label className="radio-label">
                  <input
                    type="radio"
                    name="knowsDestination"
                    value="no"
                    checked={formData.knowsDestination === 'no'}
                    onChange={(e) => setFormData({
                      ...formData, 
                      knowsDestination: e.target.value,
                      selectedCountry: '',
                      selectedCity: ''
                    })}
                    required
                  />
                  <span>Ne, noriu pasiūlymų</span>
                </label>
              </div>
            </div>

            {/* Jei žino - rodo šalies pasirinkimą */}
            {formData.knowsDestination === 'yes' && (
              <>
                <div className="form-group">
                  <label htmlFor="country">
                    Pasirinkite šalį *
                  </label>
                  <select
                    id="country"
                    required
                    value={formData.selectedCountry}
                    onChange={(e) => setFormData({
                      ...formData, 
                      selectedCountry: e.target.value,
                      selectedCity: ''
                    })}
                    aria-required="true"
                  >
                    <option value="">-- Pasirinkite šalį --</option>
                    {countries.map(country => (
                      <option key={country.name} value={country.name}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Jei pasirinko šalį - rodo miestų pasirinkimą */}
                {formData.selectedCountry && selectedCountryData && (
                  <div className="form-group">
                    <label htmlFor="city">
                      Pasirinkite miestą (neprivaloma)
                    </label>
                    <select
                      id="city"
                      value={formData.selectedCity}
                      onChange={(e) => setFormData({...formData, selectedCity: e.target.value})}
                    >
                      <option value="">-- Bet kuris miestas --</option>
                      {selectedCountryData.cities.map(city => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </>
            )}
          </div>

          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Ieškoma...' : 'Ieškoti kelionių'}
          </button>
        </form>

        {/* Error */}
        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="loading-message">
            🔍 Ieškoma skrydžių...
          </div>
        )}

        {/* Rezultatai */}
        {showResults && flights.length > 0 && (
          <div className="planning-results">
            <h2>Rasti skrydžiai ({flights.length})</h2>
            <div className="flights-list">
              {flights.slice(0, 5).map((flight, index) => {
                const price = flight.price.total
                const currency = flight.price.currency
                const segments = flight.itineraries[0].segments
                const departure = segments[0].departure
                const arrival = segments[segments.length - 1].arrival
                
                return (
                  <div key={index} className="flight-card">
                    <div className="flight-header">
                      <h3>Skrydis #{index + 1}</h3>
                      <div className="flight-price">
                        {price} {currency}
                      </div>
                    </div>
                    <div className="flight-details">
                      <div className="flight-route">
                        <div>
                          <strong>{departure.iataCode}</strong>
                          <p>{new Date(departure.at).toLocaleString('lt-LT')}</p>
                        </div>
                        <div className="flight-arrow">✈️</div>
                        <div>
                          <strong>{arrival.iataCode}</strong>
                          <p>{new Date(arrival.at).toLocaleString('lt-LT')}</p>
                        </div>
                      </div>
                      <p className="flight-stops">
                        {segments.length === 1 ? 'Tiesioginis' : `${segments.length - 1} sustojimas(-ai)`}
                      </p>
                    </div>
                    <button className="book-button">
                      Užsakyti
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {showResults && flights.length === 0 && !loading && (
          <div className="no-results">
            😔 Skrydžių nerasta. Pabandykite kitas datas arba kryptį.
          </div>
        )}
      </div>
    </div>
  )
}

export default PlanningPage

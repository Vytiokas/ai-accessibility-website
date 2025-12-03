function HomePage({ setCurrentPage }) {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Kelionių planavimas visiems</h1>
          <p className="hero-subtitle">
            Profesionali platforma su AI pagalba ir pilnu prieinamumu neįgaliesiems
          </p>
          <button 
            className="cta-button"
            onClick={() => setCurrentPage('planning')}
            aria-label="Pradėti planuoti kelionę"
          >
            Pradėti planuoti kelionę
          </button>
          <div className="hero-features">
            <div className="feature-card">
              <div className="feature-icon">A11Y</div>
              <h3>Universalus prieinamumas</h3>
              <p>Pilnas WCAG 2.1 AA standartų palaikymas su ekrano skaitytuvais, klaviatūros navigacija ir dideliu kontrastu</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">AI</div>
              <h3>Protingas asistentas</h3>
              <p>Pažangus AI asistentas su natūralios kalbos supratimu ir balso valdymu padės suplanuoti idealią kelionę</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">PRO</div>
              <h3>Profesionalios paslaugos</h3>
              <p>Patikrinti viešbučiai ir paslaugos su detalia prieinamumo informacija visame pasaulyje</p>
            </div>
          </div>
        </div>
      </section>

      <section className="info-section">
        <h2>Kaip tai veikia</h2>
        <p>Trys paprastų žingsniai iki jūsų idealios kelionės</p>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Aprašykite kelionę</h3>
            <p>Naudokite AI asistentą su teksto arba balso įvestimi, kad papasakotumėte apie savo kelionės planus ir poreikius</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Gaukite rekomendacijas</h3>
            <p>Sistema pasiūlys pritaikytus variantus su detalia prieinamumo informacija ir kainomis</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Užsakykite saugiai</h3>
            <p>Patvirtinkite pasirinkimą ir užbaikite užsakymą per saugią mokėjimo sistemą</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage

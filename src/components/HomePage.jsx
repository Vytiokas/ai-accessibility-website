function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-banner">
          <img 
            src="/images/banners/hero-banner.jpg" 
            alt="Kelionės vaizdas"
            className="hero-banner-image"
            onError={(e) => e.target.style.display = 'none'}
          />
        </div>
        <div className="hero-content">
          <h1>Keliauk be ribų</h1>
          <p className="hero-subtitle">
            Kelionių planavimas pritaikytas visiems su AI pagalba
          </p>
          <div className="hero-features">
            <div className="feature-card">
              <span className="feature-icon">♿</span>
              <h3>Pritaikyta neįgaliesiems</h3>
              <p>Pilnas prieinamumas su ekrano skaitytuvais, balso valdymu ir dideliu kontrastu</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🤖</span>
              <h3>AI Asistentas</h3>
              <p>Protingas asistentas padės suplanuoti kelionę ir atsakys į klausimus</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🌍</span>
              <h3>Kelionės visame pasaulyje</h3>
              <p>Suraskite geriausius pasiūlymus ir viešbučius su neįgaliųjų prieiga</p>
            </div>
          </div>
        </div>
      </section>

      <section className="info-section">
        <h2>Kaip tai veikia?</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Papasakokite apie kelionę</h3>
            <p>Naudokite AI asistentą arba balso įvestį</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Gaukite pasiūlymus</h3>
            <p>Pritaikytus jūsų poreikiams ir prieinamumui</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Užsisakykite kelionę</h3>
            <p>Paprastai ir saugiai</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage

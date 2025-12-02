function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>Apie mus</h1>
        <p className="about-subtitle">
          Kuriame kelionių patirtį prieinamą visiems
        </p>
      </section>

      <section className="about-content">
        <div className="about-section">
          <h2>Mūsų misija</h2>
          <p>
            Tikime, kad keliauti turėtų galėti visi, nepriklausomai nuo fizinių ar jutimo 
            apribojimų. Mūsų tikslas - sukurti kelionių planavimo platformą, kuri būtų 
            visiškai prieinama neįgaliesiems žmonėms.
          </p>
        </div>

        <div className="about-section">
          <h2>Ką siūlome</h2>
          <ul className="features-list">
            <li>
              <strong>AI Asistentas:</strong> Protingas pokalbių robotas, kuris supranta 
              natūralią kalbą ir padeda suplanuoti kelionę
            </li>
            <li>
              <strong>Balso valdymas:</strong> Galimybė naudoti svetainę tik balsu - 
              balso įvestis ir balso sintezė
            </li>
            <li>
              <strong>Ekrano skaitytuvų palaikymas:</strong> Pilnas ARIA standartų 
              palaikymas regėjimo negalią turintiems
            </li>
            <li>
              <strong>Didelis kontrastas:</strong> Specialus režimas geresniam matomumui
            </li>
            <li>
              <strong>Klaviatūros navigacija:</strong> Visa svetainė valdoma be pelės
            </li>
            <li>
              <strong>Prieinamumo informacija:</strong> Detali informacija apie viešbučių 
              ir vietų prieinamumą
            </li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Technologijos</h2>
          <p>
            Naudojame naujausias technologijas: React, AI kalbos modelius, Web Speech API, 
            ir laikomės WCAG 2.1 AA prieinamumo standartų.
          </p>
        </div>

        <div className="about-section">
          <h2>Susisiekite</h2>
          <p>
            Turite klausimų ar pasiūlymų? Susisiekite su mumis:
          </p>
          <div className="contact-info">
            <p>📧 Email: info@kelionių-asistentas.lt</p>
            <p>📞 Telefonas: +370 600 00000</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage

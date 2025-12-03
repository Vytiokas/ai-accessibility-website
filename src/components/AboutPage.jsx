function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>Apie TravelAssist</h1>
        <p className="about-subtitle">
          Profesionali kelionių planavimo platforma su universaliu prieinamumu
        </p>
      </section>

      <section className="about-content">
        <div className="about-section">
          <h2>Mūsų misija</h2>
          <p>
            Kuriame profesionalią kelionių planavimo platformą, kuri yra visiškai prieinama 
            visiems žmonėms, nepriklausomai nuo jų fizinių ar jutimo gebėjimų. Tikime, kad 
            technologijos turi padėti įveikti barjerus, o ne juos kurti.
          </p>
        </div>

        <div className="about-section">
          <h2>Funkcijos ir galimybės</h2>
          <ul className="features-list">
            <li>
              <strong>AI Kelionių Asistentas</strong>
              Pažangus dirbtinio intelekto asistentas su natūralios kalbos supratimu, 
              kuris padeda suplanuoti kelionę pagal jūsų poreikius ir pageidavimus.
            </li>
            <li>
              <strong>Balso valdymas</strong>
              Pilnas balso įvesties ir sintezės palaikymas leidžia naudoti platformą 
              be rankų, tik balso komandomis.
            </li>
            <li>
              <strong>Ekrano skaitytuvų palaikymas</strong>
              Pilnas WCAG 2.1 AA standartų laikymasis su ARIA žymėjimu užtikrina 
              sklandų darbą su ekrano skaitytuvais.
            </li>
            <li>
              <strong>Didelio kontrasto režimas</strong>
              Specialus vizualinis režimas asmenims su regėjimo sutrikimais, 
              užtikrinantis maksimalų teksto skaitomumą.
            </li>
            <li>
              <strong>Klaviatūros navigacija</strong>
              Visa platforma valdoma tik klaviatūra be pelės, su aiškiais 
              focus indikatoriais.
            </li>
            <li>
              <strong>Prieinamumo informacija</strong>
              Detali ir patikrinta informacija apie viešbučių, restoranų ir 
              lankytinų vietų prieinamumą.
            </li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Technologijos</h2>
          <p>
            Platforma sukurta naudojant naujausias web technologijas: React, AI kalbos 
            modelius, Web Speech API, ir atitinka WCAG 2.1 AA prieinamumo standartus. 
            Nuolat atnaujiname ir tobuliname sistemą pagal vartotojų atsiliepimus.
          </p>
        </div>

        <div className="about-section">
          <h2>Kontaktai</h2>
          <p>
            Turite klausimų, pasiūlymų ar pastabų? Mielai išklausysime:
          </p>
          <div className="contact-info">
            <p>Email: info@travelassist.lt</p>
            <p>Telefonas: +370 600 00000</p>
            <p>Adresas: Vilnius, Lietuva</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage

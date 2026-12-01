import { Link } from 'react-router-dom'

export default function Privacy() {
  return (
    <section className="section contact-page">
      <div className="container" style={{ maxWidth: 800 }}>
        <h1 className="section-title left">Polityka prywatności</h1>
        <p><em>Treść do uzupełnienia i zatwierdzenia przez administratora danych (GEOSYNT-TRADE Sp. z o.o.) przed publikacją.</em></p>
        <p><Link to="/">← Wróć na stronę główną</Link></p>
      </div>
    </section>
  )
}

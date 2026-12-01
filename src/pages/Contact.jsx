import { useState } from 'react'
import { Link } from 'react-router-dom'
import { company } from '../data/content.js'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    // Tu podłącz wysyłkę (np. Formspree, backend). Na razie tylko potwierdzenie.
    setSent(true)
    e.currentTarget.reset()
  }

  return (
    <section className="section contact-page">
      <div className="container contact-grid">
        <div>
          <p className="kicker">Napisz do nas</p>
          <h1 className="section-title left">Kontakt</h1>
          <p className="contact-block">
            <strong>{company.name}</strong><br />
            {company.street}<br />
            {company.zip} {company.city}
          </p>
          <p className="contact-block">
            Tel. <a href={company.phoneHref}>{company.phone}</a><br />
            E-mail <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <p><Link to="/">← Wróć na stronę główną</Link></p>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <label>Imię i nazwisko
            <input type="text" name="name" required autoComplete="name" />
          </label>
          <label>E-mail
            <input type="email" name="email" required autoComplete="email" />
          </label>
          <label>Telefon
            <input type="tel" name="phone" autoComplete="tel" />
          </label>
          <label>Wiadomość
            <textarea name="message" rows="5" required />
          </label>
          <label className="checkbox">
            <input type="checkbox" name="rodo" required />
            <span>Wyrażam zgodę na kontakt w sprawie zapytania. Zapoznałem(-am) się z <Link to="/polityka-prywatnosci">polityką prywatności</Link>.</span>
          </label>
          <button type="submit" className="btn">Wyślij</button>
          {sent && <p className="form-note">Dziękujemy – wiadomość została wysłana.</p>}
        </form>
      </div>
    </section>
  )
}

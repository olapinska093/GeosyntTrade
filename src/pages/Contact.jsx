import { useState } from 'react'
import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaPhone } from 'react-icons/fa6'
import PageHero from '../components/PageHero.jsx'
import PolandMap from '../components/PolandMap.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { company, contactPeople } from '../data/content.js'
import '../styles/contact.css'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Walidacja własna: komunikaty pod polami zamiast dymków przeglądarki.
function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Podaj imię i nazwisko.'
  if (!values.email.trim()) errors.email = 'Podaj adres e-mail.'
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Podaj poprawny adres e-mail.'
  if (!values.message.trim()) errors.message = 'Napisz wiadomość.'
  if (!values.rodo) errors.rodo = 'Zgoda jest wymagana.'
  return errors
}

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState({})

  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const values = {
      name: data.get('name') || '',
      email: data.get('email') || '',
      message: data.get('message') || '',
      rodo: data.get('rodo') === 'on',
    }
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setSent(false)
      return
    }
    // Tu podłącz wysyłkę (np. Formspree, backend). Na razie tylko potwierdzenie.
    setSent(true)
    form.reset()
  }

  // Po poprawieniu pola błąd znika od razu
  const clearError = (name) => {
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  return (
    <>
      <PageHero
        title="Skontaktuj się z nami"
        subtitle="Masz pytania? Chętnie pomożemy i odpowiemy najszybciej, jak to możliwe."
      >
        <div className="contact-hero-buttons">
          <a className="btn" href={company.phoneHref}>
            <FaPhone aria-hidden="true" /> {company.phone}
          </a>
          <a className="btn" href={`mailto:${company.email}`}>
            <FaEnvelope aria-hidden="true" /> {company.email}
          </a>
        </div>
      </PageHero>

      <section className="section contact-page">
        <div className="container contact-grid">
          <div>
            <SectionHeader kicker="Napisz do nas" title="Dane kontaktowe" />
            <p className="contact-block">
              <strong>{company.name}</strong><br />
              {company.street}<br />
              {company.zip} {company.city}<br />
              NIP: {company.nip}
            </p>

            <dl className="contact-people">
              {contactPeople.map((p) => (
                <div key={p.area} className="contact-person">
                  <dt>{p.area}</dt>
                  <dd>
                    {p.name && <strong>{p.name}</strong>}
                    {p.role && <span>{p.role}</span>}
                    <span>
                      Tel. <a href={p.phoneHref}>{p.phone}</a>
                    </span>
                    <span>
                      <a href={`mailto:${p.email}`}>{p.email}</a>
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="contact-follow">
              <p className="kicker">Bądź z nami na bieżąco</p>
              <div className="socials">
                <a href={company.social.linkedin} aria-label="LinkedIn"><FaLinkedinIn /></a>
                <a href={company.social.instagram} aria-label="Instagram"><FaInstagram /></a>
                <a href={company.social.facebook} aria-label="Facebook"><FaFacebookF /></a>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <h2 className="contact-form-title">Formularz kontaktowy</h2>

            <div className="field">
              <label htmlFor="cf-name">Imię i nazwisko</label>
              <input
                id="cf-name"
                type="text"
                name="name"
                autoComplete="name"
                className={errors.name ? 'is-invalid' : ''}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'cf-name-err' : undefined}
                onChange={() => clearError('name')}
              />
              {errors.name && <p id="cf-name-err" className="field-error">{errors.name}</p>}
            </div>

            <div className="field">
              <label htmlFor="cf-email">E-mail</label>
              <input
                id="cf-email"
                type="email"
                name="email"
                autoComplete="email"
                className={errors.email ? 'is-invalid' : ''}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'cf-email-err' : undefined}
                onChange={() => clearError('email')}
              />
              {errors.email && <p id="cf-email-err" className="field-error">{errors.email}</p>}
            </div>

            <div className="field">
              <label htmlFor="cf-subject">Temat</label>
              <input id="cf-subject" type="text" name="subject" />
            </div>

            <div className="field">
              <label htmlFor="cf-message">Twoja wiadomość</label>
              <textarea
                id="cf-message"
                name="message"
                rows="5"
                className={errors.message ? 'is-invalid' : ''}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'cf-message-err' : undefined}
                onChange={() => clearError('message')}
              />
              {errors.message && <p id="cf-message-err" className="field-error">{errors.message}</p>}
            </div>

            <div className="field">
              <label className="checkbox">
                <input
                  type="checkbox"
                  name="rodo"
                  className="checkbox-input"
                  aria-invalid={!!errors.rodo}
                  aria-describedby={errors.rodo ? 'cf-rodo-err' : undefined}
                  onChange={() => clearError('rodo')}
                />
                <span className="checkbox-box" aria-hidden="true" />
                <span>
                  Wyrażam zgodę na przetwarzanie moich danych osobowych przez firmę GEOSYNT‐TRADE Sp. z o.o., w celu odpowiedzi na zapytanie ofertowe. Podanie danych jest dobrowolne, ale niezbędne do przetworzenia zapytania i realizacji usługi. Pełne informacje o przetwarzaniu danych oraz Twoich prawach znajdziesz w naszej <a href="/polityka-prywatnosci">Polityce Prywatności</a>.
                </span>
              </label>
              {errors.rodo && <p id="cf-rodo-err" className="field-error">{errors.rodo}</p>}
            </div>

            <button type="submit" className="btn">Wyślij</button>
            {sent && <p className="form-note">Dziękujemy – wiadomość została wysłana.</p>}
          </form>
        </div>
      </section>

      <section className="section contact-regions">
        <div className="container">
          <SectionHeader kicker="Nasi przedstawiciele" title="Przedstawiciele w regionach" />
          <p className="contact-regions-intro">
            Wybierz województwo na mapie, aby poznać handlowca lub wykonawcę odpowiedzialnego za Twój region.
          </p>
          <PolandMap />
        </div>
      </section>
    </>
  )
}

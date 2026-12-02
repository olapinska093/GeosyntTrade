import { Link } from 'react-router-dom'
import { ClipboardCheck, Gauge, Layers, Wrench } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import SectionHeader from '../components/SectionHeader.jsx'

const services = [
  {
    icon: Layers,
    title: 'Dobór materiałów i membran',
    text: 'Dobieramy geomembrany, geowłókniny i izolacje termiczne do warunków obiektu oraz wymagań projektu.',
  },
  {
    icon: Wrench,
    title: 'Dobór narzędzi',
    text: 'Podpowiadamy, jaki sprzęt i akcesoria sprawdzą się przy zgrzewaniu i montażu wybranego systemu.',
  },
  {
    icon: ClipboardCheck,
    title: 'Nadzór nad montażem',
    text: 'Kontrolujemy kluczowe procesy, w tym precyzyjne zgrzewanie, tak aby wykonanie było zgodne z projektem.',
  },
  {
    icon: Gauge,
    title: 'Próby szczelności',
    text: 'Przeprowadzamy rygorystyczne próby, które eliminują ryzyko awarii i potwierdzają jakość wykonania.',
  },
]

const steps = [
  { title: 'Analiza projektu', text: 'Poznajemy obiekt, warunki pracy i oczekiwaną trwałość.' },
  { title: 'Dobór systemu', text: 'Wybieramy materiały i rozwiązania, które spełnią wymagania.' },
  { title: 'Nadzór wykonania', text: 'Towarzyszymy ekipie na kluczowych etapach montażu.' },
  { title: 'Próby i odbiór', text: 'Sprawdzamy szczelność i przekazujemy gotową inwestycję.' },
]

export default function Consulting() {
  return (
    <>
      <PageHero
        title="Wykonawstwo"
        subtitle="Od doboru systemu po odbiór: wsparcie techniczne na każdym etapie inwestycji."
      />

      <section className="section consult-intro">
        <div className="container consult-intro-grid">
          <div className="consult-intro-text">
            <SectionHeader kicker="Nasze podejście" title="Fachowe wsparcie" />
            <p>
              Nasze doradztwo techniczne to merytoryczny fundament każdej trwałej inwestycji. Zapewniamy profesjonalny dobór
              materiałów i membran oraz specjalistyczny dobór narzędzi, gwarantując pełną zgodność z wymogami projektu.
            </p>
            <p>
              Nadzorujemy kluczowe procesy montażowe, w tym precyzyjne zgrzewanie, i przeprowadzamy rygorystyczne próby
              szczelności. Działamy kompleksowo, dostarczając wiedzę potrzebną do uzyskania optymalnych parametrów technicznych
              i trwałości konstrukcji szacowanej na dekady.
            </p>
          </div>
          <img className="consult-photo" src="/assets/img/Obraz2.jpg" alt="Kontrola szczelności zgrzewu membrany na hali" />
        </div>
      </section>

      <section className="section section-grey">
        <div className="container">
          <SectionHeader kicker="Co obejmuje wsparcie" title="Nasze usługi" />
          <ul className="consult-cards">
            {services.map(({ icon: Icon, title, text }) => (
              <li key={title} className="consult-card">
                <span className="consult-card-icon" aria-hidden="true">
                  <Icon size={26} strokeWidth={2} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader kicker="Jak pracujemy" title="Etapy współpracy" />
          <ol className="consult-steps">
            {steps.map((step, i) => (
              <li key={step.title} className="consult-step">
                <span className="consult-step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section consult-cta-wrap">
        <div className="container consult-cta">
          <h2>Masz projekt do przemyślenia?</h2>
          <p>Opisz nam obiekt, a doradzimy, jaki system będzie najlepszy.</p>
          <Link className="btn" to="/kontakt">
            Skontaktuj się z nami
          </Link>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import Gallery from '../components/Gallery.jsx'
import PageHero from '../components/PageHero.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { useFetch } from '../lib/useFetch.js'
import '../styles/projects.css'

export default function Projects() {
  const { data: projects } = useFetch('/api/projects')

  return (
    <>
      <PageHero
        title="Realizacje"
        subtitle="Od autostrad po oczka wodne – zobacz, jak wyglądają nasze hydroizolacje i termoizolacje w praktyce."
      />

      <section className="section projects-intro">
        <div className="container projects-intro-grid">
          <SectionHeader kicker="Nasze doświadczenie" title="Sprawdzone rozwiązania" />
          <div className="projects-intro-text">
            <p>
              Realizujemy hydroizolacje dachów płaskich, zbiorników, tuneli, dróg i budowli hydrotechnicznych.
              Każdą inwestycję zaczynamy od analizy podłoża i obciążeń, a dopiero potem dobieramy materiał i technologię.
            </p>
            <p>
              Kliknij zdjęcie, aby je powiększyć i przeczytać opis. Jeśli Twój projekt jest podobny,{' '}
              <Link to="/kontakt">napisz do nas</Link> – doradzimy, jak go zrealizować.
            </p>
          </div>
        </div>
      </section>

      <section className="section projects-gallery">
        <div className="container">
          <Gallery items={projects || []} />
        </div>
      </section>
    </>
  )
}

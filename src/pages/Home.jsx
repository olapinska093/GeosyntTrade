import { Link } from 'react-router-dom'
import Gallery from '../components/Gallery.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { posts } from '../data/content.js'
import { useFetch } from '../lib/useFetch.js'

export default function Home() {
  const { data: projects } = useFetch('/api/projects')

  return (
    <>
      {/* HERO */}
      <section id="start" className="hero">
        <div className="hero-content">
          <p className="hero-kicker">Materiały, którym ufają profesjonaliści</p>
          <span className="hero-rule" aria-hidden="true" />
          <h1 className="hero-title">Hydroizolacje tuneli, dróg, wałów i budowli hydrotechnicznych</h1>
          <a className="btn" href="#oferta">Nasza oferta</a>
        </div>
      </section>

      {/* O FIRMIE */}
      <section id="o-firmie" className="section about">
        <div className="about-grid">
          <div className="about-text">
            <SectionHeader kicker="Partner, któremu możesz zaufać" title="O firmie" />
            <p>Łączymy wieloletnie doświadczenie z najnowocześniejszymi technologiami, by zapewnić trwałe i niezawodne hydroizolacje oraz termoizolacje. Rozumiemy, że szczelność i efektywność energetyczna dachów, stropów czy zbiorników to fundament każdej inwestycji.</p>
            <p>Każde zlecenie traktujemy indywidualnie, zaczynając od dokładnej analizy, by dopasować rozwiązania do specyfiki obiektu. Precyzja, terminowość i dbałość o detale to nasze priorytety, co potwierdzają liczne realizacje.</p>
          </div>
          <img className="about-photo" src="/assets/img/Bez-nazwy-2-kopia.jpg" alt="Dach płaski – izolacja membraną" />
        </div>
      </section>

      {/* OFERTA */}
      <section id="oferta" className="section section-grey">
        <div className="offer-grid">
          <div className="offer-text">
            <SectionHeader kicker="Szeroki zakres rozwiązań" title="Oferta" />
            <p>W GEOSYNT-TRADE oferujemy kompleksowe rozwiązania w zakresie hydroizolacji i termoizolacji. Łączymy innowacyjne technologie z najnowszej generacji materiałami, takimi jak geomembrany i wysokiej jakości geowłókniny, a także efektywne izolacje termiczne.</p>
            <p>Zapewniamy również profesjonalne doradztwo techniczne, pomagając w optymalnym doborze systemów i materiałów, aby każda inwestycja była trwale zabezpieczona i maksymalnie efektywna. Z nami zyskujesz pewność solidnego wykonawstwa i fachowego wsparcia na każdym etapie projektu.</p>
          </div>

          <div className="offer-tile">
            <img src="/assets/img/Bez-nazwy-2-kopia.jpg" alt="" />
            <a className="btn offer-btn" href="/produkty">Produkty</a>
          </div>
          <div className="offer-tile">
            <img src="/assets/img/Bez-nazwy-3-kopia.jpg" alt="" />
            <a className="btn offer-btn" href="/wykonawstwo">Wykonawstwo</a>
          </div>
        </div>
      </section>

      {/* REALIZACJE */}
      <section id="realizacje" className="section">
        <div className="container">
          <SectionHeader kicker="Od autostrady po oczko wodne" title="Realizacje" />
          <p className="text-center muted">Kliknij na zdjęcie, aby je powiększyć i zobaczyć opis.</p>
          <Gallery items={projects || []} />
          <div className="text-center gallery-more">
            <Link className="btn btn-dark" to="/realizacje">Zobacz więcej</Link>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section id="blog" className="section section-grey">
        <div className="container">
          <SectionHeader kicker="Nowości i aktualne wydarzenia" title="Blog" />
          <div className="posts">
            {posts.map((post) => (
              <a key={post.href} className="post" href={post.href}>
                <img src={post.image} alt="" />
                <h3>{post.title}</h3>
                <span className="post-strip" aria-hidden="true">
                  <svg viewBox="0 0 52 16" width="52" height="16">
                    <path pathLength="1" d="M0 8h50M43 1l7 7-7 7" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
          <div className="text-center">
            <a className="btn btn-dark" href="https://geosynt-trade.pl/blog/">Zobacz więcej</a>
          </div>
        </div>
      </section>
    </>
  )
}

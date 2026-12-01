import Gallery from '../components/Gallery.jsx'
import { posts } from '../data/content.js'

export default function Home() {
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
      <section id="o-firmie" className="section">
        <div className="container">
          <header className="section-head">
            <p className="kicker">Partner, któremu możesz zaufać</p>
            <h2 className="section-title">O firmie</h2>
          </header>
          <div className="text-center">
            <p className="lead">Łączymy wieloletnie doświadczenie z najnowocześniejszymi technologiami, by zapewnić trwałe i niezawodne hydroizolacje oraz termoizolacje. Rozumiemy, że szczelność i efektywność energetyczna dachów, stropów czy zbiorników to fundament każdej inwestycji.</p>
            <p className="lead">Każde zlecenie traktujemy indywidualnie, zaczynając od dokładnej analizy, by dopasować rozwiązania do specyfiki obiektu. Precyzja, terminowość i dbałość o detale to nasze priorytety, co potwierdzają liczne realizacje.</p>
          </div>
          <img className="wide-photo" src="/assets/img/O-firmie1-1.jpg" alt="Geosynt Trade – zdjęcie firmy" loading="lazy" />
        </div>
      </section>

      {/* OFERTA */}
      <section id="oferta" className="section section-grey">
        <div className="container">
          <header className="section-head">
            <p className="kicker">Szeroki zakres rozwiązań</p>
            <h2 className="section-title">Oferta</h2>
          </header>
          <div className="text-center">
            <p className="lead">W GEOSYNT-TRADE oferujemy kompleksowe rozwiązania w zakresie hydroizolacji i termoizolacji. Łączymy innowacyjne technologie z najnowszej generacji materiałami, takimi jak geomembrany i wysokiej jakości geowłókniny, a także efektywne izolacje termiczne.</p>
          </div>

          <div className="tiles">
            <a className="tile" href="#oferta">
              <img src="/assets/img/Bez-nazwy-2-kopia.jpg" alt="" loading="lazy" />
              <span className="tile-label">Produkty</span>
            </a>
            <a className="tile" href="/kontakt">
              <img src="/assets/img/Bez-nazwy-3-kopia.jpg" alt="" loading="lazy" />
              <span className="tile-label">Doradztwo</span>
            </a>
          </div>

          <div className="text-center">
            <p className="lead">Zapewniamy również profesjonalne doradztwo techniczne, pomagając w optymalnym doborze systemów i materiałów, aby każda inwestycja była trwale zabezpieczona i maksymalnie efektywna.</p>
          </div>
        </div>
      </section>

      {/* REALIZACJE */}
      <section id="realizacje" className="section">
        <div className="container">
          <header className="section-head">
            <p className="kicker">Od autostrady po oczko wodne</p>
            <h2 className="section-title">Realizacje</h2>
          </header>
          <p className="text-center muted">Kliknij na zdjęcie, aby je powiększyć i zobaczyć opis.</p>
          <Gallery />
        </div>
      </section>

      {/* BLOG */}
      <section id="blog" className="section section-grey">
        <div className="container">
          <header className="section-head">
            <p className="kicker">Nowości i aktualne wydarzenia</p>
            <h2 className="section-title">Blog</h2>
          </header>
          <div className="posts">
            {posts.map((post) => (
              <a key={post.href} className="post" href={post.href}>
                <img src={post.image} alt="" loading="lazy" />
                <h3>{post.title}</h3>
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

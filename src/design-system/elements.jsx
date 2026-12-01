// Rejestr elementów design systemu.
// Nowy element = nowy wpis w tablicy `elements` poniżej. Pojawi się automatycznie
// na stronie /design-system z żywym podglądem i opisem.
//
// Pola:
//   id          – unikalny identyfikator (kebab-case)
//   title       – nazwa wyświetlana
//   group       – grupa (np. 'Przyciski', 'Nagłówki', 'Formularz')
//   classes     – klasy CSS, których używa element (do dokumentacji)
//   description – krótki opis, kiedy go używać
//   render      – funkcja zwracająca podgląd (JSX)

import SectionHeader from '../components/SectionHeader.jsx'
import PageHero from '../components/PageHero.jsx'

export const colors = [
  { name: 'color-dark', hex: '#151b20', use: 'Hero, stopka, pasek cookies' },
  { name: 'color-navy', hex: '#2c2e43', use: 'Nagłówki sekcji, tło formularza' },
  { name: 'color-green', hex: '#6abf4b', use: 'Akcent, obwódki przycisków' },
  { name: 'color-green-line', hex: '#3cb53c', use: 'Linie pod nagłówkami sekcji' },
  { name: 'color-green-hover', hex: '#5aa83f', use: 'Hover, eyebrow, linki' },
  { name: 'color-bg-grey', hex: '#ededed', use: 'Jasnoszare sekcje' },
  { name: 'color-text', hex: '#3a3f4b', use: 'Treść' },
  { name: 'color-muted', hex: '#5b6270', use: 'Tekst pomocniczy' },
]

export const elements = [
  {
    id: 'btn-primary',
    title: 'Przycisk główny',
    group: 'Przyciski',
    classes: '.btn',
    description: 'Obrys zielony, pełne zaokrąglenie. Na ciemnym tle (hero, kontakt). Wypełnia się na hover.',
    render: () => <a className="btn" href="#">Nasza oferta</a>,
  },
  {
    id: 'btn-dark',
    title: 'Przycisk na jasnym tle',
    group: 'Przyciski',
    classes: '.btn .btn-dark',
    description: 'Ten sam kształt, ciemny obrys i tekst. Na jasnych sekcjach (np. „Zobacz więcej”).',
    render: () => <a className="btn btn-dark" href="#">Zobacz więcej</a>,
  },
  {
    id: 'btn-small',
    title: 'Przycisk mały',
    group: 'Przyciski',
    classes: '.btn .btn-small',
    description: 'Mniejsza wersja, np. „Ok” w pasku cookies.',
    render: () => <button type="button" className="btn btn-small">Ok</button>,
  },
  {
    id: 'nav-link',
    title: 'Link w menu',
    group: 'Nawigacja',
    classes: '.main-nav a, .main-nav .nav-cta',
    description: 'Poziome menu na desktopie. Ostatni element (Kontakt) ma obwódkę.',
    render: () => (
      <nav className="main-nav ds-nav" aria-label="Przykład">
        <a href="#">Start</a>
        <a href="#">Oferta</a>
        <a className="nav-cta" href="#">Kontakt</a>
      </nav>
    ),
  },
  {
    id: 'section-heading',
    title: 'Nagłówek sekcji',
    group: 'Nagłówki',
    classes: '.section-head, .kicker, .section-title',
    description: 'Mały podtytuł, duży tytuł wersalikami i zielona linia pod spodem. Wyśrodkowany.',
    render: () => (
      <header className="section-head">
        <p className="kicker">Szeroki zakres rozwiązań</p>
        <h2 className="section-title">Oferta</h2>
      </header>
    ),
  },
  {
    id: 'sec-header',
    title: 'Nagłówek sekcji z linią (SectionHeader)',
    group: 'Nagłówki',
    classes: '.sec-header, .sec-header-kicker, .sec-header-line, .sec-header-title',
    description: 'Reużywalny komponent: podtytuł z zieloną linią w prawo i duży tytuł pod spodem. Użycie: <SectionHeader kicker=… title=… />.',
    render: () => <SectionHeader kicker="Partner, któremu możesz zaufać" title="O firmie" />,
  },
  {
    id: 'page-hero',
    title: 'Baner podstrony (PageHero)',
    group: 'Nagłówki',
    classes: '.page-hero, .page-hero-text, .page-hero-title, .page-hero-sub',
    description: 'Reużywalny baner na górze podstrony: zdjęcie, siatka, zielony pasek i skośny dół. Logo i menu nakładają się na baner. Użycie jako pierwszy element strony: <PageHero title=… subtitle=… />.',
    render: () => <PageHero title="Produkty" subtitle="Geomembrany, geowłókniny, membrany dachowe i systemy izolacji termicznej dla budownictwa lądowego i wodnego." />,
  },
  {
    id: 'lead',
    title: 'Tekst wprowadzający',
    group: 'Typografia',
    classes: '.lead',
    description: 'Większy tekst wyśrodkowany, max 760 px szerokości.',
    render: () => (
      <p className="lead text-center">Łączymy wieloletnie doświadczenie z najnowocześniejszymi technologiami.</p>
    ),
  },
  {
    id: 'tile',
    title: 'Kafelek oferty',
    group: 'Karty',
    classes: '.tiles, .tile, .tile-label',
    description: 'Zdjęcie z etykietą na dole. Używany w siatce 2 kolumny w sekcji Oferta.',
    render: () => (
      <div className="tiles ds-tiles">
        <a className="tile" href="#">
          <img src="/assets/img/Bez-nazwy-2-kopia.jpg" alt="" />
          <span className="tile-label">Produkty</span>
        </a>
      </div>
    ),
  },
  {
    id: 'post-card',
    title: 'Karta wpisu blogowego',
    group: 'Karty',
    classes: '.post, .posts',
    description: 'Zdjęcie 3:2 z tytułem na ciemnym pasku pod spodem.',
    render: () => (
      <div className="posts ds-posts">
        <a className="post" href="#">
          <img src="/assets/img/Wpis-17.png" alt="" />
          <h3>Dach płaski bez błędów – jak zrobić to dobrze?</h3>
        </a>
      </div>
    ),
  },
  {
    id: 'form-input',
    title: 'Pole formularza',
    group: 'Formularz',
    classes: '.contact-form label, .contact-form input',
    description: 'Etykieta nad polem. Na ciemnym tle (sekcja kontaktu).',
    render: () => (
      <div className="contact-form ds-form">
        <label>E-mail<input type="email" placeholder="adres@firma.pl" /></label>
      </div>
    ),
  },
]

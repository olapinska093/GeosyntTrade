// Nagłówek sekcji: podtytuł z zieloną linią biegnącą w prawo (wyśrodkowaną w pionie),
// duży tytuł pod spodem.
// Użycie: <SectionHeader kicker="Partner, któremu możesz zaufać" title="O firmie" />
export default function SectionHeader({ kicker, title, as: Title = 'h2' }) {
  return (
    <header className="sec-header">
      <div className="sec-header-top">
        <p className="sec-header-kicker">{kicker}</p>
        <span className="sec-header-line" aria-hidden="true" />
      </div>
      <Title className="sec-header-title">{title}</Title>
    </header>
  )
}

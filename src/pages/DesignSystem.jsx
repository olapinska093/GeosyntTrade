import { colors, elements } from '../design-system/elements.jsx'

// Grupy w kolejności pojawiania się w rejestrze
const groups = [...new Set(elements.map((el) => el.group))]

export default function DesignSystem() {
  return (
    <section className="section ds">
      <div className="container">
        <p className="kicker">Design system</p>
        <h1 className="section-title left">Elementy strony</h1>
        <p className="muted">Wszystkie elementy, z których składa się strona. Nowe elementy dopisujesz w <code>src/design-system/elements.jsx</code>.</p>

        <h2 className="ds-h2">Kolory</h2>
        <div className="ds-colors">
          {colors.map((c) => (
            <div key={c.name} className="ds-swatch">
              <div className="ds-swatch-chip" style={{ background: `var(--${c.name})` }} />
              <strong>{c.name}</strong>
              <span>{c.hex}</span>
              <span className="muted">{c.use}</span>
            </div>
          ))}
        </div>

        {groups.map((group) => (
          <div key={group}>
            <h2 className="ds-h2">{group}</h2>
            {elements.filter((el) => el.group === group).map((el) => (
              <article key={el.id} className="ds-item">
                <header className="ds-item-head">
                  <h3>{el.title}</h3>
                  <code>{el.classes}</code>
                </header>
                <p className="muted">{el.description}</p>
                <div className="ds-preview">{el.render()}</div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

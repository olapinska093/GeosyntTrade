import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import { productGroups } from '../data/products.js'

export default function Products() {
  const [activeId, setActiveId] = useState(productGroups[0].id)

  // Aktywny przycisk = sekcja, która jest w środku widoku podczas przewijania
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    productGroups.forEach((g) => {
      const el = document.getElementById(g.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <>
      <PageHero
        title="Produkty"
        subtitle="Geomembrany, geowłókniny, membrany dachowe i systemy izolacji termicznej dla budownictwa lądowego i wodnego."
      />

      <nav className="product-jump" aria-label="Kategorie produktów">
        <div className="container product-jump-inner">
          {productGroups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className={`product-jump-link${activeId === group.id ? ' is-active' : ''}`}
              aria-current={activeId === group.id ? 'true' : undefined}
              onClick={() => setActiveId(group.id)}
            >
              {group.title}
            </a>
          ))}
        </div>
      </nav>

      {productGroups.map((group) => (
        <section key={group.id} id={group.id} className="section product-section">
          <div className="container">
            <h2 className="product-group-title">{group.title}</h2>
            <p className="product-group-intro">{group.intro}</p>

            {group.items.map((item, index) => (
              <article key={item.name} className="product-item">
                <div className="product-item-main">
                  <span className="product-index">
                    {String(index + 1).padStart(2, '0')} — {item.material}
                  </span>
                  <h3 className="product-name">{item.name}</h3>
                  <p>{item.text}</p>
                </div>

                <dl className="product-specs">
                  {item.specs.map(([label, value]) => (
                    <div key={label} className="product-spec-row">
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                  <div className="product-spec-row">
                    <dt>Zastosowanie</dt>
                    <dd>
                      <ul>
                        {item.uses.map((use) => (
                          <li key={use}>{use}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container">
          <p className="text-center">
            Nie wiesz, który system wybrać? <Link to="/kontakt">Skontaktuj się z nami</Link>, a doradzimy.
          </p>
        </div>
      </section>
    </>
  )
}

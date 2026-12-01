import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'

const products = [
  { title: 'Geomembrany', text: 'Hydroizolacja budowli ziemnych, zbiorników i kanałów.' },
  { title: 'Geowłókniny', text: 'Separacja, filtracja i ochrona warstw w budownictwie lądowym i wodnym.' },
  { title: 'Membrany dachowe', text: 'Szczelne pokrycia dachów płaskich, do wykonania na zimno lub na gorąco.' },
  { title: 'Izolacje termiczne', text: 'Systemy ocieplenia dachów i przegród o wysokiej efektywności.' },
]

export default function Products() {
  return (
    <>
      <PageHero
        title="Produkty"
        subtitle="Geomembrany, geowłókniny, membrany dachowe i systemy izolacji termicznej dla budownictwa lądowego i wodnego."
      />

      <section className="section">
        <div className="container">
          <div className="products-grid">
            {products.map((p) => (
              <article key={p.title} className="product-card">
                <h2 className="product-title">{p.title}</h2>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
          <p className="text-center">
            Nie wiesz, który system wybrać? <Link to="/kontakt">Skontaktuj się z nami</Link>, a doradzimy.
          </p>
        </div>
      </section>
    </>
  )
}

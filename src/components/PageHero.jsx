// Baner podstrony: zdjęcie w tle, delikatna siatka, zielony pasek przy tytule
// i skośny dolny brzeg. Logo i menu (Header) nakładają się na baner.
// Użycie jako PIERWSZY element strony:
//   <PageHero title="Produkty" subtitle="Geomembrany, geowłókniny..." />
// Opcjonalnie: image="/assets/img/inne-zdjecie.jpg"
export default function PageHero({
  title,
  subtitle,
  image = '/assets/img/95859870_m_normal_none.jpg',
  children,
}) {
  return (
    <section className="page-hero" style={{ '--page-hero-img': `url("${image}")` }}>
      <div className="page-hero-content">
        <div className="page-hero-text">
          <h1 className="page-hero-title">{title}</h1>
          {subtitle && <p className="page-hero-sub">{subtitle}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}

import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import { blogCategories, formatDate } from '../data/blog.js'
import { useFetch } from '../lib/useFetch.js'
import '../styles/blog.css'

export default function Blog() {
  const { data, loading, error } = useFetch('/api/posts')
  const posts = useMemo(() => data || [], [data])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Wszystkie')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((p) => {
      const matchesCategory = category === 'Wszystkie' || p.category === category
      const matchesQuery = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  }, [posts, query, category])

  const [featured, ...rest] = filtered

  return (
    <>
      <PageHero
        title="Blog"
        subtitle="Baza wiedzy o geosyntetykach, izolacjach i dachach płaskich – praktyczne poradniki z budów."
      />

      <section className="section blog-page">
        <div className="container">
          <div className="blog-toolbar">
            <div className="blog-chips" role="tablist" aria-label="Kategorie">
              {['Wszystkie', ...blogCategories].map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={category === c}
                  className={`blog-chip${category === c ? ' is-active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="blog-search">
              <span className="sr-only">Szukaj w blogu</span>
              <input
                type="search"
                placeholder="Szukaj w blogu…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>

          {loading && <p className="blog-empty">Ładowanie artykułów…</p>}
          {error && <p className="blog-empty">Nie udało się pobrać artykułów. Spróbuj odświeżyć stronę.</p>}
          {!loading && !error && filtered.length === 0 && (
            <p className="blog-empty">Brak artykułów spełniających kryteria. Spróbuj innej frazy lub kategorii.</p>
          )}

          {featured && (
            <Link to={`/blog/${featured.slug}`} className="blog-featured">
              <div className="blog-featured-image" style={{ backgroundImage: `url("${featured.image}")` }} />
              <div className="blog-featured-body">
                <BlogMeta post={featured} />
                <h2 className="blog-featured-title">{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <span className="blog-readmore">Czytaj artykuł →</span>
              </div>
            </Link>
          )}

          {rest.length > 0 && (
            <div className="blog-grid">
              {rest.map((post) => (
                <article key={post.slug} className="blog-card">
                  <Link to={`/blog/${post.slug}`} className="blog-card-image" style={{ backgroundImage: `url("${post.image}")` }} aria-label={post.title} />
                  <div className="blog-card-body">
                    <BlogMeta post={post} />
                    <h3 className="blog-card-title">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p>{post.excerpt}</p>
                    <Link to={`/blog/${post.slug}`} className="blog-readmore">Czytaj dalej →</Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export function BlogMeta({ post }) {
  return (
    <p className="blog-meta">
      <span className="blog-tag">{post.category}</span>
      <span>{formatDate(post.date)}</span>
      <span>{post.readTime} min czytania</span>
    </p>
  )
}

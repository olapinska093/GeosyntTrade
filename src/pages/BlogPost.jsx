import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import { formatDate } from '../data/blog.js'
import { useFetch } from '../lib/useFetch.js'
import { BlogMeta } from './Blog.jsx'
import '../styles/blog.css'

export default function BlogPost() {
  const { slug } = useParams()
  const { data: post, loading, error } = useFetch(`/api/posts/${encodeURIComponent(slug)}`)
  const { data: all } = useFetch('/api/posts')

  if (loading) {
    return (
      <section className="section blog-page">
        <div className="container"><p>Ładowanie artykułu…</p></div>
      </section>
    )
  }

  if (error || !post) {
    return (
      <section className="section blog-page">
        <div className="container">
          <h1 className="section-title left">Nie znaleziono artykułu</h1>
          <p><Link to="/blog">← Wróć do bloga</Link></p>
        </div>
      </section>
    )
  }

  const others = (all || []).filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <PageHero
        title={post.title}
        subtitle={`${post.category} · ${formatDate(post.date)} · ${post.readTime} min czytania`}
        image={post.image || undefined}
      />

      <section className="section blog-page">
        <div className="container blog-post-grid">
          <article className="blog-article">
            <nav className="blog-breadcrumb" aria-label="Ścieżka">
              <Link to="/blog">Blog</Link> <span aria-hidden="true">/</span> <span>{post.category}</span>
            </nav>

            <BlogMeta post={post} />

            {post.body.map((block, i) => {
              if (block.type === 'h2') return <h2 key={i} className="blog-h2">{block.text}</h2>
              if (block.type === 'ul')
                return (
                  <ul key={i} className="blog-list">
                    {block.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )
              if (block.type === 'quote') return <blockquote key={i} className="blog-quote">{block.text}</blockquote>
              if (block.type === 'image')
                return (
                  <figure key={i} className="blog-figure">
                    <img src={block.url} alt={block.caption || ''} loading="lazy" />
                    {block.caption && <figcaption>{block.caption}</figcaption>}
                  </figure>
                )
              return <p key={i} className="blog-lead">{block.text}</p>
            })}

            <p className="blog-back"><Link to="/blog">← Wszystkie artykuły</Link></p>
          </article>

          <aside className="blog-aside">
            <div className="blog-cta">
              <p className="blog-cta-kicker">Masz pytanie?</p>
              <h2>Doradzimy przy Twojej inwestycji</h2>
              <p>Opisz projekt, a nasi specjaliści podpowiedzą najlepsze rozwiązanie.</p>
              <Link to="/kontakt" className="btn">Skontaktuj się z nami</Link>
            </div>

            {others.length > 0 && (
              <div className="blog-related">
                <h2 className="blog-related-title">Inne artykuły</h2>
                <ul>
                  {others.map((p) => (
                    <li key={p.slug}>
                      <Link to={`/blog/${p.slug}`}>{p.title}</Link>
                      <span>{formatDate(p.date)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  )
}

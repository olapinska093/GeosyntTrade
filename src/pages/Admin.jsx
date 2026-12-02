import { useEffect, useState } from 'react'
import { api, uploadImage } from '../lib/api.js'
import { blogCategories } from '../data/blog.js'
import { voivodeships } from '../data/poland-map.js'
import BlockEditor, { blocksFromBody, blocksToBody } from '../components/BlockEditor.jsx'
import '../styles/admin.css'

const RATIOS = ['4 / 3', '3 / 4', '1 / 1', '4 / 5']
const ROLES = ['Handlowiec', 'Wykonawca']

const today = () => new Date().toISOString().slice(0, 10)

// ---------- Logowanie ----------
function Login({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await api('POST', '/api/login', { password })
      onLogin()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="admin-login">
      <form className="admin-card admin-login-form" onSubmit={submit}>
        <p className="admin-kicker">GEOSYNT-TRADE</p>
        <h1>Panel administratora</h1>
        <label>
          Hasło
          <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {error && <p className="admin-error">{error}</p>}
        <button type="submit" className="admin-btn" disabled={busy}>{busy ? 'Logowanie…' : 'Zaloguj'}</button>
      </form>
    </div>
  )
}

// ---------- Pole zdjęcia ----------
function ImageField({ value, onChange }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const pick = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true)
    setError('')
    try {
      onChange(await uploadImage(file))
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
      e.target.value = ''
    }
  }

  return (
    <div className="admin-image-field">
      {value && <img src={value} alt="" className="admin-thumb" />}
      <div>
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} disabled={busy} />
        {busy && <span className="admin-muted"> Wgrywanie…</span>}
        {error && <p className="admin-error">{error}</p>}
        {value && <p className="admin-muted">{value}</p>}
      </div>
    </div>
  )
}

// ---------- Blog ----------
const emptyPost = { title: '', slug: '', excerpt: '', category: blogCategories[0], date: today(), readTime: 5, image: '', blocks: [] }

function BlogAdmin() {
  const [posts, setPosts] = useState(null)
  const [editing, setEditing] = useState(null) // null = lista, 'new' lub slug
  const [form, setForm] = useState(emptyPost)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState('')

  const load = () => api('GET', '/api/posts').then(setPosts).catch((e) => setError(e.message))
  useEffect(() => { load() }, [])

  const startNew = () => {
    setForm({ ...emptyPost, date: today() })
    setError('')
    setSaved('')
    setEditing('new')
  }

  const startEdit = (p) => {
    setForm({ ...p, blocks: blocksFromBody(p.body) })
    setError('')
    setSaved('')
    setEditing(p.slug)
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const save = async (e) => {
    e.preventDefault()
    setError('')
    setSaved('')
    const payload = {
      title: form.title,
      slug: editing === 'new' ? form.slug : undefined,
      excerpt: form.excerpt,
      category: form.category,
      date: form.date,
      readTime: Number(form.readTime),
      image: form.image,
      body: blocksToBody(form.blocks),
    }
    try {
      if (editing === 'new') {
        const res = await api('POST', '/api/posts', payload)
        setEditing(res.slug)
        setForm({ ...form, slug: res.slug })
      } else {
        await api('PUT', `/api/posts/${editing}`, payload)
      }
      setSaved('Zapisano.')
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  const remove = async (p) => {
    if (!confirm(`Usunąć artykuł „${p.title}”? Tej operacji nie można cofnąć.`)) return
    try {
      await api('DELETE', `/api/posts/${p.slug}`)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  if (editing) {
    return (
      <form className="admin-card" onSubmit={save}>
        <div className="admin-row-head">
          <h2>{editing === 'new' ? 'Nowy artykuł' : 'Edycja artykułu'}</h2>
          <button type="button" className="admin-btn admin-btn-ghost" onClick={() => setEditing(null)}>← Wróć do listy</button>
        </div>

        <label>Tytuł<input value={form.title} onChange={set('title')} required /></label>
        {editing === 'new' && (
          <label>Adres (slug) – zostaw puste, aby wygenerować z tytułu
            <input value={form.slug} onChange={set('slug')} placeholder="np. dach-plaski-bez-bledow" />
          </label>
        )}
        <label>Zajawka<textarea rows="3" value={form.excerpt} onChange={set('excerpt')} /></label>
        <div className="admin-grid-3">
          <label>Kategoria
            <select value={form.category} onChange={set('category')}>
              {blogCategories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label>Data<input type="date" value={form.date} onChange={set('date')} /></label>
          <label>Czas czytania (min)<input type="number" min="1" max="120" value={form.readTime} onChange={set('readTime')} /></label>
        </div>
        <label>Zdjęcie główne</label>
        <ImageField value={form.image} onChange={(url) => setForm({ ...form, image: url })} />

        <h3 className="admin-subhead">Treść artykułu</h3>
        <BlockEditor blocks={form.blocks} onChange={(blocks) => setForm({ ...form, blocks })} />

        {error && <p className="admin-error">{error}</p>}
        {saved && <p className="admin-success">{saved}</p>}
        <div className="admin-actions">
          <button type="submit" className="admin-btn">Zapisz</button>
          {editing !== 'new' && <a className="admin-btn admin-btn-ghost" href={`/blog/${editing}`} target="_blank" rel="noreferrer">Podgląd na stronie ↗</a>}
        </div>
      </form>
    )
  }

  return (
    <div className="admin-card">
      <div className="admin-row-head">
        <h2>Blog</h2>
        <button type="button" className="admin-btn" onClick={startNew}>+ Nowy artykuł</button>
      </div>
      {error && <p className="admin-error">{error}</p>}
      {posts === null && !error && <p className="admin-muted">Ładowanie…</p>}
      {posts && (
        <table className="admin-table">
          <thead><tr><th>Tytuł</th><th>Kategoria</th><th>Data</th><th /></tr></thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.slug}>
                <td>{p.title}</td>
                <td>{p.category}</td>
                <td>{p.date}</td>
                <td className="admin-actions-cell">
                  <button type="button" className="admin-link" onClick={() => startEdit(p)}>Edytuj</button>
                  <button type="button" className="admin-link admin-danger" onClick={() => remove(p)}>Usuń</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

// ---------- Realizacje (galeria) ----------
const emptyProject = { title: '', caption: '', image: '', ratio: '1 / 1' }

function ProjectsAdmin() {
  const [items, setItems] = useState(null)
  const [editing, setEditing] = useState(null) // null | 'new' | id
  const [form, setForm] = useState(emptyProject)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState('')

  const load = () => api('GET', '/api/projects').then(setItems).catch((e) => setError(e.message))
  useEffect(() => { load() }, [])

  const startNew = () => { setForm(emptyProject); setError(''); setSaved(''); setEditing('new') }
  const startEdit = (p) => { setForm({ title: p.title, caption: p.caption, image: p.image, ratio: p.ratio }); setError(''); setSaved(''); setEditing(p.id) }
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const save = async (e) => {
    e.preventDefault()
    setError('')
    setSaved('')
    try {
      if (editing === 'new') {
        await api('POST', '/api/projects', form)
        setEditing(null)
      } else {
        await api('PUT', `/api/projects/${editing}`, form)
        setSaved('Zapisano.')
      }
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  const remove = async (p) => {
    if (!confirm(`Usunąć realizację „${p.title}”?`)) return
    try {
      await api('DELETE', `/api/projects/${p.id}`)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  if (editing) {
    return (
      <form className="admin-card" onSubmit={save}>
        <div className="admin-row-head">
          <h2>{editing === 'new' ? 'Nowa realizacja' : 'Edycja realizacji'}</h2>
          <button type="button" className="admin-btn admin-btn-ghost" onClick={() => setEditing(null)}>← Wróć do listy</button>
        </div>
        <label>Tytuł (napis na zdjęciu)<input value={form.title} onChange={set('title')} required /></label>
        <label>Opis (w podglądzie)<textarea rows="4" value={form.caption} onChange={set('caption')} /></label>
        <label>Zdjęcie</label>
        <ImageField value={form.image} onChange={(url) => setForm({ ...form, image: url })} />
        <label>Proporcje kadru
          <select value={form.ratio} onChange={set('ratio')}>
            {RATIOS.map((r) => <option key={r}>{r}</option>)}
          </select>
        </label>
        {error && <p className="admin-error">{error}</p>}
        {saved && <p className="admin-success">{saved}</p>}
        <div className="admin-actions">
          <button type="submit" className="admin-btn" disabled={!form.image}>Zapisz</button>
          {!form.image && <span className="admin-muted">Najpierw dodaj zdjęcie.</span>}
        </div>
      </form>
    )
  }

  return (
    <div className="admin-card">
      <div className="admin-row-head">
        <h2>Realizacje</h2>
        <button type="button" className="admin-btn" onClick={startNew}>+ Nowa realizacja</button>
      </div>
      {error && <p className="admin-error">{error}</p>}
      {items === null && !error && <p className="admin-muted">Ładowanie…</p>}
      {items && (
        <table className="admin-table">
          <thead><tr><th>Zdjęcie</th><th>Tytuł</th><th /></tr></thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id}>
                <td><img src={p.image} alt="" className="admin-thumb" /></td>
                <td>{p.title}</td>
                <td className="admin-actions-cell">
                  <button type="button" className="admin-link" onClick={() => startEdit(p)}>Edytuj</button>
                  <button type="button" className="admin-link admin-danger" onClick={() => remove(p)}>Usuń</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

// ---------- Mapa: przedstawiciele ----------
function RegionsAdmin() {
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')
  const [activeId, setActiveId] = useState(null)
  const [draft, setDraft] = useState(null) // kopia edytowanego województwa (formularz w dymku)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    api('GET', '/api/regions').then(setRows).catch((e) => setError(e.message))
  }, [])

  const active = voivodeships.find((v) => v.id === activeId)

  const pick = (id) => {
    const row = rows.find((r) => r.id === id)
    setActiveId(id)
    setDraft({ ...row })
    setMsg('')
  }

  const close = () => {
    setActiveId(null)
    setDraft(null)
    setMsg('')
  }

  const set = (k) => (e) => setDraft({ ...draft, [k]: e.target.value })

  const save = async (e) => {
    e.preventDefault()
    setBusy(true)
    setMsg('')
    try {
      await api('PUT', `/api/regions/${draft.id}`, {
        role: draft.role,
        person: draft.person,
        phone: draft.phone,
        email: draft.email,
      })
      setRows(rows.map((r) => (r.id === draft.id ? draft : r)))
      setMsg('Zapisano.')
    } catch (err) {
      setMsg(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="admin-card">
      <div className="admin-row-head">
        <h2>Mapa – przedstawiciele</h2>
      </div>
      <p className="admin-muted">
        Kliknij województwo, aby edytować przypisanego handlowca lub wykonawcę. Puste pole telefonu lub e-maila pokazuje na stronie dane biura.
      </p>
      {error && <p className="admin-error">{error}</p>}
      {rows === null && !error && <p className="admin-muted">Ładowanie…</p>}

      {rows && (
        <div className="admin-map-layout">
          <div className="admin-map-wrap">
            <svg className="poland-map admin-map" viewBox="0 0 645 610" role="group" aria-label="Mapa województw">
              {voivodeships.map((v) => (
                <path
                  key={v.id}
                  d={v.d}
                  className={`voivodeship${activeId === v.id ? ' is-active' : ''}`}
                  tabIndex={0}
                  role="button"
                  aria-label={v.name}
                  onClick={() => pick(v.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      pick(v.id)
                    }
                  }}
                />
              ))}
            </svg>
          </div>

          {draft && active ? (
            <form className="admin-bubble" onSubmit={save}>
              <div className="admin-bubble-head">
                <strong>{active.name}</strong>
                <button type="button" className="admin-link" aria-label="Zamknij" onClick={close}>×</button>
              </div>
              <label>Rola
                <select value={draft.role} onChange={set('role')}>
                  {ROLES.map((x) => <option key={x}>{x}</option>)}
                </select>
              </label>
              <label>Imię i nazwisko<input value={draft.person} onChange={set('person')} required /></label>
              <label>Telefon<input value={draft.phone} onChange={set('phone')} required /></label>
              <label>E-mail<input type="email" value={draft.email} onChange={set('email')} /></label>
              <div className="admin-actions">
                <button type="submit" className="admin-btn" disabled={busy}>{busy ? 'Zapisywanie…' : 'Zapisz'}</button>
                {msg && <span className={msg === 'Zapisano.' ? 'admin-success' : 'admin-error'}>{msg}</span>}
              </div>
            </form>
          ) : (
            <p className="admin-muted admin-map-hint">Wybierz województwo na mapie.</p>
          )}
        </div>
      )}
    </div>
  )
}

// ---------- Strona panelu ----------
const TABS = [
  { id: 'blog', label: 'Blog', View: BlogAdmin },
  { id: 'projects', label: 'Realizacje', View: ProjectsAdmin },
  { id: 'regions', label: 'Mapa', View: RegionsAdmin },
]

export default function Admin() {
  const [authed, setAuthed] = useState(null)
  const [tab, setTab] = useState('blog')

  useEffect(() => {
    api('GET', '/api/session').then((d) => setAuthed(d.authed)).catch(() => setAuthed(false))
  }, [])

  const logout = async () => {
    await api('POST', '/api/logout').catch(() => {})
    setAuthed(false)
  }

  if (authed === null) return <div className="admin-login"><p className="admin-muted">Ładowanie…</p></div>
  if (!authed) return <Login onLogin={() => setAuthed(true)} />

  const Current = TABS.find((t) => t.id === tab).View

  return (
    <div className="admin">
      <header className="admin-top">
        <div>
          <p className="admin-kicker">GEOSYNT-TRADE</p>
          <strong>Panel administratora</strong>
        </div>
        <div className="admin-top-actions">
          <a href="/" className="admin-link" target="_blank" rel="noreferrer">Otwórz stronę ↗</a>
          <button type="button" className="admin-btn admin-btn-ghost" onClick={logout}>Wyloguj</button>
        </div>
      </header>
      <nav className="admin-tabs" aria-label="Sekcje">
        {TABS.map((t) => (
          <button key={t.id} type="button" className={`admin-tab${tab === t.id ? ' is-active' : ''}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>
      <main className="admin-main">
        <Current key={tab} />
      </main>
    </div>
  )
}

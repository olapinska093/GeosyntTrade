// Serwer: strona (pliki z dist) + API + panel admina (/geosynt-admin).
// Wymagane zmienne środowiskowe: ADMIN_PASSWORD. Opcjonalne: PORT, DATA_DIR, DIST_DIR.
import express from 'express'
import multer from 'multer'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { openDb, postRow } from './db.js'
import { verifyPassword } from './password.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PORT = Number(process.env.PORT || 3001)
const DATA_DIR = process.env.DATA_DIR || path.join(root, 'data')
const DIST_DIR = process.env.DIST_DIR || path.join(root, 'dist')
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads')
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH
const COOKIE_SECURE = process.env.NODE_ENV === 'production' // ciasteczko tylko przez HTTPS (localhost w Chrome/Firefox też działa)

if (!ADMIN_PASSWORD_HASH || !ADMIN_PASSWORD_HASH.startsWith('scrypt:')) {
  console.error('Brak ADMIN_PASSWORD_HASH. Wygeneruj go poleceniem: node server/hash-password.js')
  process.exit(1)
}

fs.mkdirSync(UPLOAD_DIR, { recursive: true })
const db = openDb(DATA_DIR)
const app = express()
app.disable('x-powered-by')
app.use(express.json({ limit: '1mb' }))

// Nagłówki bezpieczeństwa; odpowiedzi API nie są cache'owane
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  if (req.path.startsWith('/api/') || req.path.startsWith('/geosynt-admin')) res.setHeader('Cache-Control', 'no-store')
  next()
})

// ---------- Logowanie ----------
const SESSION_MS = 12 * 60 * 60 * 1000
const sessions = new Map() // token -> wygaśnięcie
const attempts = new Map() // IP -> { count, since }

const cookieFlags = () => `Path=/; HttpOnly; SameSite=Strict${COOKIE_SECURE ? '; Secure' : ''}`

function readCookie(req, name) {
  const raw = req.headers.cookie || ''
  for (const part of raw.split(';')) {
    const [k, ...v] = part.trim().split('=')
    if (k === name) return decodeURIComponent(v.join('='))
  }
  return null
}

function isAuthed(req) {
  const token = readCookie(req, 'gs_admin')
  const exp = token && sessions.get(token)
  if (!exp) return false
  if (exp < Date.now()) {
    sessions.delete(token)
    return false
  }
  return true
}

function requireAuth(req, res, next) {
  if (isAuthed(req)) return next()
  res.status(401).json({ error: 'Wymagane logowanie.' })
}

app.post('/api/login', async (req, res, next) => {
  try {
    const ip = req.ip
    const now = Date.now()
    const a = attempts.get(ip) || { count: 0, since: now }
    if (now - a.since > 15 * 60 * 1000) {
      a.count = 0
      a.since = now
    }
    if (a.count >= 5) return res.status(429).json({ error: 'Zbyt wiele prób. Spróbuj za 15 minut.' })

    if (typeof req.body?.password !== 'string' || !(await verifyPassword(req.body.password, ADMIN_PASSWORD_HASH))) {
      a.count += 1
      attempts.set(ip, a)
      return res.status(401).json({ error: 'Nieprawidłowe hasło.' })
    }
    attempts.delete(ip)
    const token = crypto.randomBytes(32).toString('hex')
    sessions.set(token, now + SESSION_MS)
    res.setHeader('Set-Cookie', `gs_admin=${token}; ${cookieFlags()}; Max-Age=${SESSION_MS / 1000}`)
    res.json({ ok: true })
  } catch (err) {
    next(err)
  }
})

app.post('/api/logout', (req, res) => {
  const token = readCookie(req, 'gs_admin')
  if (token) sessions.delete(token)
  res.setHeader('Set-Cookie', `gs_admin=; ${cookieFlags()}; Max-Age=0`)
  res.json({ ok: true })
})

app.get('/api/session', (req, res) => res.json({ authed: isAuthed(req) }))

// ---------- Upload zdjęć ----------
const ALLOWED = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' }
const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOAD_DIR,
    filename: (_req, file, cb) => cb(null, crypto.randomBytes(12).toString('hex') + (ALLOWED[file.mimetype] || '')),
  }),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => cb(null, Boolean(ALLOWED[file.mimetype])),
})

app.post('/api/upload', requireAuth, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Nieprawidłowy plik (dozwolone: JPG, PNG, WEBP, do 8 MB).' })
  res.json({ url: `/uploads/${req.file.filename}` })
})
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '30d' }))

// ---------- Wpisy bloga ----------
const str = (v, max = 5000) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const slugify = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 120)

function postFromBody(b) {
  return {
    title: str(b.title, 200),
    excerpt: str(b.excerpt, 600),
    category: str(b.category, 60),
    date: /^\d{4}-\d{2}-\d{2}$/.test(b.date) ? b.date : new Date().toISOString().slice(0, 10),
    readTime: Math.max(1, Math.min(120, Number(b.readTime) || 5)),
    image: str(b.image, 300),
    body: Array.isArray(b.body)
      ? b.body
          .filter((x) => x && ['p', 'h2', 'ul', 'quote', 'image'].includes(x.type))
          .map((x) => {
            if (x.type === 'ul') return { type: 'ul', items: (x.items || []).map((i) => str(i, 500)).filter(Boolean) }
            if (x.type === 'image') return { type: 'image', url: str(x.url, 300), caption: str(x.caption, 300) }
            return { type: x.type, text: str(x.text, 5000) }
          })
          // puste bloki (bez tekstu, listy lub zdjęcia) nie trafiają do bazy
          .filter((x) => (x.type === 'ul' ? x.items.length > 0 : x.type === 'image' ? Boolean(x.url) : Boolean(x.text)))
      : [],
  }
}

app.get('/api/posts', (_req, res) => {
  res.json(db.prepare('SELECT * FROM posts ORDER BY date DESC, title').all().map(postRow))
})

app.get('/api/posts/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM posts WHERE slug = ?').get(req.params.slug)
  if (!row) return res.status(404).json({ error: 'Nie znaleziono artykułu.' })
  res.json(postRow(row))
})

app.post('/api/posts', requireAuth, (req, res) => {
  const p = postFromBody(req.body || {})
  if (!p.title) return res.status(400).json({ error: 'Podaj tytuł.' })
  const slug = str(req.body.slug, 120) ? slugify(req.body.slug) : slugify(p.title)
  if (!slug) return res.status(400).json({ error: 'Nie udało się utworzyć adresu z tytułu.' })
  if (db.prepare('SELECT 1 FROM posts WHERE slug = ?').get(slug)) return res.status(409).json({ error: 'Wpis o takim adresie już istnieje.' })
  db.prepare('INSERT INTO posts (slug, title, excerpt, category, date, read_time, image, body) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .run(slug, p.title, p.excerpt, p.category, p.date, p.readTime, p.image, JSON.stringify(p.body))
  res.status(201).json({ slug })
})

app.put('/api/posts/:slug', requireAuth, (req, res) => {
  const p = postFromBody(req.body || {})
  if (!p.title) return res.status(400).json({ error: 'Podaj tytuł.' })
  const r = db.prepare('UPDATE posts SET title=?, excerpt=?, category=?, date=?, read_time=?, image=?, body=? WHERE slug=?')
    .run(p.title, p.excerpt, p.category, p.date, p.readTime, p.image, JSON.stringify(p.body), req.params.slug)
  if (!r.changes) return res.status(404).json({ error: 'Nie znaleziono artykułu.' })
  res.json({ slug: req.params.slug })
})

app.delete('/api/posts/:slug', requireAuth, (req, res) => {
  db.prepare('DELETE FROM posts WHERE slug = ?').run(req.params.slug)
  res.json({ ok: true })
})

// ---------- Realizacje (galeria) ----------
const projectOut = (r) => ({ id: r.id, label: r.title, title: r.title, caption: r.caption, image: r.image, ratio: r.ratio })
const projectFromBody = (b) => ({
  title: str(b.title, 200),
  caption: str(b.caption, 1000),
  image: str(b.image, 300),
  ratio: ['4 / 3', '3 / 4', '1 / 1', '4 / 5'].includes(b.ratio) ? b.ratio : '1 / 1',
})

app.get('/api/projects', (_req, res) => {
  res.json(db.prepare('SELECT * FROM projects ORDER BY position, id').all().map(projectOut))
})

app.post('/api/projects', requireAuth, (req, res) => {
  const p = projectFromBody(req.body || {})
  if (!p.title || !p.image) return res.status(400).json({ error: 'Podaj tytuł i zdjęcie.' })
  const pos = db.prepare('SELECT COALESCE(MAX(position), -1) + 1 AS n FROM projects').get().n
  const r = db.prepare('INSERT INTO projects (position, title, caption, image, ratio) VALUES (?, ?, ?, ?, ?)')
    .run(pos, p.title, p.caption, p.image, p.ratio)
  res.status(201).json({ id: Number(r.lastInsertRowid) })
})

app.put('/api/projects/:id', requireAuth, (req, res) => {
  const p = projectFromBody(req.body || {})
  if (!p.title || !p.image) return res.status(400).json({ error: 'Podaj tytuł i zdjęcie.' })
  const r = db.prepare('UPDATE projects SET title=?, caption=?, image=?, ratio=? WHERE id=?')
    .run(p.title, p.caption, p.image, p.ratio, Number(req.params.id))
  if (!r.changes) return res.status(404).json({ error: 'Nie znaleziono realizacji.' })
  res.json({ ok: true })
})

app.delete('/api/projects/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM projects WHERE id = ?').run(Number(req.params.id))
  res.json({ ok: true })
})

// ---------- Mapa: przedstawiciele województw ----------
app.get('/api/regions', (_req, res) => {
  res.json(db.prepare('SELECT * FROM regions ORDER BY name').all())
})

app.put('/api/regions/:id', requireAuth, (req, res) => {
  const b = req.body || {}
  const role = b.role === 'Wykonawca' ? 'Wykonawca' : 'Handlowiec'
  const person = str(b.person, 120)
  const phone = str(b.phone, 40)
  if (!person || !phone) return res.status(400).json({ error: 'Imię i nazwisko oraz telefon są wymagane.' })
  const r = db.prepare('UPDATE regions SET role=?, person=?, phone=?, email=? WHERE id=?')
    .run(role, person, phone, str(b.email, 120), req.params.id)
  if (!r.changes) return res.status(404).json({ error: 'Nie znaleziono województwa.' })
  res.json({ ok: true })
})

// ---------- Strona i panel ----------
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR, { index: false }))
  app.get(/^\/(?!api\/|uploads\/).*/, (_req, res) => res.sendFile(path.join(DIST_DIR, 'index.html')))
} else {
  console.warn(`Brak ${DIST_DIR} – uruchom "npm run build" albo używaj trybu deweloperskiego (Vite + proxy /api).`)
}

app.use((err, _req, res, _next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Nieprawidłowe dane.' })
  console.error(err)
  res.status(500).json({ error: 'Błąd serwera.' })
})

app.listen(PORT, () => console.log(`Serwer działa na http://localhost:${PORT}`))

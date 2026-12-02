// Baza SQLite (wbudowany moduł node:sqlite). Plik: <DATA_DIR>/geosynt.db
// Przy pierwszym uruchomieniu baza jest wypełniana przykładowymi danymi z src/data.
import { DatabaseSync } from 'node:sqlite'
import fs from 'node:fs'
import path from 'node:path'
import { getPosts } from '../src/data/blog.js'
import { gallery } from '../src/data/content.js'
import { regionalContacts } from '../src/data/regions.js'
import { voivodeships } from '../src/data/poland-map.js'

export function openDb(dataDir) {
  fs.mkdirSync(dataDir, { recursive: true })
  const db = new DatabaseSync(path.join(dataDir, 'geosynt.db'))
  // Tryb rollback (DELETE) zamiast WAL: WAL nie działa na montowaniu Windows w Dockerze (błąd "disk I/O error")
  db.exec('PRAGMA journal_mode = DELETE; PRAGMA foreign_keys = ON;')
  db.exec(`
    CREATE TABLE IF NOT EXISTS posts (
      slug TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT '',
      date TEXT NOT NULL,
      read_time INTEGER NOT NULL DEFAULT 5,
      image TEXT NOT NULL DEFAULT '',
      body TEXT NOT NULL DEFAULT '[]'
    );
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      position INTEGER NOT NULL DEFAULT 0,
      title TEXT NOT NULL,
      caption TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL,
      ratio TEXT NOT NULL DEFAULT '1 / 1'
    );
    CREATE TABLE IF NOT EXISTS regions (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'Handlowiec',
      person TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL DEFAULT ''
    );
  `)
  seed(db)
  return db
}

function seed(db) {
  if (db.prepare('SELECT COUNT(*) AS n FROM posts').get().n === 0) {
    const insert = db.prepare(
      'INSERT INTO posts (slug, title, excerpt, category, date, read_time, image, body) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    )
    for (const p of getPosts()) {
      insert.run(p.slug, p.title, p.excerpt, p.category, p.date, p.readTime, p.image, JSON.stringify(p.body))
    }
  }
  if (db.prepare('SELECT COUNT(*) AS n FROM projects').get().n === 0) {
    const insert = db.prepare('INSERT INTO projects (position, title, caption, image, ratio) VALUES (?, ?, ?, ?, ?)')
    gallery.forEach((g, i) => insert.run(i, g.title, g.caption, g.image, g.ratio))
  }
  if (db.prepare('SELECT COUNT(*) AS n FROM regions').get().n === 0) {
    const insert = db.prepare('INSERT INTO regions (id, name, role, person, phone, email) VALUES (?, ?, ?, ?, ?, ?)')
    for (const v of voivodeships) {
      const c = regionalContacts[v.id] || {}
      insert.run(v.id, v.name, c.role || 'Handlowiec', c.name === 'Do uzupełnienia' ? '' : c.name || '', c.phone || '', c.email || '')
    }
  }
}

// Zamiana wiersza bazy na obiekt używany przez frontend
export function postRow(r) {
  return {
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    category: r.category,
    date: r.date,
    readTime: r.read_time,
    image: r.image,
    body: JSON.parse(r.body || '[]'),
  }
}

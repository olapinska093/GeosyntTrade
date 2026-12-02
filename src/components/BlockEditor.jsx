import { useState } from 'react'
import { uploadImage } from '../lib/api.js'

// Typy bloków: etykieta w przycisku i pusty blok startowy
export const BLOCK_TYPES = [
  { type: 'h2', label: 'Nagłówek' },
  { type: 'p', label: 'Akapit' },
  { type: 'ul', label: 'Lista' },
  { type: 'image', label: 'Zdjęcie' },
  { type: 'quote', label: 'Cytat' },
]

let nextKey = 0
const newKey = () => ++nextKey

// Blok w edytorze ma dodatkowe pole _key (do React). Lista trzymana jest jako tekst (jeden punkt w linii).
export function blocksFromBody(body) {
  return body.map((b) => ({
    _key: newKey(),
    type: b.type,
    text: b.type === 'ul' ? b.items.join('\n') : b.text || '',
    url: b.url || '',
    caption: b.caption || '',
  }))
}

export function blocksToBody(blocks) {
  return blocks.map(({ type, text, url, caption }) => {
    if (type === 'ul') return { type, items: text.split('\n').map((s) => s.trim()).filter(Boolean) }
    if (type === 'image') return { type, url, caption: caption.trim() }
    return { type, text: text.trim() }
  })
}

export function newBlock(type) {
  return { _key: newKey(), type, text: '', url: '', caption: '' }
}

// Edytor treści: lista bloków z przyciskami dodawania, przesuwania i usuwania.
export default function BlockEditor({ blocks, onChange }) {
  const update = (index, patch) => onChange(blocks.map((b, i) => (i === index ? { ...b, ...patch } : b)))
  const remove = (index) => onChange(blocks.filter((_, i) => i !== index))
  const move = (index, dir) => {
    const to = index + dir
    if (to < 0 || to >= blocks.length) return
    const next = [...blocks]
    ;[next[index], next[to]] = [next[to], next[index]]
    onChange(next)
  }
  const add = (type) => onChange([...blocks, newBlock(type)])

  return (
    <div className="block-editor">
      {blocks.length === 0 && <p className="admin-muted">Brak bloków. Dodaj pierwszy poniżej.</p>}

      {blocks.map((b, i) => (
        <div key={b._key} className="block">
          <div className="block-head">
            <span className="block-type">{BLOCK_TYPES.find((t) => t.type === b.type)?.label}</span>
            <div className="block-tools">
              <button type="button" className="admin-link" aria-label="Przesuń w górę" onClick={() => move(i, -1)} disabled={i === 0}>↑</button>
              <button type="button" className="admin-link" aria-label="Przesuń w dół" onClick={() => move(i, 1)} disabled={i === blocks.length - 1}>↓</button>
              <button type="button" className="admin-link admin-danger" onClick={() => remove(i)}>Usuń</button>
            </div>
          </div>

          {b.type === 'h2' && (
            <input value={b.text} placeholder="Tekst nagłówka" onChange={(e) => update(i, { text: e.target.value })} />
          )}
          {b.type === 'p' && (
            <textarea rows="4" value={b.text} placeholder="Tekst akapitu" onChange={(e) => update(i, { text: e.target.value })} />
          )}
          {b.type === 'quote' && (
            <textarea rows="3" value={b.text} placeholder="Tekst cytatu" onChange={(e) => update(i, { text: e.target.value })} />
          )}
          {b.type === 'ul' && (
            <textarea rows="4" value={b.text} placeholder={'Jeden punkt w każdej linii'} onChange={(e) => update(i, { text: e.target.value })} />
          )}
          {b.type === 'image' && (
            <ImageBlock block={b} onChange={(patch) => update(i, patch)} />
          )}
        </div>
      ))}

      <div className="block-add">
        <span className="admin-muted">Dodaj blok:</span>
        {BLOCK_TYPES.map((t) => (
          <button key={t.type} type="button" className="admin-btn admin-btn-ghost admin-btn-small" onClick={() => add(t.type)}>
            + {t.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function ImageBlock({ block, onChange }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const pick = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true)
    setError('')
    try {
      onChange({ url: await uploadImage(file) })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
      e.target.value = ''
    }
  }

  return (
    <div className="block-image">
      {block.url && <img src={block.url} alt="" className="admin-thumb" />}
      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} disabled={busy} />
      {busy && <span className="admin-muted"> Wgrywanie…</span>}
      {error && <p className="admin-error">{error}</p>}
      <input value={block.caption} placeholder="Podpis pod zdjęciem (opcjonalnie)" onChange={(e) => onChange({ caption: e.target.value })} />
    </div>
  )
}

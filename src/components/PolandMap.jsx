import { useState } from 'react'
import { voivodeships } from '../data/poland-map.js'
import { useFetch } from '../lib/useFetch.js'

// Mapa Polski z podziałem na województwa. Po najechaniu (lub fokusie / kliknięciu)
// na województwo panel obok pokazuje handlowca / wykonawcę przypisanego do regionu.
// Dane przedstawicieli pochodzą z API (edycja w panelu admina).
const DEFAULT_ID = 'pl-pd' // Podlaskie – podświetlone domyślnie

export default function PolandMap() {
  // Kliknięcie przypina województwo (zostaje po zjechaniu kursorem), najechanie tylko podgląda
  const [hoverId, setHoverId] = useState(null)
  const [pinnedId, setPinnedId] = useState(DEFAULT_ID)
  const activeId = hoverId || pinnedId
  const { data } = useFetch('/api/regions')
  const regions = Object.fromEntries((data || []).map((r) => [r.id, r]))
  const active = voivodeships.find((v) => v.id === activeId)
  const person = active ? regions[active.id] : null

  return (
    <div className="poland-map-wrap">
      <svg
        className="poland-map"
        viewBox="0 0 645 610"
        role="img"
        aria-label="Mapa województw Polski"
        onMouseLeave={() => setHoverId(null)}
      >
        {voivodeships.map((v) => (
          <path
            key={v.id}
            d={v.d}
            className={`voivodeship${activeId === v.id ? ' is-active' : ''}`}
            tabIndex={0}
            role="button"
            aria-label={v.name}
            onMouseEnter={() => setHoverId(v.id)}
            onFocus={() => setHoverId(v.id)}
            onBlur={() => setHoverId(null)}
            onClick={() => setPinnedId(v.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setPinnedId(v.id)
              }
            }}
          />
        ))}
      </svg>

      <aside className="region-card" aria-live="polite">
        {active ? (
          <>
            <p className="region-card-kicker">{person?.role || 'Przedstawiciel regionalny'}</p>
            <h3 className="region-card-title">{active.name}</h3>
            {person?.person && <p className="region-card-name">{person.person}</p>}
            {!person?.person && <p className="region-card-hint">Dane przedstawiciela wkrótce.</p>}
            {person?.phone && (
              <p>
                Tel.{' '}
                <a href={`tel:${person.phone.replace(/\s/g, '')}`}>{person.phone}</a>
              </p>
            )}
            {person?.email && (
              <p>
                E-mail <a href={`mailto:${person.email}`}>{person.email}</a>
              </p>
            )}
          </>
        ) : (
          <>
            <p className="region-card-kicker">Przedstawiciele regionalni</p>
            <p className="region-card-hint">Najedź kursorem na województwo, aby zobaczyć dane handlowca.</p>
          </>
        )}
      </aside>
    </div>
  )
}

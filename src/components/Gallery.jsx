import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gallery } from '../data/content.js'

// Zdjęcie wjeżdża z kierunku przełączenia i zanika poprzednie
const slide = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -80 : 80, transition: { duration: 0.2, ease: 'easeIn' } }),
}

// Siatka zdjęć o nierównych wymiarach z etykietami; klik otwiera podgląd z nawigacją.
export default function Gallery({ items = gallery }) {
  const dialogRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [direction, setDirection] = useState(1)
  const count = items.length
  const item = items[index]

  const open = (i) => {
    setIndex(i)
    setIsOpen(true)
    dialogRef.current?.showModal()
  }
  const close = () => { setIsOpen(false); dialogRef.current?.close() }
  const prev = () => { setDirection(-1); setIndex((i) => (i - 1 + count) % count) }
  const next = () => { setDirection(1); setIndex((i) => (i + 1) % count) }

  // Strzałki klawiatury, gdy podgląd jest otwarty
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <>
      <div className="gallery-grid">
        {items.map((g, i) => (
          <button
            key={g.id ?? g.image}
            className="gallery-item"
            onClick={() => open(i)}
            style={{ '--ratio': g.ratio }}
          >
            <img src={g.image} alt={g.caption} />
            <span className="btn gallery-label">{g.title}</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        onClose={() => setIsOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) close() }}
      >
        {/* Podgląd montowany tylko gdy otwarty, żeby zanikające zdjęcie nie zostawało w DOM po zamknięciu */}
        {isOpen && <AnimatePresence initial={false} custom={direction} mode="popLayout">
          {item && (
            <motion.figure
              key={index}
              className="lightbox-figure"
              custom={direction}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {/* Rozmyte tło z tego samego zdjęcia wypełnia puste pasy przy zachowaniu proporcji */}
              <img className="lightbox-bg" src={item.image} alt="" aria-hidden="true" />
              <img className="lightbox-img" src={item.image} alt={item.caption} />
              <figcaption className="lightbox-head">
                <h3 className="lightbox-title">{item.title}</h3>
                <p className="lightbox-desc">{item.caption}</p>
              </figcaption>
            </motion.figure>
          )}
        </AnimatePresence>}
        <button className="lightbox-close" aria-label="Zamknij" onClick={close}><X size={28} strokeWidth={2} /></button>
        <button className="lightbox-nav lightbox-prev" aria-label="Poprzednie zdjęcie" onClick={prev}><ChevronLeft size={26} strokeWidth={2.25} /></button>
        <button className="lightbox-nav lightbox-next" aria-label="Następne zdjęcie" onClick={next}><ChevronRight size={26} strokeWidth={2.25} /></button>
      </dialog>
    </>
  )
}

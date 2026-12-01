import { useRef, useState } from 'react'
import { gallery } from '../data/content.js'

export default function Gallery() {
  const dialogRef = useRef(null)
  const [active, setActive] = useState(null)

  const open = (item) => {
    setActive(item)
    dialogRef.current?.showModal()
  }

  return (
    <>
      <div className="gallery">
        {gallery.map((item) => (
          <button key={item.image} className="gallery-item" onClick={() => open(item)}>
            <img src={item.image} alt={item.caption} loading="lazy" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        onClick={(e) => { if (e.target === dialogRef.current) dialogRef.current.close() }}
      >
        <button className="lightbox-close" aria-label="Zamknij" onClick={() => dialogRef.current?.close()}>
          &times;
        </button>
        <p>{active?.caption}</p>
      </dialog>
    </>
  )
}

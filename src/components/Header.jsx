import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { nav } from '../data/content.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)
  const { pathname } = useLocation()
  const onContact = pathname !== '/'

  // Nagłówek przykleja się dopiero po przewinięciu o margines górny (40px, jak `top` logo w CSS),
  // żeby nie skakał w miejscu, gdy zmienia się z przezroczystego na przyklejony
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${onContact ? ' site-header-solid' : ''}${stuck ? ' is-stuck' : ''}`}>
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Geosynt Trade – strona główna">
          <img src="/assets/img/LogoOdwrocone-GeoSynt.png" alt="Geosynt Trade" width="170" height="67" />
        </Link>

        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="burger" aria-hidden="true"><span /><span /><span /></span>
          <span className="menu-label">Menu</span>
        </button>

        <nav id="nav" className={`main-nav${open ? ' open' : ''}`} aria-label="Główna nawigacja">
          {nav.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={item.label === 'Kontakt' ? 'nav-cta' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import CookieBar from './components/CookieBar.jsx'
import Home from './pages/Home.jsx'
import Contact from './pages/Contact.jsx'
import Products from './pages/Products.jsx'
import Consulting from './pages/Consulting.jsx'
import Privacy from './pages/Privacy.jsx'
import DesignSystem from './pages/DesignSystem.jsx'

// Przewijanie do sekcji po kliknięciu linku z #hash (np. /#oferta)
function ScrollToHash() {
  const { hash, pathname } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    const el = document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [hash, pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToHash />
      <a className="skip-link" href="#main">Przejdź do treści</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produkty" element={<Products />} />
          <Route path="/doradztwo" element={<Consulting />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="/polityka-prywatnosci" element={<Privacy />} />
          <Route path="/design-system" element={<DesignSystem />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <CookieBar />
    </>
  )
}

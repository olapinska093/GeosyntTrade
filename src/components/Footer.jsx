import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'
import { company, footerCompany, footerOffer } from '../data/content.js'

export default function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <img src="/assets/img/LogoOdwrocone-GeoSynt.png" alt="Geosynt Trade" width="170" height="67" />
            <h4 className="footer-tagline">Materiały, którym ufają specjaliści</h4>
            <p>Dostarczamy geomembrany, geowłókniny, membrany dachowe i systemy izolacji termicznej do inwestycji w budownictwie lądowym i wodnym.</p>
            <div className="socials">
              <a href={company.social.linkedin} aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a href={company.social.instagram} aria-label="Instagram"><FaInstagram /></a>
              <a href={company.social.facebook} aria-label="Facebook"><FaFacebookF /></a>
            </div>
          </div>

          <div>
            <h4>Oferta</h4>
            <ul>
              {footerOffer.map((item) => (
                <li key={item.label}><Link to={item.to}>{item.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Firma</h4>
            <ul>
              {footerCompany.map((item) => (
                <li key={item.label}><Link to={item.to}>{item.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Kontakt</h4>
            <p>{company.name}<br />{company.street}<br />{company.zip} {company.city}</p>
            <p>
              <strong>Tel.</strong> <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a><br />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <p>
              &copy; 2026 {company.name} · NIP {company.nip} · KRS {company.krs}
            </p>
            <Link to="/polityka-prywatnosci" className="footer-privacy-link">Polityka prywatności</Link>
          </div>
        </div>
      </footer>
    </>
  )
}

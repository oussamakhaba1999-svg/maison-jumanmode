import { Link } from 'react-router-dom';
import { BRAND_NAME, NAV_LINKS, socialLinks, whatsapp } from '../constants/links';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <h2>Tell us what you have in mind</h2>
        <p>A bag in your colour, a dress to try on, a piece to alter. Send a message and we will answer you on WhatsApp.</p>
        <a className="btn btn-on" href={whatsapp('Hello Maison Jumanmode, I have a question.')} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
      </div>
      <div className="wrap footer-bottom">
        <p>© {new Date().getFullYear()} {BRAND_NAME}. Handcrafted in Morocco.</p>
        <nav aria-label="Footer">
          {NAV_LINKS.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
          <a href={socialLinks.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={socialLinks.facebook} target="_blank" rel="noreferrer">Facebook</a>
        </nav>
      </div>
    </footer>
  );
}

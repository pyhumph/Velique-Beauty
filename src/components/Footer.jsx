import { Link } from 'react-router-dom';
import { NAV, LEGAL_LINKS } from '../data/products';
import { useSectionNav } from '../lib/sectionNav';

export default function Footer() {
  const goToSection = useSectionNav();

  return (
    <div className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-logo">Velique</div>
            <div className="footer-tagline">
              Silk-fiber mascaras and non-stick lip gloss, formulated for everyday luxury.
            </div>
          </div>

          <div className="footer-col footer-col--links">
            <div className="footer-col-title">Quick Links</div>
            {NAV.map((item) => (
              <a
                key={item.hash}
                href={'/#' + item.hash}
                className="footer-link"
                onClick={(e) => {
                  e.preventDefault();
                  goToSection(item.hash);
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="footer-col footer-col--links">
            <div className="footer-col-title">Legal</div>
            {LEGAL_LINKS.map((l) => (
              <Link key={l.path} to={l.path} className="footer-link">
                {l.label}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <div className="footer-col-title">Stay In The Loop</div>
            <div className="footer-tagline">New shades and restocks, straight to your inbox.</div>
            <form className="footer-newsletter" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email address" aria-label="Email address" required />
              <button type="submit" className="btn" style={{ padding: '11px 20px' }}>
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Velique Beauty LLC. All rights reserved.</span>
          <span>Austin, Texas · hello@veliquebeauty.com</span>
        </div>
      </div>
    </div>
  );
}

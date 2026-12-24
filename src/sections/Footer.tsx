import { CTA, FOOTER, NAV_LINKS } from '../content';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer" id="download">
      <div className="container">
        <div className="footer__cta">
          <h2 className="footer__title">
            {FOOTER.title} <span className="accent">{FOOTER.titleAccent}</span>
          </h2>
          <a className="button button--large button--inverse" href={CTA.href}>
            {CTA.label}
          </a>
        </div>

        <div className="footer__links">
          <nav aria-label="Footer">
            <ul className="footer__sections">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a className="footer__link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a className="footer__link" href={`mailto:${FOOTER.email}`}>
            {FOOTER.email}
          </a>
        </div>

        <div className="footer__legal">
          <p>{FOOTER.copyright}</p>
          <p>{FOOTER.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}

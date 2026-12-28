import { CaleraMark } from '../components/CaleraMark';
import { CTA, NAV_LINKS } from '../content';
import './Nav.css';

export function Nav() {
  return (
    <header className="nav">
      <nav className="nav__pill" aria-label="Main">
        <a className="nav__brand" href="#top" aria-label="Calera, back to top">
          <CaleraMark className="nav__mark" />
          <span className="nav__name">calera</span>
        </a>
        <ul className="nav__links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a className="nav__link" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="button" href={CTA.href}>
          {CTA.label}
        </a>
      </nav>
    </header>
  );
}

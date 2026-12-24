import { PhoneFrame, PhoneScreen } from '../components/PhoneFrame';
import { Reveal } from '../components/Reveal';
import { FEATURES } from '../content';
import './Features.css';

export function Features() {
  return (
    <section className="section" id="features" aria-labelledby="features-title">
      <Reveal className="container">
        <h2 className="section__title section__title--center" id="features-title">
          {FEATURES.title} <span className="accent">{FEATURES.titleAccent}</span>
        </h2>
        <ul className="features__grid">
          {FEATURES.tiles.map((tile) => (
            <li key={tile.id} className={`features__tile features__tile--${tile.id}`}>
              <div className="features__heading">
                <h3 className="features__name">{tile.title}</h3>
                {tile.badge && <span className="features__badge">{tile.badge}</span>}
              </div>
              <p className="features__text">{tile.text}</p>
              <div className="features__phone">
                <PhoneFrame>
                  <PhoneScreen screen={tile.id} sizes="(min-width: 1024px) 264px, (min-width: 768px) 180px, 250px" alt={tile.alt} />
                </PhoneFrame>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

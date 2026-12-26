import { m, useReducedMotion } from 'framer-motion';
import { PhoneFrame, PhoneScreen } from '../components/PhoneFrame';
import { StoreLogo } from '../components/StoreLogo';
import { CTA, HERO } from '../content';
import './Hero.css';

// Keep in sync with the preload in index.html.
const HERO_SIZES = '(min-width: 768px) 340px, 62vw';

/** Drawn from the label (left) to the food (right). Labels on the right side mirror it in CSS. */
const ARROWS = {
  across: { viewBox: '0 0 78 32', path: 'M3 8C26 -1 54 2 73 22M71 10 73 22 61 20' },
  up: { viewBox: '0 0 94 84', path: 'M3 74C44 78 76 56 84 8M75 16 84 8 88 19' },
};

function Arrow({ kind }: { kind: keyof typeof ARROWS }) {
  const { viewBox, path } = ARROWS[kind];

  return (
    <svg className={`hero__arrow hero__arrow--${kind}`} viewBox={viewBox}>
      <path className="hero__arrow-halo" d={path} />
      <path d={path} />
    </svg>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <h1 className="hero__title" id="hero-title">
          {HERO.title} <span className="accent">{HERO.titleAccent}</span>
        </h1>
        <p className="hero__text">{HERO.text}</p>
      </div>

      <div className="hero__stage">
        <span className="hero__wordmark" aria-hidden="true">
          calera
        </span>
        <div className="hero__device">
          <m.div
            initial={reduceMotion ? false : { y: 32 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <PhoneFrame>
              <PhoneScreen screen="scan-result" sizes={HERO_SIZES} alt={HERO.phoneAlt} priority />
            </PhoneFrame>
          </m.div>
          {/* The image alt text already gives these numbers. */}
          <m.ul
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            {HERO.labels.map((label) => (
              <li key={label.id} className={`hero__label hero__label--${label.id}`}>
                <span className="hero__label-card">{label.text}</span>
                <Arrow kind={label.arrow} />
              </li>
            ))}
          </m.ul>
        </div>
      </div>

      <div className="hero__base">
        <svg className="hero__arc" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 92Q720 -92 1440 92V100H0Z" fill="currentColor" />
        </svg>
        <a className="button button--large button--inverse" href={CTA.href}>
          {CTA.label}
        </a>
        <p className="hero__note">
          {HERO.note[0]} <StoreLogo store="App Store" className="hero__store" /> {HERO.note[1]}{' '}
          <StoreLogo store="Google Play" className="hero__store" />
        </p>
      </div>
    </section>
  );
}

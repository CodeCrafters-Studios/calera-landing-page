import { m, useReducedMotion } from 'framer-motion';
import { PhoneFrame, PhoneScreen } from '../components/PhoneFrame';
import { CTA, HERO } from '../content';
import './Hero.css';

// Keep in sync with the preload in index.html.
const HERO_SIZES = '(min-width: 768px) 340px, 62vw';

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
        <p className="hero__note">{HERO.note}</p>
      </div>
    </section>
  );
}

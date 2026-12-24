import { useInView } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { PhoneFrame, PhoneScreen } from '../components/PhoneFrame';
import { HOW } from '../content';
import './HowItWorks.css';

const SIZES = '(min-width: 1024px) 256px, 210px';

// Bottom insets, so step 2 takes over 40% down the viewport and step 3 at 55%. Step 2 sits lower than that when the
// #how link lands, so step 1 is still showing. Step 3 comes earlier, before the sticky phone scrolls away.
const STEP_LINES = ['-35%', '-60%', '-45%'] as const;

const INITIAL = { reached: HOW.steps.map(() => false), active: 0, previous: 0 };

interface StepProps {
  step: (typeof HOW.steps)[number];
  index: number;
  active: boolean;
  onReached: (index: number, reached: boolean) => void;
}

function Step({ step, index, active, onReached }: StepProps) {
  const ref = useRef<HTMLLIElement>(null);
  // True once the top of the step is above its line, however far past it the page scrolls.
  const reached = useInView(ref, { margin: `99999px 0px ${STEP_LINES[index as 0 | 1 | 2]} 0px` });

  useEffect(() => onReached(index, reached), [index, reached, onReached]);

  return (
    <li ref={ref} className={`how__step ${active ? 'how__step--active' : ''}`}>
      <div>
        <span className="how__number" aria-hidden="true">
          0{index + 1}
        </span>
        <h3 className="how__name">{step.title}</h3>
        <p className="how__text">{step.text}</p>
      </div>
      <div className="how__inline-panel">
        <PhoneFrame>
          <PhoneScreen screen={step.id} sizes={SIZES} alt={step.alt} />
        </PhoneFrame>
      </div>
    </li>
  );
}

export function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  // The two hidden screens wait for the section, which keeps them out of the first page load.
  const seen = useInView(ref, { once: true, margin: '0px 0px -5% 0px' });
  // The previous screen stays opaque under the new one, so the crossfade never shows the bezel through both.
  const [{ active, previous }, setShown] = useState(INITIAL);

  const handleReached = useCallback((index: number, reached: boolean) => {
    setShown((shown) => {
      const steps = shown.reached.map((value, i) => (i === index ? reached : value));
      const next = Math.max(0, steps.lastIndexOf(true));
      return {
        reached: steps,
        active: next,
        previous: next === shown.active ? shown.previous : shown.active,
      };
    });
  }, []);

  return (
    <section ref={ref} className="section" id="how" aria-labelledby="how-title">
      <div className="container how__layout">
        <div>
          <h2 className="section__title" id="how-title">
            {HOW.title} <span className="accent">{HOW.titleAccent}</span>
          </h2>
          <ol className="how__steps">
            {HOW.steps.map((step, index) => (
              <Step key={step.id} step={step} index={index} active={index === active} onReached={handleReached} />
            ))}
          </ol>
        </div>

        <div className="how__sticky-column">
          <div className="how__sticky-panel">
            <PhoneFrame>
              <div className="how__screens">
                {HOW.steps.map((step, index) => (index === 0 || seen) && (
                  <PhoneScreen
                    key={step.id}
                    screen={step.id}
                    sizes={SIZES}
                    alt={step.alt}
                    hidden={index !== active}
                    className={
                      index === active
                        ? 'how__screen how__screen--active'
                        : index === previous
                          ? 'how__screen how__screen--previous'
                          : 'how__screen'
                    }
                  />
                ))}
              </div>
            </PhoneFrame>
          </div>
        </div>
      </div>
    </section>
  );
}

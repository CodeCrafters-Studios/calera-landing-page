import { Reveal } from '../components/Reveal';
import { FAQ } from '../content';
import './Faq.css';

export function Faq() {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <Reveal className="container faq__layout">
        <h2 className="section__title" id="faq-title">
          {FAQ.title} <span className="accent">{FAQ.titleAccent}</span>
        </h2>
        <div>
          {FAQ.items.map((item, index) => (
            <details key={item.question} className="faq__item" open={index === 0}>
              <summary className="faq__question">{item.question}</summary>
              <p className="faq__answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

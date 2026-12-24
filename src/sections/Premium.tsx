import { Reveal } from '../components/Reveal';
import { PREMIUM } from '../content';
import './Premium.css';

function Value({ value }: { value: string | boolean }) {
  if (typeof value === 'string') return value;

  return (
    <>
      <svg className="premium__icon" viewBox="0 0 20 20" aria-hidden="true">
        <path d={value ? 'M4 10.5 8.2 14.7 16 6' : 'M5 10H15'} />
      </svg>
      <span className="visually-hidden">{value ? 'Included' : 'Not included'}</span>
    </>
  );
}

export function Premium() {
  return (
    <section className="section" id="premium" aria-labelledby="premium-title">
      <Reveal className="container">
        <h2 className="section__title section__title--center" id="premium-title">
          {PREMIUM.title} <span className="accent">{PREMIUM.titleAccent}</span>
        </h2>
        <table className="premium__table" aria-labelledby="premium-title">
          <thead>
            <tr>
              <td />
              <th scope="col">Free</th>
              <th scope="col" className="premium__plus">
                Premium
              </th>
            </tr>
          </thead>
          <tbody>
            {PREMIUM.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>
                  <Value value={row.free} />
                </td>
                <td className="premium__plus">
                  <Value value={row.premium} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="premium__notes">
          {PREMIUM.notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

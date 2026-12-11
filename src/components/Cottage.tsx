import { priceList, site, stays } from '../config/site'

export function Cottage() {
  return (
    <section className="section" id="kotedzh" aria-labelledby="cottage-title">
      <div className="wrap">
        <h2 id="cottage-title" data-reveal>
          Котедж
        </h2>
        {stays.map((stay) => (
          <article className="stay" key={stay.id}>
            <figure className="stay-photo">
              <img
                src={stay.photo.src}
                width={stay.photo.width}
                height={stay.photo.height}
                alt={stay.photo.alt}
                decoding="async"
              />
              <figcaption>{stay.photo.caption}</figcaption>
            </figure>
            <div className="stay-copy">
              {stays.length > 1 ? <h3>{stay.title}</h3> : null}
              <p>{stay.description}</p>
              <ul className="facts">
                {stay.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <ul className="included">
                {stay.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="extras">{stay.extrasNote}</p>
              {priceList && priceList.length > 0 ? (
                <ul className="prices">
                  {priceList.map((season) => (
                    <li key={season.label}>
                      {season.label}: {season.amountUah} грн / {season.unit}
                    </li>
                  ))}
                </ul>
              ) : null}
              <a className="btn btn-primary stay-book" href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
                Перевірити ціни й дати на Booking.com
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

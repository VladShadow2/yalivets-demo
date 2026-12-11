import { heroPhoto, site } from '../config/site'

export function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <img
        className="hero-photo"
        src={heroPhoto.src}
        width={heroPhoto.width}
        height={heroPhoto.height}
        alt={heroPhoto.alt}
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-copy">
        <p className="kicker">{site.heroKicker}</p>
        <h1 id="hero-title">{site.heroTitle}</h1>
        <p className="lede">{site.heroLead}</p>
        <div className="hero-actions">
          <a className="btn btn-paper" href="#zayavka">
            Запитати про дати
          </a>
          <a className="btn btn-ghost" href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
            Переглянути на Booking.com
          </a>
        </div>
      </div>
    </section>
  )
}

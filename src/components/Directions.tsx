import { gallery, site } from '../config/site'

const placePhoto = gallery.find((item) => item.caption === 'Балкон') ?? gallery[0]

export function Directions() {
  return (
    <section className="section" id="yak-distatysya" aria-labelledby="directions-title">
      <div className="wrap directions">
        <div className="directions-card">
          <h2 id="directions-title" data-reveal>
            Як дістатися
          </h2>
          <p className="place-name">{site.locality}</p>
          <p>
            {site.address}
            <br />
            {site.region}
          </p>
          <div className="directions-actions">
            <a className="btn btn-primary" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
              Прокласти маршрут
            </a>
            <a className="phone" href={site.phoneTel}>
              {site.phoneDisplay}
            </a>
          </div>
        </div>
        <a className="directions-visual" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
          <img
            src={placePhoto.src}
            width={placePhoto.width}
            height={placePhoto.height}
            alt={placePhoto.alt}
            loading="lazy"
            decoding="async"
          />
          <span>Відкрити в Google Maps</span>
        </a>
      </div>
    </section>
  )
}

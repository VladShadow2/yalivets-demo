import { site } from '../config/site'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <p className="footer-name">{site.name}</p>
        <address>
          {site.address}
          <br />
          {site.locality}, {site.region}
          <br />
          <a href={site.phoneTel}>{site.phoneDisplay}</a>
        </address>
        <p>
          <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
            Booking.com
          </a>
        </p>
        <p className="quiet footer-note">
          Демонстраційний сайт. Заявка лишається у цій вкладці й нікуди не надсилається. Бронювання й оплата тут не
          відбуваються.
        </p>
      </div>
    </footer>
  )
}

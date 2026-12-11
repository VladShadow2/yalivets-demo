import { useRef, useState, type FormEvent } from 'react'
import { bookingUrlFor, site, stays } from '../config/site'
import { addDays, formatUkDate, kyivDateISO } from '../lib/dates'

type Fields = {
  stayId: string
  arrival: string
  departure: string
  guests: string
  name: string
  contact: string
}

type Errors = Partial<Record<keyof Fields, string>>

const emptyFields: Fields = {
  stayId: stays[0]?.id ?? '',
  arrival: '',
  departure: '',
  guests: '',
  name: '',
  contact: '',
}

export function Inquiry() {
  const [fields, setFields] = useState<Fields>(emptyFields)
  const [errors, setErrors] = useState<Errors>({})
  const [preview, setPreview] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const submitRef = useRef<HTMLButtonElement>(null)
  const arrivalRef = useRef<HTMLInputElement>(null)
  const departureRef = useRef<HTMLInputElement>(null)
  const guestsRef = useRef<HTMLSelectElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const contactRef = useRef<HTMLInputElement>(null)

  const stay = stays.find((item) => item.id === fields.stayId) ?? stays[0]
  const today = kyivDateISO(0)
  const minDeparture = fields.arrival ? addDays(fields.arrival, 1) : addDays(today, 1)

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }))
  }

  function validate(current: Fields): Errors {
    const next: Errors = {}
    const kyivToday = kyivDateISO(0)
    const selected = stays.find((item) => item.id === current.stayId) ?? stays[0]
    if (!current.arrival) next.arrival = 'Оберіть дату заїзду.'
    else if (current.arrival < kyivToday) next.arrival = 'Заїзд не раніше сьогоднішнього дня за київським часом.'

    if (!current.departure) next.departure = 'Оберіть дату виїзду.'
    else if (current.arrival && current.departure < addDays(current.arrival, 1))
      next.departure = 'Виїзд має бути щонайменше наступного дня після заїзду.'

    const guests = Number(current.guests)
    const maxGuests = selected?.guests ?? 8
    if (!current.guests || !Number.isInteger(guests) || guests < 1 || guests > maxGuests)
      next.guests = `Вкажіть кількість гостей від 1 до ${maxGuests}.`

    if (!current.name.trim()) next.name = 'Вкажіть ім’я.'
    if (!current.contact.trim()) next.contact = 'Вкажіть телефон або контакт у Telegram.'
    return next
  }

  function focusFirst(next: Errors) {
    const order: [keyof Fields, { current: HTMLElement | null }][] = [
      ['arrival', arrivalRef],
      ['departure', departureRef],
      ['guests', guestsRef],
      ['name', nameRef],
      ['contact', contactRef],
    ]
    const hit = order.find(([key]) => next[key])
    hit?.[1].current?.focus()
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const next = validate(fields)
    setErrors(next)
    if (Object.keys(next).length > 0) {
      focusFirst(next)
      return
    }
    setPreview(true)
  }

  function fillTest() {
    const arrival = kyivDateISO(1)
    setFields({
      stayId: stays[0]?.id ?? '',
      arrival,
      departure: addDays(arrival, 2),
      guests: '2',
      name: 'Тестовий гість',
      contact: '@demo_yalivets',
    })
    setErrors({})
  }

  function closePreview() {
    const dialog = dialogRef.current
    if (dialog?.open) dialog.close()
    setPreview(false)
    submitRef.current?.focus()
  }

  const guestsCount = Number(fields.guests)
  const datedBooking = bookingUrlFor(
    fields.arrival,
    fields.departure,
    Number.isInteger(guestsCount) ? guestsCount : undefined,
  )

  return (
    <section className="section inquiry" id="zayavka" aria-labelledby="inquiry-title">
      <div className="wrap inquiry-grid">
        <div className="inquiry-intro">
          <h2 id="inquiry-title" data-reveal>
            Запитати про дати
          </h2>
          <p className="demo-note">Демонстрація: заявка нікуди не надсилається.</p>
        </div>
        <form className="inquiry-form" onSubmit={onSubmit} noValidate>
          {stays.length > 1 ? (
            <div className="field">
              <label htmlFor="stay">Варіант проживання</label>
              <select
                id="stay"
                value={fields.stayId}
                onChange={(event) => update('stayId', event.target.value)}
              >
                {stays.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          <div className="date-row">
          <div className="field">
            <label htmlFor="arrival">Заїзд</label>
            <input
              ref={arrivalRef}
              id="arrival"
              type="date"
              value={fields.arrival}
              min={today}
              required
              aria-invalid={errors.arrival ? true : undefined}
              aria-describedby={errors.arrival ? 'arrival-hint arrival-error' : 'arrival-hint'}
              onChange={(event) => update('arrival', event.target.value)}
            />
            <p id="arrival-hint" className="hint">
              Не раніше сьогоднішнього дня за київським часом.
            </p>
            {errors.arrival ? (
              <p id="arrival-error" className="field-error">
                {errors.arrival}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="departure">Виїзд</label>
            <input
              ref={departureRef}
              id="departure"
              type="date"
              value={fields.departure}
              min={minDeparture}
              required
              aria-invalid={errors.departure ? true : undefined}
              aria-describedby={errors.departure ? 'departure-hint departure-error' : 'departure-hint'}
              onChange={(event) => update('departure', event.target.value)}
            />
            <p id="departure-hint" className="hint">
              Щонайменше наступний день після заїзду.
            </p>
            {errors.departure ? (
              <p id="departure-error" className="field-error">
                {errors.departure}
              </p>
            ) : null}
          </div>
          </div>

          <div className="field">
            <label htmlFor="guests">Кількість гостей</label>
            <select
              ref={guestsRef}
              id="guests"
              value={fields.guests}
              required
              aria-invalid={errors.guests ? true : undefined}
              aria-describedby={errors.guests ? 'guests-hint guests-error' : 'guests-hint'}
              onChange={(event) => update('guests', event.target.value)}
            >
              <option value="">Оберіть</option>
              {stay
                ? Array.from({ length: stay.guests }, (_, i) => String(i + 1)).map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))
                : null}
            </select>
            <p id="guests-hint" className="hint">
              Від 1 до {stay?.guests ?? 8}.
            </p>
            {errors.guests ? (
              <p id="guests-error" className="field-error">
                {errors.guests}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="guest-name">Ім’я</label>
            <input
              ref={nameRef}
              id="guest-name"
              type="text"
              name="name"
              autoComplete="name"
              value={fields.name}
              maxLength={80}
              required
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? 'name-hint name-error' : 'name-hint'}
              onChange={(event) => update('name', event.target.value)}
            />
            <p id="name-hint" className="hint">
              Як до вас звертатися.
            </p>
            {errors.name ? (
              <p id="name-error" className="field-error">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="contact">Телефон або Telegram</label>
            <input
              ref={contactRef}
              id="contact"
              type="text"
              name="contact"
              autoComplete="tel"
              value={fields.contact}
              maxLength={80}
              required
              aria-invalid={errors.contact ? true : undefined}
              aria-describedby={errors.contact ? 'contact-hint contact-error' : 'contact-hint'}
              onChange={(event) => update('contact', event.target.value)}
            />
            <p id="contact-hint" className="hint">
              Номер телефону або @нік у Telegram.
            </p>
            {errors.contact ? (
              <p id="contact-error" className="field-error">
                {errors.contact}
              </p>
            ) : null}
          </div>

          <div className="form-actions">
            <button ref={submitRef} className="btn btn-primary" type="submit">
              Переглянути заявку
            </button>
            <button className="btn btn-quiet" type="button" onClick={fillTest}>
              Підставити тестові дані
            </button>
          </div>
        </form>
      </div>

      {preview ? (
        <dialog
          ref={(node) => {
            dialogRef.current = node
            if (node && !node.open) node.showModal()
          }}
          className="preview"
          aria-labelledby="preview-title"
          onClose={() => {
            setPreview(false)
            submitRef.current?.focus()
          }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePreview()
          }}
        >
          <div className="preview-panel">
            <button type="button" className="btn btn-quiet preview-close" onClick={closePreview} autoFocus>
              Закрити
            </button>
            <p id="preview-title" className="preview-title">
              {site.inquiryTitle}
            </p>
            <dl className="preview-list">
              {stays.length > 1 && stay ? (
                <div>
                  <dt>Варіант</dt>
                  <dd>{stay.title}</dd>
                </div>
              ) : null}
              <div>
                <dt>Заїзд</dt>
                <dd>{formatUkDate(fields.arrival)}</dd>
              </div>
              <div>
                <dt>Виїзд</dt>
                <dd>{formatUkDate(fields.departure)}</dd>
              </div>
              <div>
                <dt>Гостей</dt>
                <dd>{fields.guests}</dd>
              </div>
              <div>
                <dt>Ім’я</dt>
                <dd>{fields.name.trim()}</dd>
              </div>
              <div>
                <dt>Контакт</dt>
                <dd>{fields.contact.trim()}</dd>
              </div>
            </dl>
            <p className="demo-flag">Демонстрація. Повідомлення не надіслано.</p>
            <div className="confirm-row">
              <p>Власник підтверджує наявність.</p>
              <a className="btn btn-primary" href={datedBooking} target="_blank" rel="noopener noreferrer">
                Перевірити дати на Booking.com
              </a>
            </div>
            <p className="quiet">Бронювання не створено. Оплати немає.</p>
          </div>
        </dialog>
      ) : null}
    </section>
  )
}

import { useEffect, useId, useRef, useState } from 'react'
import { site } from '../config/site'

const sections = [
  { id: 'kotedzh', label: 'Котедж' },
  { id: 'galereya', label: 'Галерея' },
  { id: 'yak-distatysya', label: 'Як дістатися' },
]

function solidOnLoad() {
  const hash = window.location.hash
  return hash !== '' && hash !== '#hero' && hash !== '#main'
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(solidOnLoad)
  const [current, setCurrent] = useState(() => window.location.hash.replace('#', ''))
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setSolid(!entry.isIntersecting), {
      threshold: 0,
      rootMargin: '-80px 0px 0px 0px',
    })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => node !== null)
    const ratios = new Map<string, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        })
        let best = ''
        let score = 0
        ratios.forEach((value, id) => {
          if (value > score) {
            score = value
            best = id
          }
        })
        setCurrent(score > 0 ? best : '')
      },
      { rootMargin: '-20% 0px -45% 0px', threshold: [0.15, 0.4, 0.7] },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  function close() {
    setOpen(false)
  }

  const barSolid = solid || open

  return (
    <header className={barSolid ? 'site-header is-solid' : 'site-header'}>
      <div className="header-inner">
        <a className="brand" href="#hero" onClick={close}>
          {site.shortName}
        </a>
        <button
          type="button"
          ref={toggleRef}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Закрити' : 'Меню'}
        </button>
        <nav id={menuId} className={open ? 'nav is-open' : 'nav'} aria-label="Розділи">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={current === section.id ? 'true' : undefined}
              onClick={close}
            >
              {section.label}
            </a>
          ))}
          <a className="menu-cta" href="#zayavka" onClick={close}>
            Запитати про дати
          </a>
        </nav>
        <a className="btn btn-primary header-cta" href="#zayavka" onClick={close}>
          Запитати про дати
        </a>
      </div>
    </header>
  )
}

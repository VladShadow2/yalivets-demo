import { useEffect, useRef, useState } from 'react'
import { gallery } from '../config/site'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function Gallery() {
  const [active, setActive] = useState(0)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const slideRefs = useRef<(HTMLButtonElement | null)[]>([])
  const openIndexRef = useRef<number | null>(null)
  const dragX = useRef(0)
  const dragged = useRef(false)
  openIndexRef.current = openIndex
  const photo = openIndex !== null ? gallery[openIndex] : null

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    let frame = 0
    const update = () => {
      frame = 0
      const slides = [...el.querySelectorAll<HTMLElement>('[data-slide]')]
      const pad = Number.parseFloat(getComputedStyle(el).paddingLeft) || 0
      let best = 0
      let bestDist = Number.POSITIVE_INFINITY
      slides.forEach((slide, index) => {
        const dist = Math.abs(slide.offsetLeft - pad - el.scrollLeft)
        if (dist < bestDist) {
          best = index
          bestDist = dist
        }
      })
      setActive(best)
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      el.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  function scrollTo(index: number) {
    const el = scrollerRef.current
    const slide = el?.querySelectorAll<HTMLElement>('[data-slide]')[index]
    if (!el || !slide) return
    const pad = Number.parseFloat(getComputedStyle(el).paddingLeft) || 0
    el.scrollTo({
      left: slide.offsetLeft - pad,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }

  function show(index: number) {
    if (dragged.current) {
      dragged.current = false
      return
    }
    setOpenIndex(index)
  }

  function close() {
    const dialog = dialogRef.current
    if (dialog?.open) dialog.close()
    const index = openIndexRef.current
    setOpenIndex(null)
    if (index !== null) slideRefs.current[index]?.focus()
  }

  function step(delta: number) {
    setOpenIndex((current) => {
      if (current === null) return current
      return (current + delta + gallery.length) % gallery.length
    })
  }

  return (
    <section className="section section-alt" id="galereya" aria-labelledby="gallery-title">
      <div className="wrap">
        <h2 id="gallery-title" data-reveal>
          Галерея
        </h2>
      </div>
      <div
        className="gallery-scroller"
        ref={scrollerRef}
        tabIndex={0}
        aria-label="Фотографії садиби"
      >
        {gallery.map((item, index) => {
          const wide = item.width / item.height > 2
          return (
            <button
              key={item.caption}
              type="button"
              className={wide ? 'slide is-wide' : 'slide'}
              data-slide
              ref={(node) => {
                slideRefs.current[index] = node
              }}
              onPointerDown={(event) => {
                dragX.current = event.clientX
                dragged.current = false
              }}
              onPointerMove={(event) => {
                if (Math.abs(event.clientX - dragX.current) > 10) dragged.current = true
              }}
              onClick={() => show(index)}
            >
              <span className="slide-media">
                <img
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  alt=""
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  style={{ objectPosition: wide ? 'center center' : index === 0 ? '52% 40%' : '42% 55%' }}
                />
                <span className="slide-shade" aria-hidden="true" />
                <span className="slide-caption">{item.caption}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="wrap gallery-bar">
        <button type="button" className="btn btn-quiet" onClick={() => scrollTo(active - 1)} disabled={active === 0}>
          Попереднє фото
        </button>
        <p aria-live="polite">
          {active + 1} / {gallery.length}
        </p>
        <button
          type="button"
          className="btn btn-quiet"
          onClick={() => scrollTo(active + 1)}
          disabled={active === gallery.length - 1}
        >
          Наступне фото
        </button>
      </div>

      {openIndex !== null && photo ? (
        <dialog
          ref={(node) => {
            dialogRef.current = node
            if (node && !node.open) node.showModal()
          }}
          className="lightbox"
          aria-labelledby="lightbox-caption"
          onClose={() => {
            const index = openIndexRef.current
            setOpenIndex(null)
            if (index !== null) slideRefs.current[index]?.focus()
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') {
              event.preventDefault()
              step(-1)
            } else if (event.key === 'ArrowRight') {
              event.preventDefault()
              step(1)
            }
          }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close()
          }}
        >
          <div className="lightbox-panel">
            <button type="button" className="btn btn-quiet lightbox-close" onClick={close} autoFocus>
              Закрити
            </button>
            <img className="lightbox-photo" src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} />
            <p id="lightbox-caption" className="lightbox-caption">
              {photo.caption}
            </p>
            <div className="lightbox-nav">
              <button type="button" className="btn btn-quiet" onClick={() => step(-1)}>
                Попереднє фото
              </button>
              <p>
                {openIndex + 1} / {gallery.length}
              </p>
              <button type="button" className="btn btn-quiet" onClick={() => step(1)}>
                Наступне фото
              </button>
            </div>
          </div>
        </dialog>
      ) : null}
    </section>
  )
}

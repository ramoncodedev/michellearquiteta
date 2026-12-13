import { useEffect, useRef } from 'react'
import Img from './Img.jsx'

// <dialog> nativo: foco preso e Esc de graça
export default function Lightbox({ images, index, onChange, title }) {
  const ref = useRef(null)
  const open = index !== null

  useEffect(() => {
    const d = ref.current
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    document.documentElement.classList.toggle('menu-open', open)
    return () => document.documentElement.classList.remove('menu-open')
  }, [open])

  const step = (n) => onChange((index + n + images.length) % images.length)

  return (
    <dialog
      ref={ref}
      className="lightbox"
      data-lenis-prevent
      aria-label={`Galeria ${title}`}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1)
        if (e.key === 'ArrowLeft') step(-1)
      }}
      onClick={(e) => e.target === ref.current && onChange(null)}
    >
      {open && (
        <>
          <Img name={images[index]} alt={`${title}, imagem ${index + 1}`} priority />
          <div className="lightbox__bar">
            <button onClick={() => step(-1)} aria-label="Imagem anterior">←</button>
            <span>{index + 1} / {images.length}</span>
            <button onClick={() => step(1)} aria-label="Próxima imagem">→</button>
            <button onClick={() => onChange(null)}>Fechar</button>
          </div>
        </>
      )}
    </dialog>
  )
}

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Heading from '../components/Heading.jsx'
import { FAQ } from '../data/site.js'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="duvidas" className="faq section">
      <Heading title="Dúvidas" />
      <div>
        {FAQ.map((f, i) => (
          <div key={f.q} className={`faq__item ${open === i ? 'is-open' : ''}`}>
            <h3>
              <button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q}
                <span className="faq__icon" aria-hidden="true" />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div id={`faq-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                  <p>{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  )
}

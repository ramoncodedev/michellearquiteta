import Reveal from '../components/Reveal.jsx'
import Img from '../components/Img.jsx'
import { PHONE_LABEL, waLink } from '../data/site.js'

const TYPES = ['Apartamento', 'Casa', 'Flat', 'Comercial']

export default function Contact() {
  const send = (e) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const text = [
      `Olá Michelle! Sou ${d.get('nome')}.`,
      `Imóvel: ${d.get('tipo')}${d.get('local') ? `, em ${d.get('local')}` : ''}.`,
      d.get('mensagem'),
    ].filter(Boolean).join('\n')
    window.open(waLink(text), '_blank', 'noopener')
  }

  return (
    <section id="contato" className="contact block block--sand">
      <Reveal className="contact__intro">
        <h2 className="title title--md">Vamos desenhar o seu espaço</h2>
        <p className="lead">Conte o que você imagina. A mensagem abre no WhatsApp, já escrita, para você revisar e enviar.</p>
        <div className="contact__who">
          <img src="/images/michelle-avatar.webp" alt="" width="240" height="240" loading="lazy" />
          <span>
            <strong>Michelle Padilha</strong>
            <small>{PHONE_LABEL}</small>
          </span>
        </div>
      </Reveal>
      <Reveal as="form" className="form" onSubmit={send} delay={0.1}>
        <div className="form__row">
          <label>Seu nome<input name="nome" required autoComplete="name" placeholder="Como posso te chamar?" /></label>
          <label>Bairro ou cidade<input name="local" placeholder="Ex.: Boa Viagem" /></label>
        </div>
        <fieldset>
          <legend>Tipo de imóvel</legend>
          {TYPES.map((t, i) => (
            <label key={t} className="chip">
              <input type="radio" name="tipo" value={t} defaultChecked={i === 0} />
              <span>{t}</span>
            </label>
          ))}
        </fieldset>
        <label>Sobre o projeto<textarea name="mensagem" rows="4" placeholder="Obra nova, reforma, ambientação… o que não pode faltar?" /></label>
        <button className="btn btn--dark btn--block" type="submit">Enviar pelo WhatsApp</button>
      </Reveal>
    </section>
  )
}

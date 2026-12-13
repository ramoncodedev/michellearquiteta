import Reveal from './Reveal.jsx'

export default function Heading({ title, text, as = 'h2' }) {
  const Tag = as
  return (
    <Reveal className="heading">
      <Tag className="title title--md">{title}</Tag>
      {text && <p className="lead">{text}</p>}
    </Reveal>
  )
}

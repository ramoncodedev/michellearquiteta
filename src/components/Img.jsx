import images from '../data/images.json'

export default function Img({ name, alt, sizes = '100vw', priority = false, className }) {
  const meta = images[name]
  return (
    <img
      className={className}
      src={`/images/${name}.webp`}
      srcSet={`/images/${name}-sm.webp ${meta.sw}w, /images/${name}.webp ${meta.w}w`}
      sizes={sizes}
      width={meta.w}
      height={meta.h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  )
}

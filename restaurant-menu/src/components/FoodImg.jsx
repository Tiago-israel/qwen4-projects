import { useState } from 'react'

const FALLBACK =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=70'

export default function FoodImg({ src, alt = '', fallback, className, ...rest }) {
  const [errored, setErrored] = useState(false)
  return (
    <img
      src={errored ? fallback || FALLBACK : src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setErrored(true)}
      {...rest}
    />
  )
}
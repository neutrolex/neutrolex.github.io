import logo from '../assets/logo.jpg'

/**
 * Solo el emblema circular del logo (sin el texto de abajo).
 * El fondo negro de la imagen desaparece con mix-blend-mode: screen.
 */
export default function Emblem({ className = '', alt = '' }) {
  return (
    <span
      className={`relative block aspect-square overflow-hidden rounded-full ${className}`}
      style={{ maskImage: 'radial-gradient(circle, #000 90%, transparent 100%)' }}
    >
      <img
        src={logo}
        alt={alt}
        className="pointer-events-none absolute max-w-none select-none mix-blend-screen"
        style={{ width: '142.2%', left: '-21.1%', top: '-11.8%' }}
        draggable="false"
      />
    </span>
  )
}

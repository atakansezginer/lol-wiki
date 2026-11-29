import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { img } from '../services/api'
import useScramble from '../hooks/useScramble'
import FavoriteButton from './FavoriteButton.jsx'

// champion card with 3D tilt, mouse light and name scramble
function ChampionCard({ champion, index = 0 }) {
  const card = useRef(null)
  const [hover, setHover] = useState(false)
  const name = useScramble(champion.name.toUpperCase(), hover)

  function onMove(e) {
    const box = card.current.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width
    const y = (e.clientY - box.top) / box.height
    card.current.style.transform = `perspective(800px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg)`
    card.current.style.setProperty('--x', x * 100 + '%')
    card.current.style.setProperty('--y', y * 100 + '%')
  }

  function onLeave() {
    setHover(false)
    card.current.style.transform = ''
  }

  return (
    <Link to={`/champions/${champion.id}`} className="animate-rise block" style={{ animationDelay: (index % 12) * 40 + 'ms' }}>
      <div
        ref={card}
        onMouseMove={onMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={onLeave}
        className="group relative aspect-[3/5] overflow-hidden border border-white/10 transition-transform duration-200 ease-out hover:border-gold"
      >
        <img
          src={img.loading(champion.id)}
          alt={champion.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        {/* light that follows the mouse */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100"
          style={{ background: 'radial-gradient(circle at var(--x) var(--y), rgba(200,170,110,0.35), transparent 50%)' }}
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-4 pt-16">
          <p className="font-display text-xl font-bold tracking-wider text-cream">{name}</p>
          <p className="text-xs capitalize text-cream/60">{champion.title}</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-gold">{champion.tags.join(' · ')}</p>
        </div>
        <FavoriteButton id={champion.id} className="absolute right-3 top-2" />
      </div>
    </Link>
  )
}

export default ChampionCard

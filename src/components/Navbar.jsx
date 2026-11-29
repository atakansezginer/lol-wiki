import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'

const links = [
  { to: '/champions', label: 'Champions' },
  { to: '/items', label: 'Items' },
  { to: '/runes', label: 'Runes' },
  { to: '/spells', label: 'Spells' },
  { to: '/lock-in', label: 'Lock In' },
  { to: '/compare', label: 'Compare' },
  { to: '/guess', label: 'Guess' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const { favorites } = useFavorites()
  const [baron, setBaron] = useState(false)
  const clicks = useRef([])

  // easter egg: click the logo 5 times fast to get the baron buff
  function onLogoClick() {
    setOpen(false)
    const now = Date.now()
    clicks.current = [...clicks.current.filter((t) => now - t < 2000), now]
    if (clicks.current.length >= 5 && !baron) {
      clicks.current = []
      setBaron(true)
      document.body.classList.add('baron')
      setTimeout(() => {
        document.body.classList.remove('baron')
        setBaron(false)
      }, 20000)
    }
  }

  const linkClass = ({ isActive }) =>
    'text-sm uppercase tracking-[0.2em] transition hover:text-gold ' + (isActive ? 'text-gold' : 'text-cream/70')

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-black/60 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link to="/" className="font-display text-lg font-black tracking-widest text-cream" onClick={onLogoClick}>
          RUNETERRA <span className="text-gold">CODEX</span>
          {baron && <span className="ml-3 align-middle text-[10px] tracking-[0.3em] text-gold">BARON BUFF</span>}
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <NavLink to="/favorites" className={linkClass}>
            ★ {favorites.length}
          </NavLink>
        </div>

        <button className="text-2xl text-cream md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? '✕' : '☰'}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-4 border-t border-white/5 bg-black px-4 py-6 md:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          <NavLink to="/favorites" className={linkClass} onClick={() => setOpen(false)}>
            Favorites ★ {favorites.length}
          </NavLink>
        </div>
      )}
    </header>
  )
}

export default Navbar

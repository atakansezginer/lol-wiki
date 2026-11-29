import { useEffect, useState } from 'react'

// region themes, unlocked with the best score from the guess game
const THEMES = [
  { id: 'gold', name: 'Hextech Gold', color: '#c8aa6e', need: 0 },
  { id: 'piltover', name: 'Piltover Blue', color: '#0ac8b9', need: 4 },
  { id: 'ionia', name: 'Ionia Pink', color: '#e88bb4', need: 9 },
  { id: 'noxus', name: 'Noxus Red', color: '#d13639', need: 15 },
  { id: 'shadow', name: 'Shadow Isles', color: '#3fd8a0', need: 23 },
]

function readBest() {
  try {
    return Number(localStorage.getItem('bestScore')) || 0
  } catch {
    return 0
  }
}

function ThemePicker() {
  const [best, setBest] = useState(readBest)
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'gold'
    } catch {
      return 'gold'
    }
  })

  // the guess game sends this event when a new best score is set
  useEffect(() => {
    const update = () => setBest(readBest())
    window.addEventListener('bestscore', update)
    return () => window.removeEventListener('bestscore', update)
  }, [])

  // the theme is a class on <html>, index.css changes the colors for it
  useEffect(() => {
    THEMES.forEach((t) => document.documentElement.classList.remove('theme-' + t.id))
    document.documentElement.classList.add('theme-' + theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const unlocked = THEMES.filter((t) => best >= t.need).length

  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="uppercase tracking-widest">
          Themes {unlocked}/{THEMES.length}
        </span>
        {THEMES.map((t) => {
          const open = best >= t.need
          return (
            <button
              key={t.id}
              onClick={() => open && setTheme(t.id)}
              title={open ? t.name : `${t.name} – reach ${t.need} points in Guess to unlock`}
              aria-label={t.name}
              className={
                'relative h-7 w-7 rounded-full border-2 transition ' +
                (theme === t.id ? 'border-white ' : 'border-transparent ') +
                (open ? 'hover:scale-110' : 'cursor-not-allowed opacity-30 grayscale')
              }
              style={{ background: t.color }}
            >
              {!open && <span className="absolute inset-0 flex items-center justify-center text-[11px] text-black">🔒</span>}
            </button>
          )
        })}
      </div>
      <p className="mt-2 text-[11px]">Play the Guess game to unlock more region themes.</p>
    </div>
  )
}

export default ThemePicker

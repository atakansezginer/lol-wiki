import { useEffect, useState } from 'react'

// region themes, each one changes the main accent color of the site
const THEMES = [
  { id: 'gold', name: 'Hextech Gold', color: '#c8aa6e' },
  { id: 'piltover', name: 'Piltover Blue', color: '#0ac8b9' },
  { id: 'noxus', name: 'Noxus Red', color: '#d13639' },
  { id: 'ionia', name: 'Ionia Pink', color: '#e88bb4' },
  { id: 'shadow', name: 'Shadow Isles', color: '#3fd8a0' },
]

function ThemePicker() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'gold'
    } catch {
      return 'gold'
    }
  })

  // the theme is a class on <html>, index.css changes the colors for it
  useEffect(() => {
    THEMES.forEach((t) => document.documentElement.classList.remove('theme-' + t.id))
    document.documentElement.classList.add('theme-' + theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
      <span className="uppercase tracking-widest">Theme</span>
      {THEMES.map((t) => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          title={t.name}
          aria-label={t.name}
          className={'h-6 w-6 rounded-full border-2 transition hover:scale-110 ' + (theme === t.id ? 'border-white' : 'border-transparent')}
          style={{ background: t.color }}
        />
      ))}
    </div>
  )
}

export default ThemePicker

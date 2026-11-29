import { createContext, useContext, useEffect, useRef, useState } from 'react'

const FavoritesContext = createContext()

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem('favorites')) || []
  } catch {
    return []
  }
}

const STREAK_NAMES = ['', '', 'DOUBLE KILL', 'TRIPLE KILL', 'QUADRA KILL', 'PENTAKILL']

// global favorites list, shared by cards, detail page and favorites page
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadSaved)
  // easter egg: adding favorites quickly works like a kill streak
  const [announce, setAnnounce] = useState(null)
  const streak = useRef({ count: 0, last: 0 })
  const hideTimer = useRef(null)

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  function countStreak() {
    const now = Date.now()
    const s = streak.current
    s.count = now - s.last < 4000 ? Math.min(s.count + 1, 5) : 1
    s.last = now
    if (s.count >= 2) {
      setAnnounce(STREAK_NAMES[s.count])
      clearTimeout(hideTimer.current)
      hideTimer.current = setTimeout(() => setAnnounce(null), 1600)
    }
    if (s.count === 5) s.count = 0
  }

  function toggleFavorite(id) {
    if (!favorites.includes(id)) countStreak()
    setFavorites((list) => (list.includes(id) ? list.filter((f) => f !== id) : [...list, id]))
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
      {announce && (
        <div key={announce} className="animate-rise pointer-events-none fixed inset-x-0 top-1/3 z-[80] text-center">
          <p className="font-display text-5xl font-black tracking-widest text-red-500 drop-shadow-[0_0_20px_rgba(255,0,0,0.6)] md:text-7xl">
            {announce}
          </p>
        </div>
      )}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}

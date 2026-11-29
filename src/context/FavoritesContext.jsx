import { createContext, useContext, useEffect, useState } from 'react'

const FavoritesContext = createContext()

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem('favorites')) || []
  } catch {
    return []
  }
}

// global favorites list, shared by cards, detail page and favorites page
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadSaved)

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  function toggleFavorite(id) {
    setFavorites((list) => (list.includes(id) ? list.filter((f) => f !== id) : [...list, id]))
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}

import { useFavorites } from '../context/FavoritesContext.jsx'

function FavoriteButton({ id, className = '' }) {
  const { favorites, toggleFavorite } = useFavorites()
  const isFav = favorites.includes(id)

  return (
    <button
      onClick={(e) => {
        // the card is a link, so stop it from opening the page
        e.preventDefault()
        toggleFavorite(id)
      }}
      className={'text-2xl transition hover:scale-125 ' + (isFav ? 'text-gold' : 'text-cream/40') + ' ' + className}
      aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
    >
      {isFav ? '★' : '☆'}
    </button>
  )
}

export default FavoriteButton

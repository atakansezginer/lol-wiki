import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { getChampions } from '../services/api'
import { useFavorites } from '../context/FavoritesContext.jsx'
import Loader from '../components/Loader.jsx'
import ErrorBox from '../components/ErrorBox.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ChampionCard from '../components/ChampionCard.jsx'

function Favorites() {
  const { favorites } = useFavorites()
  const { data: champions, loading, error } = useFetch(getChampions, [])

  if (loading) return <Loader />
  if (error) return <ErrorBox message={error} />

  const list = champions.filter((c) => favorites.includes(c.id))

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 md:px-8">
      <PageHeader kicker="Your picks" title="FAVORITES" text="Champions you starred. They are saved in your browser." />
      {list.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-cream/50">You have no favorite champions yet.</p>
          <Link to="/champions" className="mt-4 inline-block text-gold hover:underline">
            Find one →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {list.map((c, i) => (
            <ChampionCard key={c.id} champion={c} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites

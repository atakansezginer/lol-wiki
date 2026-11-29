import { useMemo, useState, useTransition } from 'react'
import useFetch from '../hooks/useFetch'
import { getChampions } from '../services/api'
import Loader from '../components/Loader.jsx'
import ErrorBox from '../components/ErrorBox.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SearchBar from '../components/SearchBar.jsx'
import FilterChips from '../components/FilterChips.jsx'
import ChampionCard from '../components/ChampionCard.jsx'
import LoadMore from '../components/LoadMore.jsx'

const ROLES = ['Assassin', 'Fighter', 'Mage', 'Marksman', 'Support', 'Tank']
const PAGE_SIZE = 20

function Champions() {
  const { data: champions, loading, error } = useFetch(getChampions, [])
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [role, setRole] = useState('All')
  const [shown, setShown] = useState(PAGE_SIZE)
  const [isPending, startTransition] = useTransition()

  // input updates right away, the heavy filtering is marked as non-urgent
  function handleSearch(value) {
    setSearch(value)
    startTransition(() => {
      setQuery(value)
      setShown(PAGE_SIZE)
    })
  }

  function handleRole(value) {
    setRole(value)
    setShown(PAGE_SIZE)
  }

  const filtered = useMemo(() => {
    if (!champions) return []
    return champions.filter((c) => {
      const matchName = c.name.toLowerCase().includes(query.toLowerCase())
      const matchRole = role === 'All' || c.tags.includes(role)
      return matchName && matchRole
    })
  }, [champions, query, role])

  if (loading) return <Loader text="Summoning champions..." />
  if (error) return <ErrorBox message={error} />

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 md:px-8">
      <PageHeader kicker={`${champions.length} legends`} title="CHAMPIONS" text="Pick a champion to read their story, abilities and every skin." />

      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SearchBar value={search} onChange={handleSearch} placeholder="Search a champion..." />
        <FilterChips options={ROLES} active={role} onSelect={handleRole} />
      </div>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-cream/50">No champion matches your search.</p>
      ) : (
        <div className={'grid grid-cols-2 gap-4 transition-opacity sm:grid-cols-3 lg:grid-cols-5 ' + (isPending ? 'opacity-50' : '')}>
          {filtered.slice(0, shown).map((c, i) => (
            <ChampionCard key={c.id} champion={c} index={i} />
          ))}
        </div>
      )}

      <LoadMore shown={Math.min(shown, filtered.length)} total={filtered.length} onClick={() => setShown(shown + PAGE_SIZE)} />
    </div>
  )
}

export default Champions

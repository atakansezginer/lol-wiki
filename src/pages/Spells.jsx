import { useState } from 'react'
import useFetch from '../hooks/useFetch'
import useVersion from '../hooks/useVersion'
import { getSummonerSpells, img } from '../services/api'
import Loader from '../components/Loader.jsx'
import ErrorBox from '../components/ErrorBox.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SearchBar from '../components/SearchBar.jsx'

function Spells() {
  const version = useVersion()
  const { data: spells, loading, error } = useFetch(getSummonerSpells, [])
  const [search, setSearch] = useState('')

  if (loading || !version) return <Loader text="Charging spells..." />
  if (error) return <ErrorBox message={error} />

  const filtered = spells
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.summonerLevel - b.summonerLevel)

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 md:px-8">
      <PageHeader kicker={`${spells.length} spells`} title="SUMMONER SPELLS" text="Every summoner takes two of these into a game." />

      <div className="mb-10">
        <SearchBar value={search} onChange={setSearch} placeholder="Search a spell..." />
      </div>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-cream/50">No spell matches your search.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((s, i) => (
            <div
              key={s.id}
              className="animate-rise flex gap-5 border border-white/10 p-5 transition hover:border-gold"
              style={{ animationDelay: i * 50 + 'ms' }}
            >
              <img src={img.spell(version, s.image.full)} alt={s.name} className="h-16 w-16 shrink-0 border border-gold-dark" />
              <div>
                <p className="font-display text-xl text-cream">{s.name}</p>
                <p className="text-xs text-gold">
                  Cooldown {s.cooldownBurn}s · unlocks at level {s.summonerLevel}
                </p>
                <p className="mt-2 text-sm text-cream/70">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Spells

import { useEffect, useMemo, useState } from 'react'
import useFetch from '../hooks/useFetch'
import useVersion from '../hooks/useVersion'
import { getItems, img } from '../services/api'
import Loader from '../components/Loader.jsx'
import ErrorBox from '../components/ErrorBox.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SearchBar from '../components/SearchBar.jsx'
import FilterChips from '../components/FilterChips.jsx'
import LoadMore from '../components/LoadMore.jsx'
import Modal from '../components/Modal.jsx'
import BuildBar from '../components/BuildBar.jsx'

// friendly names for the api tags
const CATEGORIES = {
  Damage: 'Damage',
  SpellDamage: 'Ability Power',
  Health: 'Health',
  Armor: 'Armor',
  SpellBlock: 'Magic Resist',
  AttackSpeed: 'Attack Speed',
  CriticalStrike: 'Crit',
  Boots: 'Boots',
  Consumable: 'Consumable',
}
const PAGE_SIZE = 30

function Items() {
  const version = useVersion()
  const { data: items, loading, error } = useFetch(getItems, [])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('gold-desc')
  const [shown, setShown] = useState(PAGE_SIZE)
  const [selected, setSelected] = useState(null)
  // the build is saved as item ids so it stays after a refresh
  const [buildIds, setBuildIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('itemBuild')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('itemBuild', JSON.stringify(buildIds))
  }, [buildIds])

  const build = useMemo(() => {
    if (!items) return []
    return buildIds.map((id) => items.find((item) => item.id === id)).filter(Boolean)
  }, [items, buildIds])

  function addToBuild(item) {
    if (buildIds.length >= 6) return
    setBuildIds([...buildIds, item.id])
    setSelected(null)
  }

  function removeFromBuild(index) {
    setBuildIds(buildIds.filter((_, i) => i !== index))
  }

  const filtered = useMemo(() => {
    if (!items) return []
    const key = Object.keys(CATEGORIES).find((k) => CATEGORIES[k] === category)
    const list = items.filter(
      (item) => item.name.toLowerCase().includes(search.toLowerCase()) && (category === 'All' || item.tags.includes(key))
    )
    return list.sort((a, b) => (sort === 'gold-desc' ? b.gold.total - a.gold.total : sort === 'gold-asc' ? a.gold.total - b.gold.total : a.name.localeCompare(b.name)))
  }, [items, search, category, sort])

  if (loading || !version) return <Loader text="Opening the shop..." />
  if (error) return <ErrorBox message={error} />

  return (
    <div className="mx-auto max-w-7xl px-4 pb-40 pt-32 md:px-8">
      <PageHeader kicker={`${items.length} items in the shop`} title="ITEMS" text="Click an item to see its full stats and what it builds into." />

      <div className="mb-10 flex flex-col gap-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SearchBar
            value={search}
            onChange={(v) => {
              setSearch(v)
              setShown(PAGE_SIZE)
            }}
            placeholder="Search an item..."
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-cream/20 bg-black px-4 py-2 text-sm text-cream focus:border-gold focus:outline-none"
          >
            <option value="gold-desc">Most expensive</option>
            <option value="gold-asc">Cheapest</option>
            <option value="name">A to Z</option>
          </select>
        </div>
        <FilterChips
          options={Object.values(CATEGORIES)}
          active={category}
          onSelect={(c) => {
            setCategory(c)
            setShown(PAGE_SIZE)
          }}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-cream/50">No item matches your search.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {filtered.slice(0, shown).map((item, i) => (
            <button
              key={item.id}
              onClick={() => setSelected(item)}
              className="animate-rise group flex flex-col items-center gap-3 border border-white/10 p-4 text-center transition hover:border-gold hover:bg-gold/5"
              style={{ animationDelay: (i % 12) * 30 + 'ms' }}
            >
              <img src={img.item(version, item.image.full)} alt={item.name} loading="lazy" className="h-14 w-14 transition group-hover:scale-110" />
              <p className="text-sm leading-tight text-cream">{item.name}</p>
              <p className="text-xs text-gold">{item.gold.total} gold</p>
            </button>
          ))}
        </div>
      )}

      <LoadMore shown={Math.min(shown, filtered.length)} total={filtered.length} onClick={() => setShown(shown + PAGE_SIZE)} />

      {selected && (
        <Modal onClose={() => setSelected(null)}>
          <div className="flex items-center gap-4">
            <img src={img.item(version, selected.image.full)} alt={selected.name} className="h-16 w-16 border border-gold" />
            <div>
              <p className="font-display text-2xl text-cream">{selected.name}</p>
              <p className="text-sm text-gold">
                {selected.gold.total} gold · sells for {selected.gold.sell}
              </p>
            </div>
          </div>
          {selected.plaintext && <p className="mt-4 italic text-cream/60">{selected.plaintext}</p>}
          {/* the api sends the description as html */}
          <div className="item-desc mt-4 text-sm leading-relaxed text-cream/80" dangerouslySetInnerHTML={{ __html: selected.description }} />
          {selected.from && (
            <div className="mt-6">
              <p className="mb-2 text-xs uppercase tracking-widest text-cream/50">Built from</p>
              <div className="flex gap-2">
                {selected.from.map((id, i) => (
                  <img key={id + i} src={img.item(version, id + '.png')} alt="" className="h-10 w-10 border border-white/10" />
                ))}
              </div>
            </div>
          )}
          <button
            onClick={() => addToBuild(selected)}
            disabled={buildIds.length >= 6}
            className="mt-6 w-full bg-gold py-3 font-display tracking-widest text-black hover:bg-cream disabled:opacity-40"
          >
            {buildIds.length >= 6 ? 'BUILD IS FULL (6/6)' : `ADD TO BUILD (${buildIds.length}/6)`}
          </button>
        </Modal>
      )}

      <BuildBar build={build} version={version} onRemove={removeFromBuild} onClear={() => setBuildIds([])} />
    </div>
  )
}

export default Items

import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { getChampions, img } from '../services/api'
import Loader from '../components/Loader.jsx'
import ErrorBox from '../components/ErrorBox.jsx'
import PageHeader from '../components/PageHeader.jsx'
import RadarChart from '../components/RadarChart.jsx'

const BLUE = '#49aab9'
const RED = '#d44242'

// growth formula Riot uses for stats per level
function growth(level) {
  return (level - 1) * (0.7025 + 0.0175 * (level - 1))
}

// stats of a champion at a given level
function statsAt(champ, level) {
  const s = champ.stats
  const g = growth(level)
  return {
    Health: s.hp + s.hpperlevel * g,
    Mana: s.mp + s.mpperlevel * g,
    'Attack Damage': s.attackdamage + s.attackdamageperlevel * g,
    'Attack Speed': s.attackspeed * (1 + (s.attackspeedperlevel * g) / 100),
    Armor: s.armor + s.armorperlevel * g,
    'Magic Resist': s.spellblock + s.spellblockperlevel * g,
    'Health Regen': s.hpregen + s.hpregenperlevel * g,
    'Move Speed': s.movespeed,
    'Attack Range': s.attackrange,
  }
}

function format(name, value) {
  return name === 'Attack Speed' ? value.toFixed(3) : Math.round(value)
}

// dropdown + portrait for one side
function ChampionPicker({ champions, value, onChange, color }) {
  const champ = champions.find((c) => c.id === value)
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative h-72 w-48 overflow-hidden border-2" style={{ borderColor: color }}>
        <img key={value} src={img.loading(value)} alt={champ.name} className="animate-rise h-full w-full object-cover" />
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-48 border bg-black px-3 py-2 text-cream focus:outline-none"
        style={{ borderColor: color }}
      >
        {champions.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <p className="text-xs capitalize text-cream/50">{champ.title}</p>
    </div>
  )
}

function Compare() {
  const { data: champions, loading, error } = useFetch(getChampions, [])
  // champions are kept in the url so a comparison can be shared
  const [params, setParams] = useSearchParams()
  const [level, setLevel] = useState(1)

  if (loading) return <Loader text="Preparing the arena..." />
  if (error) return <ErrorBox message={error} />

  const leftId = params.get('a') || 'Garen'
  const rightId = params.get('b') || 'Darius'
  const left = champions.find((c) => c.id === leftId) || champions[0]
  const right = champions.find((c) => c.id === rightId) || champions[1]

  function update(side, id) {
    const next = { a: left.id, b: right.id }
    next[side] = id
    setParams(next)
  }

  function randomize() {
    const r = () => champions[Math.floor(Math.random() * champions.length)].id
    setParams({ a: r(), b: r() })
  }

  const leftStats = statsAt(left, level)
  const rightStats = statsAt(right, level)

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-32 md:px-8">
      <PageHeader kicker="Head to head" title="COMPARE" text="Pick two champions and slide the level to see how their stats grow." />

      <div className="grid items-center gap-10 md:grid-cols-3">
        <ChampionPicker champions={champions} value={left.id} onChange={(id) => update('a', id)} color={BLUE} />

        <div className="flex flex-col items-center gap-4">
          <RadarChart
            labels={['Attack', 'Defense', 'Magic', 'Difficulty']}
            series={[
              { color: BLUE, values: [left.info.attack, left.info.defense, left.info.magic, left.info.difficulty] },
              { color: RED, values: [right.info.attack, right.info.defense, right.info.magic, right.info.difficulty] },
            ]}
          />
          <p className="font-display text-3xl text-gold">VS</p>
          <button onClick={randomize} className="text-xs uppercase tracking-widest text-cream/50 hover:text-gold">
            Random matchup
          </button>
        </div>

        <ChampionPicker champions={champions} value={right.id} onChange={(id) => update('b', id)} color={RED} />
      </div>

      {/* level slider */}
      <div className="mx-auto mt-16 max-w-xl">
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-cream/50">Level</span>
          <span className="font-display text-2xl text-gold">{level}</span>
        </div>
        <input type="range" min="1" max="18" value={level} onChange={(e) => setLevel(Number(e.target.value))} className="w-full accent-[#c8aa6e]" />
      </div>

      {/* stat bars */}
      <div className="mt-12 space-y-5">
        {Object.keys(leftStats).map((name) => {
          const a = leftStats[name]
          const b = rightStats[name]
          const max = Math.max(a, b) || 1
          return (
            <div key={name}>
              <div className="mb-1 grid grid-cols-3 text-sm">
                <span className={a >= b ? 'font-bold text-cream' : 'text-cream/50'}>{format(name, a)}</span>
                <span className="text-center text-xs uppercase tracking-widest text-cream/50">{name}</span>
                <span className={'text-right ' + (b >= a ? 'font-bold text-cream' : 'text-cream/50')}>{format(name, b)}</span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                <div className="flex justify-end bg-white/5">
                  <div className="h-2 transition-all duration-300" style={{ width: (a / max) * 100 + '%', background: BLUE }} />
                </div>
                <div className="bg-white/5">
                  <div className="h-2 transition-all duration-300" style={{ width: (b / max) * 100 + '%', background: RED }} />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Compare

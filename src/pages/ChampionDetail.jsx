import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useVersion from '../hooks/useVersion'
import { getChampion, img } from '../services/api'
import Loader from '../components/Loader.jsx'
import ErrorBox from '../components/ErrorBox.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'
import ScrambleText from '../components/ScrambleText.jsx'
import ChampionArt from '../components/ChampionArt.jsx'

// ability descriptions come with small html tags, strip them for plain text
function clean(text) {
  return text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

const KEYS = ['Q', 'W', 'E', 'R']

function ChampionDetail() {
  const { id } = useParams()
  const version = useVersion()
  const { data: champ, loading, error } = useFetch(() => getChampion(id), [id])
  const [skin, setSkin] = useState(0)
  const [ability, setAbility] = useState('P')

  if (loading || !version) return <Loader text="Reading the archives..." />
  if (error) return <ErrorBox message={error} />

  const currentSkin = champ.skins[skin]
  const abilities = [
    { key: 'P', name: champ.passive.name, desc: champ.passive.description, icon: img.passive(version, champ.passive.image.full) },
    ...champ.spells.map((s, i) => ({
      key: KEYS[i],
      name: s.name,
      desc: s.description,
      icon: img.spell(version, s.image.full),
      cooldown: s.cooldownBurn,
    })),
  ]
  const activeAbility = abilities.find((a) => a.key === ability)

  return (
    <div>
      {/* splash header, changes with the selected skin */}
      <section className="relative flex h-[85vh] items-end overflow-hidden">
        <ChampionArt
          key={currentSkin.num}
          id={champ.id}
          num={currentSkin.num}
          alt={currentSkin.name}
          className="animate-rise absolute inset-0 h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-12 md:px-8">
          <Link to="/champions" className="text-sm text-cream/50 hover:text-gold">
            ← All champions
          </Link>
          <p className="mt-6 text-xs uppercase tracking-[0.4em] text-gold">{champ.tags.join(' · ')}</p>
          <div className="flex items-center gap-4">
            <h1 className="break-words font-display text-5xl font-black text-cream sm:text-6xl md:text-9xl">
              <ScrambleText text={champ.name.toUpperCase()} />
            </h1>
            <FavoriteButton id={champ.id} className="text-4xl" />
          </div>
          <p className="font-display text-xl capitalize text-cream/80">{champ.title}</p>
          <p className="mt-2 text-sm text-gold">{currentSkin.num === 0 ? 'Default skin' : currentSkin.name}</p>
        </div>
      </section>

      {/* min-w-0 stops the long skin row from stretching the grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-4 py-16 md:px-8 lg:grid-cols-3 [&>*]:min-w-0">
        {/* lore */}
        <section className="lg:col-span-2">
          <h2 className="mb-4 font-display text-3xl text-gold">Lore</h2>
          <p className="leading-relaxed text-cream/80">{champ.lore}</p>
        </section>

        {/* quick info */}
        <section>
          <h2 className="mb-4 font-display text-3xl text-gold">Profile</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-cream/50">Resource</span>
              <span>{champ.partype || 'None'}</span>
            </li>
            <li className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-cream/50">Attack range</span>
              <span>{champ.stats.attackrange}</span>
            </li>
            <li className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-cream/50">Move speed</span>
              <span>{champ.stats.movespeed}</span>
            </li>
            {['attack', 'defense', 'magic', 'difficulty'].map((k) => (
              <li key={k}>
                <div className="mb-1 flex justify-between capitalize">
                  <span className="text-cream/50">{k}</span>
                  <span>{champ.info[k]}/10</span>
                </div>
                <div className="h-1 bg-white/10">
                  <div className="h-1 bg-gold" style={{ width: champ.info[k] * 10 + '%' }} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* abilities */}
        <section className="lg:col-span-3">
          <h2 className="mb-6 font-display text-3xl text-gold">Abilities</h2>
          <div className="flex flex-wrap gap-3">
            {abilities.map((a) => (
              <button
                key={a.key}
                onClick={() => setAbility(a.key)}
                className={'relative border-2 transition ' + (ability === a.key ? 'border-gold' : 'border-transparent opacity-60 hover:opacity-100')}
              >
                <img src={a.icon} alt={a.name} className="h-16 w-16" />
                <span className="absolute bottom-0 right-0 bg-black px-1 text-xs text-gold">{a.key}</span>
              </button>
            ))}
          </div>
          <div key={ability} className="animate-rise mt-6 max-w-3xl border-l-2 border-gold pl-6">
            <p className="font-display text-2xl text-cream">{activeAbility.name}</p>
            {activeAbility.cooldown && <p className="text-xs text-gold">Cooldown: {activeAbility.cooldown}s</p>}
            <p className="mt-3 text-cream/70">{clean(activeAbility.desc)}</p>
          </div>
        </section>

        {/* skins */}
        <section className="lg:col-span-3">
          <h2 className="mb-6 font-display text-3xl text-gold">Skins ({champ.skins.length})</h2>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {champ.skins.map((s, i) => (
              <button
                key={s.id}
                onClick={() => {
                  setSkin(i)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className={'shrink-0 border-2 text-left transition ' + (skin === i ? 'border-gold' : 'border-transparent hover:border-gold/50')}
              >
                <img src={img.loading(champ.id, s.num)} alt={s.name} loading="lazy" className="h-64 w-36 object-cover" />
                <p className="w-36 truncate bg-black p-2 text-xs">{s.num === 0 ? 'Default' : s.name}</p>
              </button>
            ))}
          </div>
        </section>

        {/* tips */}
        {(champ.allytips.length > 0 || champ.enemytips.length > 0) && (
          <section className="grid gap-8 md:grid-cols-2 lg:col-span-3">
            <div>
              <h3 className="mb-3 font-display text-xl text-gold">Playing as {champ.name}</h3>
              <ul className="list-disc space-y-2 pl-5 text-sm text-cream/70">
                {champ.allytips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-3 font-display text-xl text-gold">Playing against {champ.name}</h3>
              <ul className="list-disc space-y-2 pl-5 text-sm text-cream/70">
                {champ.enemytips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default ChampionDetail

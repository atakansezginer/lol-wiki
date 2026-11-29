import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { getChampions } from '../services/api'
import ScrambleText from '../components/ScrambleText.jsx'
import ChampionArt from '../components/ChampionArt.jsx'

// sections that stack on top of each other while scrolling
const sections = [
  { to: '/champions', title: 'Champions', text: 'Every champion of Runeterra with lore, abilities and skins.', splash: 'Jinx' },
  { to: '/items', title: 'Items', text: 'The full shop of the Rift. Gold, stats and what each item builds into.', splash: 'Gangplank' },
  { to: '/runes', title: 'Runes', text: 'Five paths of power: Precision, Domination, Sorcery, Resolve and Inspiration.', splash: 'Ryze' },
  { to: '/spells', title: 'Summoner Spells', text: 'Flash, Ignite and the rest of the spells every summoner brings.', splash: 'Ezreal' },
]

function Home() {
  const { data: champions } = useFetch(getChampions, [])

  // pick a random champion for the hero once the list arrives
  const hero = useMemo(() => {
    if (!champions) return null
    return champions[Math.floor(Math.random() * champions.length)]
  }, [champions])

  return (
    <div>
      {/* hero */}
      <section className="relative flex h-screen items-end overflow-hidden">
        {hero && (
          <ChampionArt id={hero.id} alt={hero.name} className="animate-rise absolute inset-0 h-full w-full object-cover object-top" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30" />

        {/* giant moving text */}
        <div className="pointer-events-none absolute top-1/3 w-full overflow-hidden opacity-10">
          <div className="animate-marquee flex w-max whitespace-nowrap font-display text-[18vw] font-black leading-none">
            <span className="pr-16">RUNETERRA · RUNETERRA ·</span>
            <span className="pr-16">RUNETERRA · RUNETERRA ·</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 md:px-8">
          <p className="mb-4 text-xs uppercase tracking-[0.5em] text-gold">The League of Legends Wiki</p>
          <h1 className="font-display text-5xl font-black leading-none text-cream sm:text-6xl md:text-9xl">
            <ScrambleText text="WELCOME," />
            <br />
            <ScrambleText text="SUMMONER" className="text-gold" />
          </h1>
          <p className="mt-6 max-w-xl text-cream/70">
            Runeterra is a world of magic, war and ancient powers. Here you can explore its champions, the items they
            fight with, the runes that shape them and the spells every summoner carries into the Rift.
          </p>
          {hero && (
            <Link to={`/champions/${hero.id}`} className="mt-8 inline-block text-sm text-cream/50 hover:text-gold">
              Background: {hero.name}, {hero.title} →
            </Link>
          )}
        </div>
      </section>

      {/* stacking sections */}
      {sections.map((s, i) => (
        // stacking effect only on bigger screens, on phones the sections just follow each other
        <section key={s.to} className="relative flex min-h-[70vh] items-center overflow-hidden border-t border-gold/30 bg-black py-16 md:sticky md:top-0 md:h-screen">

          <ChampionArt id={s.splash} className="absolute inset-0 h-full w-full object-cover object-top opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          <div className="relative mx-auto w-full max-w-7xl px-4 md:px-8">
            <p className="font-display text-gold">0{i + 1}</p>
            <h2 className="mt-2 break-words font-display text-4xl font-black text-cream sm:text-6xl md:text-8xl">
              <ScrambleText text={s.title.toUpperCase()} />
            </h2>
            <p className="mt-4 max-w-md text-cream/70">{s.text}</p>
            <Link
              to={s.to}
              className="mt-8 inline-block border border-gold px-8 py-3 font-display tracking-[0.3em] text-gold transition hover:bg-gold hover:text-black"
            >
              EXPLORE
            </Link>
          </div>
        </section>
      ))}
    </div>
  )
}

export default Home

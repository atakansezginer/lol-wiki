import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useVersion from '../hooks/useVersion'
import { getChampions, img, sound as champSound } from '../services/api'
import { playLockIn, playSelect, playTick, setMuted } from '../services/sound'
import Loader from '../components/Loader.jsx'
import ErrorBox from '../components/ErrorBox.jsx'
import FilterChips from '../components/FilterChips.jsx'

const ROLES = ['Assassin', 'Fighter', 'Mage', 'Marksman', 'Support', 'Tank']
const PICK_TIME = 30

// champion select screen like in the game client
function LockIn() {
  const navigate = useNavigate()
  const version = useVersion()
  const { data: champions, loading, error } = useFetch(getChampions, [])

  const [selected, setSelected] = useState(null)
  const [locked, setLocked] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [timeLeft, setTimeLeft] = useState(PICK_TIME)
  const [search, setSearch] = useState('')
  const [role, setRole] = useState('All')
  const [sound, setSound] = useState(true)
  const timer = useRef(null)
  const audio = useRef(null)

  // plays a real champion sound, stops the one before it
  function playClip(url, fallback) {
    if (!sound) return
    if (audio.current) audio.current.pause()
    audio.current = new Audio(url)
    audio.current.volume = 0.6
    audio.current.play().catch(() => fallback && fallback())
  }

  // stop sounds when leaving the page
  useEffect(() => {
    return () => audio.current && audio.current.pause()
  }, [])

  const filtered = useMemo(() => {
    if (!champions) return []
    return champions.filter(
      (c) => c.name.toLowerCase().includes(search.toLowerCase()) && (role === 'All' || c.tags.includes(role))
    )
  }, [champions, search, role])

  // countdown, stops when the champion is locked
  useEffect(() => {
    if (locked || !champions) return
    timer.current = setInterval(() => {
      setTimeLeft((t) => t - 1)
    }, 1000)
    return () => clearInterval(timer.current)
  }, [locked, champions])

  // tick sound for the last seconds, random pick when time runs out
  useEffect(() => {
    if (locked || !champions) return
    if (timeLeft <= 5 && timeLeft > 0) playTick()
    if (timeLeft <= 0) {
      const pick = selected || champions[Math.floor(Math.random() * champions.length)]
      lockIn(pick)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft])

  useEffect(() => {
    setMuted(!sound)
  }, [sound])

  function choose(champ) {
    if (locked) return
    // in-game pick sound, falls back to my synth click if it can not load
    playClip(champSound.pick(champ.key), playSelect)
    setSelected(champ)
  }

  function lockIn(champ = selected) {
    if (!champ) return
    clearInterval(timer.current)
    setSelected(champ)
    setLocked(true)
    playLockIn()
    // the champion says their pick line
    playClip(champSound.voice(champ.key))
  }

  function reset() {
    setLocked(false)
    setSelected(null)
    setTimeLeft(PICK_TIME)
  }

  function goToChampion() {
    setLeaving(true)
    setTimeout(() => navigate(`/champions/${selected.id}`), 700)
  }

  if (loading || !version) return <Loader text="Entering champion select..." />
  if (error) return <ErrorBox message={error} />

  return (
    <div className="relative min-h-screen overflow-hidden bg-ink pt-20">
      {/* background splash of the hovered champion */}
      {selected && (
        <img
          key={selected.id}
          src={img.splash(selected.id)}
          alt=""
          className={'absolute inset-0 h-full w-full object-cover transition duration-700 ' + (locked ? 'opacity-70 scale-105' : 'opacity-25')}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />

      {/* gold flash when locked */}
      {locked && <div className="animate-flash pointer-events-none absolute inset-0 z-30 bg-gold/60" />}
      {/* black screen when leaving to the detail page */}
      <div className={'pointer-events-none fixed inset-0 z-50 bg-black transition-opacity duration-700 ' + (leaving ? 'opacity-100' : 'opacity-0')} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 md:px-8">
        {/* top bar */}
        <div className="flex items-center justify-between border-b border-gold-dark py-4">
          <p className="font-display text-sm tracking-[0.3em] text-gold">CHOOSE YOUR CHAMPION</p>
          <div className="flex items-center gap-4">
            <button onClick={() => setSound(!sound)} className="text-xs uppercase tracking-widest text-cream/60 hover:text-gold">
              Sound: {sound ? 'on' : 'off'}
            </button>
            <p className={'font-display text-4xl ' + (timeLeft <= 5 && !locked ? 'text-red-400' : 'text-cream')}>{locked ? '✓' : timeLeft}</p>
          </div>
        </div>
        {/* timer bar */}
        <div className="h-0.5 bg-white/10">
          <div className="h-0.5 bg-gold transition-all duration-1000 ease-linear" style={{ width: (timeLeft / PICK_TIME) * 100 + '%' }} />
        </div>

        {!locked ? (
          <>
            {/* short explanation of this page */}
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-cream/60">
              This is a copy of the champion select screen you see before every match. You have 30 seconds: pick a champion
              to hear their in-game sound, then press <b className="text-gold">LOCK IN</b> to hear their voice line and see a quick profile.
              If time runs out, a champion is picked for you. A fun way to discover new champions.
            </p>
            <div className="my-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="border border-gold-dark bg-ink/80 px-4 py-2 text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none md:w-64"
              />
              <FilterChips options={ROLES} active={role} onSelect={setRole} />
            </div>

            {/* champion grid */}
            <div className="grid max-h-[34vh] grid-cols-5 gap-2 overflow-y-auto border border-gold-dark/50 bg-ink/70 p-3 sm:grid-cols-8 lg:grid-cols-12">
              {filtered.map((c) => (
                <button
                  key={c.id}
                  onClick={() => choose(c)}
                  title={c.name}
                  className={'border-2 transition ' + (selected?.id === c.id ? 'scale-110 border-gold' : 'border-transparent hover:border-gold/50')}
                >
                  <img src={img.champIcon(version, c.image.full)} alt={c.name} loading="lazy" className="w-full" />
                </button>
              ))}
            </div>

            {/* selected champion + lock in button */}
            <div className="mt-4 flex flex-col items-center gap-2">
              <p className="h-12 font-display text-4xl text-cream">{selected ? selected.name.toUpperCase() : ''}</p>
              <p className="h-5 text-sm capitalize text-gold">{selected?.title}</p>
              <button
                onClick={() => lockIn()}
                disabled={!selected}
                className="mt-2 border-2 border-gold bg-[#1e282d] px-16 py-4 font-display text-xl tracking-[0.4em] text-cream transition hover:bg-gold hover:text-black disabled:opacity-30 disabled:hover:bg-[#1e282d] disabled:hover:text-cream"
              >
                LOCK IN
              </button>
            </div>
          </>
        ) : (
          /* profile card after locking */
          <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
            <p className="animate-rise font-display text-sm tracking-[0.6em] text-gold">LOCKED IN</p>
            <h1 className="animate-rise font-display text-6xl font-black text-cream md:text-8xl" style={{ animationDelay: '0.2s' }}>
              {selected.name.toUpperCase()}
            </h1>
            <p className="animate-rise font-display text-xl capitalize text-cream/80" style={{ animationDelay: '0.3s' }}>
              {selected.title}
            </p>

            <div className="animate-rise mt-10 w-full max-w-md border border-gold-dark bg-ink/90 p-6 text-left" style={{ animationDelay: '0.6s' }}>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">{selected.tags.join(' · ')}</p>
              <p className="mt-3 text-sm text-cream/70">{selected.blurb}</p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                {['attack', 'defense', 'magic', 'difficulty'].map((k) => (
                  <div key={k}>
                    <div className="mb-1 flex justify-between capitalize text-cream/60">
                      <span>{k}</span>
                      <span>{selected.info[k]}</span>
                    </div>
                    <div className="h-1 bg-white/10">
                      <div className="h-1 bg-gold" style={{ width: selected.info[k] * 10 + '%' }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <button onClick={goToChampion} className="flex-1 bg-gold py-3 font-display tracking-widest text-black hover:bg-cream">
                  VIEW CHAMPION
                </button>
                <button onClick={reset} className="flex-1 border border-gold py-3 font-display tracking-widest text-gold hover:bg-gold/10">
                  PICK AGAIN
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default LockIn

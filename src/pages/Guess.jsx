import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { getChampions, img } from '../services/api'
import { playCorrect, playWrong } from '../services/sound'
import Loader from '../components/Loader.jsx'
import ErrorBox from '../components/ErrorBox.jsx'
import PageHeader from '../components/PageHeader.jsx'

// blur for each try, every wrong answer makes the picture clearer
// casual has 4 options so it only gets 2 tries, otherwise you could never lose
const BLUR = {
  choice: [36, 14],
  type: [36, 22, 12, 5],
}

// lol ranked tiers, minimum score for each one
const RANKS = [
  { name: 'Iron', min: 0, color: '#6b5b55' },
  { name: 'Bronze', min: 2, color: '#a0715e' },
  { name: 'Silver', min: 4, color: '#a5b0b8' },
  { name: 'Gold', min: 6, color: '#d9a74a' },
  { name: 'Platinum', min: 9, color: '#4fa69b' },
  { name: 'Emerald', min: 12, color: '#2dbb74' },
  { name: 'Diamond', min: 15, color: '#7f8cff' },
  { name: 'Master', min: 19, color: '#b45ce6' },
  { name: 'Grandmaster', min: 23, color: '#e0484f' },
  { name: 'Challenger', min: 28, color: '#f4d58d' },
]

function getRank(score) {
  return [...RANKS].reverse().find((r) => score >= r.min)
}

function loadBoard() {
  try {
    return JSON.parse(localStorage.getItem('leaderboard')) || []
  } catch {
    return []
  }
}

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5)
}

function Guess() {
  const { data: champions, loading, error } = useFetch(getChampions, [])

  const [mode, setMode] = useState(null) // 'choice' or 'type'
  const [answer, setAnswer] = useState(null)
  const [options, setOptions] = useState([])
  const [wrong, setWrong] = useState([])
  const [typed, setTyped] = useState('')
  const [status, setStatus] = useState('playing') // playing, won, over
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [best, setBest] = useState(() => Number(localStorage.getItem('bestScore')) || 0)
  const [board, setBoard] = useState(loadBoard)
  const [name, setName] = useState('')
  const [saved, setSaved] = useState(false)

  const blurSteps = BLUR[mode] || BLUR.type
  const maxTries = blurSteps.length

  function newRound() {
    const pick = champions[Math.floor(Math.random() * champions.length)]
    const others = shuffle(champions.filter((c) => c.id !== pick.id)).slice(0, 3)
    setAnswer(pick)
    setOptions(shuffle([pick, ...others]))
    setWrong([])
    setTyped('')
    setStatus('playing')
  }

  function startGame(selectedMode) {
    setMode(selectedMode)
    setScore(0)
    setStreak(0)
    setSaved(false)
    newRound()
  }

  // save best score when it changes
  useEffect(() => {
    if (score > best) {
      setBest(score)
      localStorage.setItem('bestScore', score)
      // tell the theme picker, new themes may be unlocked
      window.dispatchEvent(new Event('bestscore'))
    }
  }, [score, best])

  function guess(champ) {
    if (status !== 'playing' || !champ) return
    if (champ.id === answer.id) {
      playCorrect()
      setScore(score + (maxTries - wrong.length))
      setStreak(streak + 1)
      setStatus('won')
    } else {
      playWrong()
      const nextWrong = [...wrong, champ.id]
      setWrong(nextWrong)
      if (nextWrong.length >= maxTries) setStatus('over')
    }
    setTyped('')
  }

  function handleTypeSubmit(e) {
    e.preventDefault()
    const champ = champions.find((c) => c.name.toLowerCase() === typed.trim().toLowerCase())
    if (champ && !wrong.includes(champ.id)) guess(champ)
  }

  function saveScore(e) {
    e.preventDefault()
    if (!name.trim()) return
    const next = [...board, { name: name.trim(), score, date: Date.now() }].sort((a, b) => b.score - a.score).slice(0, 10)
    setBoard(next)
    localStorage.setItem('leaderboard', JSON.stringify(next))
    setSaved(true)
  }

  if (loading) return <Loader text="Hiding the champions..." />
  if (error) return <ErrorBox message={error} />

  const rank = getRank(score)
  const blur = status === 'playing' ? blurSteps[wrong.length] : 0

  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 pt-32 md:px-8">
      <PageHeader kicker="Mini game" title="WHO IS THAT CHAMPION?" text="The picture starts blurry and gets clearer after every wrong guess. Fewer tries means more points." />

      {/* mode select */}
      {!mode && (
        <div className="grid gap-4 md:grid-cols-2">
          <button onClick={() => startGame('choice')} className="border border-gold-dark p-8 text-left transition hover:border-gold hover:bg-gold/5">
            <p className="font-display text-2xl text-gold">Casual</p>
            <p className="mt-2 text-sm text-cream/60">Pick the answer from four options.</p>
          </button>
          <button onClick={() => startGame('type')} className="border border-gold-dark p-8 text-left transition hover:border-gold hover:bg-gold/5">
            <p className="font-display text-2xl text-gold">Ranked</p>
            <p className="mt-2 text-sm text-cream/60">Type the champion name yourself. For real summoners.</p>
          </button>
        </div>
      )}

      {mode && answer && (
        <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
          <div>
            {/* score bar */}
            <div className="mb-4 flex justify-between text-sm">
              <span>
                Score <b className="text-gold">{score}</b>
              </span>
              <span>
                Streak <b className="text-gold">{streak}</b>
              </span>
              <span>
                Best <b className="text-gold">{best}</b>
              </span>
              <span>
                Tries left <b className="text-gold">{maxTries - wrong.length}</b>
              </span>
            </div>

            {/* blurry picture */}
            <div className="relative aspect-video overflow-hidden border border-gold-dark">
              <img
                src={img.splash(answer.id)}
                alt="Mystery champion"
                className="h-full w-full scale-110 object-cover transition-all duration-700"
                style={{ filter: `blur(${blur}px)` }}
              />
              {status !== 'playing' && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black to-transparent p-6">
                  <p className={'font-display text-sm tracking-[0.3em] ' + (status === 'won' ? 'text-green-400' : 'text-red-400')}>
                    {status === 'won' ? 'CORRECT!' : 'GAME OVER'}
                  </p>
                  <p className="font-display text-4xl text-cream">{answer.name}</p>
                </div>
              )}
            </div>

            {/* answers */}
            {status === 'playing' && mode === 'choice' && (
              <div className="mt-6 grid grid-cols-2 gap-3">
                {options.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => guess(c)}
                    disabled={wrong.includes(c.id)}
                    className="border border-gold-dark py-4 font-display text-lg text-cream transition hover:border-gold hover:bg-gold/10 disabled:border-red-900 disabled:text-red-400/50 disabled:line-through"
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            )}

            {status === 'playing' && mode === 'type' && (
              <form onSubmit={handleTypeSubmit} className="mt-6 flex gap-3">
                <input
                  list="champion-names"
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder="Type a champion name..."
                  className="flex-1 border border-gold-dark bg-black px-4 py-3 text-cream focus:border-gold focus:outline-none"
                  autoFocus
                />
                {/* datalist gives name suggestions while typing */}
                <datalist id="champion-names">
                  {champions.map((c) => (
                    <option key={c.id} value={c.name} />
                  ))}
                </datalist>
                <button className="bg-gold px-6 font-display tracking-widest text-black hover:bg-cream">GUESS</button>
              </form>
            )}

            {mode === 'type' && wrong.length > 0 && status === 'playing' && (
              <p className="mt-3 text-sm text-red-400/70">
                Wrong: {wrong.map((id) => champions.find((c) => c.id === id).name).join(', ')}
              </p>
            )}

            {status === 'won' && (
              <div className="mt-6 flex gap-3">
                <button onClick={newRound} className="flex-1 bg-gold py-3 font-display tracking-widest text-black hover:bg-cream">
                  NEXT CHAMPION
                </button>
                <Link to={`/champions/${answer.id}`} className="border border-gold px-6 py-3 text-sm text-gold hover:bg-gold/10">
                  Read about {answer.name}
                </Link>
              </div>
            )}

            {/* game over: rank + save */}
            {status === 'over' && (
              <div className="animate-rise mt-6 border border-gold-dark p-6 text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-cream/50">Your rank</p>
                <p className="font-display text-5xl font-black" style={{ color: rank.color }}>
                  {rank.name.toUpperCase()}
                </p>
                <p className="mt-1 text-cream/60">
                  {score} points · {streak} champions in a row
                </p>
                {!saved && score > 0 ? (
                  <form onSubmit={saveScore} className="mx-auto mt-5 flex max-w-sm gap-2">
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Summoner name"
                      maxLength={16}
                      className="flex-1 border border-gold-dark bg-black px-3 py-2 text-cream focus:border-gold focus:outline-none"
                    />
                    <button className="border border-gold px-4 text-sm text-gold hover:bg-gold hover:text-black">Save</button>
                  </form>
                ) : (
                  saved && <p className="mt-4 text-sm text-green-400">Saved to the leaderboard</p>
                )}
                <div className="mt-5 flex justify-center gap-3">
                  <button onClick={() => startGame(mode)} className="bg-gold px-6 py-3 font-display tracking-widest text-black hover:bg-cream">
                    PLAY AGAIN
                  </button>
                  <button onClick={() => setMode(null)} className="border border-gold px-6 py-3 text-sm text-gold hover:bg-gold/10">
                    Change mode
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* leaderboard */}
          <aside>
            <p className="mb-3 font-display text-xl text-gold">Leaderboard</p>
            {board.length === 0 ? (
              <p className="text-sm text-cream/40">No scores yet. Be the first summoner.</p>
            ) : (
              <ol className="space-y-2">
                {board.map((entry, i) => {
                  const r = getRank(entry.score)
                  return (
                    <li key={entry.date} className="flex items-center justify-between border-b border-white/10 pb-2 text-sm">
                      <span>
                        <span className="mr-2 text-cream/40">{i + 1}.</span>
                        {entry.name}
                      </span>
                      <span className="text-right">
                        <span className="text-xs" style={{ color: r.color }}>
                          {r.name}
                        </span>{' '}
                        <b className="text-gold">{entry.score}</b>
                      </span>
                    </li>
                  )
                })}
              </ol>
            )}
            <p className="mb-2 mt-8 text-xs uppercase tracking-widest text-cream/40">Ranks</p>
            <div className="flex flex-wrap gap-1">
              {RANKS.map((r) => (
                <span key={r.name} className="border px-2 py-0.5 text-[10px]" style={{ borderColor: r.color, color: r.color }}>
                  {r.name} {r.min}+
                </span>
              ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

export default Guess

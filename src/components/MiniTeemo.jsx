import { useState } from 'react'
import useVersion from '../hooks/useVersion'
import { img } from '../services/api'
import { playSelect } from '../services/sound'

// little teemo in the corner, like mini atakan in my portfolio
const JOKES = [
  'Captain Teemo on duty!',
  'Why did Yasuo lose? He was 0/10 on purpose... probably.',
  "Size doesn't mean everything.",
  'Never underestimate the power of the Scout’s code.',
  'I would ward, but the shop was too far.',
  'Did you check the Lock In page? I always pick myself.',
  'Fun fact: every image here comes straight from Riot’s API.',
  'Try the Konami code. I won’t tell anyone.',
  'Hut, two, three, four!',
  'Mushrooms are not a crime.',
]

function MiniTeemo() {
  const version = useVersion()
  const [joke, setJoke] = useState(null)
  const [jumping, setJumping] = useState(false)
  const [hidden, setHidden] = useState(false)

  function onClick() {
    playSelect()
    setJumping(true)
    setTimeout(() => setJumping(false), 500)
    let next = JOKES[Math.floor(Math.random() * JOKES.length)]
    if (next === joke) next = JOKES[0]
    setJoke(next)
  }

  if (!version || hidden) return null

  return (
    <div className="fixed bottom-24 left-4 z-40 flex items-end gap-2 md:bottom-6">
      <button
        onClick={onClick}
        onDoubleClick={() => setHidden(true)}
        title="Click me! Double click to hide"
        className={'h-14 w-14 overflow-hidden rounded-full border-2 border-gold shadow-[0_0_15px_rgba(0,0,0,0.8)] transition-transform duration-300 ' + (jumping ? '-translate-y-8 rotate-12' : 'animate-bounce')}
      >
        <img src={img.champIcon(version, 'Teemo.png')} alt="Mini Teemo" />
      </button>
      {joke && (
        <div key={joke} className="animate-rise mb-10 max-w-[200px] border border-gold bg-ink p-3 text-xs text-cream">
          {joke}
          <button onClick={() => setJoke(null)} className="ml-2 text-cream/40 hover:text-gold">
            ✕
          </button>
        </div>
      )}
    </div>
  )
}

export default MiniTeemo

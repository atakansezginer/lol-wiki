import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { getChampion, getChampions, img } from '../services/api'
import { playLockIn } from '../services/sound'

const CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

// easter egg from my portfolio: konami code shows a random skin
function KonamiSecret() {
  const [secret, setSecret] = useState(null)
  const progress = useRef(0)

  useEffect(() => {
    async function reveal() {
      const champions = await getChampions()
      const pick = champions[Math.floor(Math.random() * champions.length)]
      const champ = await getChampion(pick.id)
      const skins = champ.skins.filter((s) => s.num !== 0)
      const skin = skins[Math.floor(Math.random() * skins.length)] || champ.skins[0]
      playLockIn()
      setSecret({ id: champ.id, name: champ.name, skin })
    }

    function onKey(e) {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === CODE[progress.current]) {
        progress.current++
        if (progress.current === CODE.length) {
          progress.current = 0
          reveal().catch(() => {})
        }
      } else {
        progress.current = key === CODE[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!secret) return null

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end bg-black" onClick={() => setSecret(null)}>
      <img src={img.splash(secret.id, secret.skin.num)} alt={secret.skin.name} className="animate-rise absolute inset-0 h-full w-full object-cover" />
      <div className="animate-flash pointer-events-none absolute inset-0 bg-gold/60" />
      <div className="relative w-full bg-gradient-to-t from-black to-transparent p-8 md:p-16">
        <p className="font-display text-sm tracking-[0.5em] text-gold">SECRET SKIN UNLOCKED</p>
        <p className="font-display text-5xl font-black text-cream md:text-7xl">{secret.skin.name}</p>
        <div className="mt-6 flex gap-4 text-sm">
          <Link to={`/champions/${secret.id}`} className="bg-gold px-6 py-3 font-display tracking-widest text-black">
            VIEW {secret.name.toUpperCase()}
          </Link>
          <button className="border border-gold px-6 py-3 text-gold">Close</button>
        </div>
      </div>
    </div>,
    document.body
  )
}

export default KonamiSecret

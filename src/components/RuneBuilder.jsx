import { useState } from 'react'
import { img } from '../services/api'

// build a rune page with the same rules as the game:
// primary path: 1 keystone + 1 rune from each of the 3 rows
// secondary path: another path, 2 runes from 2 different rows
function RuneBuilder({ paths, colors }) {
  const [primaryId, setPrimaryId] = useState(paths[0].id)
  const [primaryPicks, setPrimaryPicks] = useState({}) // row -> rune
  const [secondaryId, setSecondaryId] = useState(paths[1].id)
  const [secondaryPicks, setSecondaryPicks] = useState([]) // [{ row, rune }]

  const primary = paths.find((p) => p.id === primaryId)
  const secondary = paths.find((p) => p.id === secondaryId)

  function choosePrimary(id) {
    setPrimaryId(id)
    setPrimaryPicks({})
    // secondary path can not be the same as the primary one
    if (id === secondaryId) {
      setSecondaryId(paths.find((p) => p.id !== id).id)
      setSecondaryPicks([])
    }
  }

  function chooseSecondary(id) {
    setSecondaryId(id)
    setSecondaryPicks([])
  }

  function pickPrimary(row, rune) {
    setPrimaryPicks((picks) => ({ ...picks, [row]: rune }))
  }

  function pickSecondary(row, rune) {
    setSecondaryPicks((picks) => {
      // replace the rune if that row is already used
      const others = picks.filter((p) => p.row !== row)
      // only 2 runes allowed, the oldest one goes out
      return [...others, { row, rune }].slice(-2)
    })
  }

  function reset() {
    setPrimaryPicks({})
    setSecondaryPicks([])
  }

  const done = Object.keys(primaryPicks).length === 4 && secondaryPicks.length === 2

  function PathTabs({ active, onSelect, disabledId }) {
    return (
      <div className="mb-6 flex flex-wrap gap-2">
        {paths.map((p) => (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            disabled={p.id === disabledId}
            className={'flex items-center gap-2 border px-3 py-1.5 text-sm transition disabled:opacity-20 ' + (p.id === active ? 'bg-white/5' : 'border-white/10 opacity-60 hover:opacity-100')}
            style={p.id === active ? { borderColor: colors[p.key] } : {}}
          >
            <img src={img.rune(p.icon)} alt="" className="h-5 w-5" />
            {p.name}
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
      <div className="space-y-12">
        {/* primary */}
        <section>
          <p className="mb-3 font-display text-2xl text-gold">1. Primary path</p>
          <PathTabs active={primaryId} onSelect={choosePrimary} />
          <div className="space-y-6">
            {primary.slots.map((slot, row) => (
              <div key={row} className="flex flex-wrap gap-4">
                {slot.runes.map((rune) => {
                  const active = primaryPicks[row]?.id === rune.id
                  return (
                    <button key={rune.id} onClick={() => pickPrimary(row, rune)} title={rune.name} className="flex w-20 flex-col items-center gap-1 text-center">
                      <img
                        src={img.rune(rune.icon)}
                        alt={rune.name}
                        className={'rounded-full border-2 p-1 transition ' + (row === 0 ? 'h-16 w-16 ' : 'h-12 w-12 ') + (active ? '' : 'border-transparent opacity-40 grayscale hover:opacity-80')}
                        style={active ? { borderColor: colors[primary.key] } : {}}
                      />
                      <span className="text-[10px] text-cream/60">{rune.name}</span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </section>

        {/* secondary */}
        <section>
          <p className="mb-3 font-display text-2xl text-gold">2. Secondary path</p>
          <p className="mb-3 text-xs text-cream/50">Pick 2 runes from 2 different rows.</p>
          <PathTabs active={secondaryId} onSelect={chooseSecondary} disabledId={primaryId} />
          <div className="space-y-6">
            {secondary.slots.slice(1).map((slot, i) => {
              const row = i + 1
              return (
                <div key={row} className="flex flex-wrap gap-4">
                  {slot.runes.map((rune) => {
                    const active = secondaryPicks.some((p) => p.rune.id === rune.id)
                    return (
                      <button key={rune.id} onClick={() => pickSecondary(row, rune)} title={rune.name} className="flex w-20 flex-col items-center gap-1 text-center">
                        <img
                          src={img.rune(rune.icon)}
                          alt={rune.name}
                          className={'h-12 w-12 rounded-full border-2 p-1 transition ' + (active ? '' : 'border-transparent opacity-40 grayscale hover:opacity-80')}
                          style={active ? { borderColor: colors[secondary.key] } : {}}
                        />
                        <span className="text-[10px] text-cream/60">{rune.name}</span>
                      </button>
                    )
                  })}
                </div>
              )
            })}
          </div>
        </section>
      </div>

      {/* final rune page */}
      <aside className="h-fit border border-gold-dark bg-ink p-6 lg:sticky lg:top-24">
        <p className="font-display text-xl text-gold">Your rune page</p>
        <p className="mb-5 text-xs text-cream/50">{done ? 'Complete! Ready for the Rift.' : 'Keep picking until every slot is filled.'}</p>

        <p className="mb-2 text-xs uppercase tracking-widest" style={{ color: colors[primary.key] }}>
          {primary.name}
        </p>
        <ul className="mb-5 space-y-2">
          {[0, 1, 2, 3].map((row) => (
            <li key={row} className="flex items-center gap-3 text-sm">
              {primaryPicks[row] ? (
                <>
                  <img src={img.rune(primaryPicks[row].icon)} alt="" className={row === 0 ? 'h-10 w-10' : 'h-7 w-7'} />
                  <span>{primaryPicks[row].name}</span>
                </>
              ) : (
                <span className="text-cream/30">{row === 0 ? 'Keystone' : 'Row ' + row} – empty</span>
              )}
            </li>
          ))}
        </ul>

        <p className="mb-2 text-xs uppercase tracking-widest" style={{ color: colors[secondary.key] }}>
          {secondary.name}
        </p>
        <ul className="space-y-2">
          {[0, 1].map((i) => (
            <li key={i} className="flex items-center gap-3 text-sm">
              {secondaryPicks[i] ? (
                <>
                  <img src={img.rune(secondaryPicks[i].rune.icon)} alt="" className="h-7 w-7" />
                  <span>{secondaryPicks[i].rune.name}</span>
                </>
              ) : (
                <span className="text-cream/30">Empty</span>
              )}
            </li>
          ))}
        </ul>

        <button onClick={reset} className="mt-6 w-full border border-gold py-2 text-sm text-gold hover:bg-gold hover:text-black">
          Reset page
        </button>
      </aside>
    </div>
  )
}

export default RuneBuilder

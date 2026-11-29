import { useState } from 'react'
import useFetch from '../hooks/useFetch'
import { getRunes, img } from '../services/api'
import Loader from '../components/Loader.jsx'
import ErrorBox from '../components/ErrorBox.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Modal from '../components/Modal.jsx'
import RuneBuilder from '../components/RuneBuilder.jsx'

// color for each rune path
const PATH_COLORS = {
  Precision: '#c8aa6e',
  Domination: '#d44242',
  Sorcery: '#9faafc',
  Resolve: '#a1d586',
  Inspiration: '#49aab9',
}

function Runes() {
  const { data: paths, loading, error } = useFetch(getRunes, [])
  const [activePath, setActivePath] = useState(0)
  const [selected, setSelected] = useState(null)
  const [mode, setMode] = useState('explore')

  if (loading) return <Loader text="Carving the runes..." />
  if (error) return <ErrorBox message={error} />

  const path = paths[activePath]
  const color = PATH_COLORS[path.key] || '#c8aa6e'

  // switch between reading runes and building a rune page
  const modeSwitch = (
    <div className="mb-10 flex gap-2">
      {[
        ['explore', 'Explore runes'],
        ['build', 'Build a rune page'],
      ].map(([value, label]) => (
        <button
          key={value}
          onClick={() => setMode(value)}
          className={'border px-5 py-2 font-display tracking-widest transition ' + (mode === value ? 'border-gold bg-gold text-black' : 'border-gold-dark text-gold hover:border-gold')}
        >
          {label}
        </button>
      ))}
    </div>
  )

  if (mode === 'build') {
    return (
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 md:px-8">
        <PageHeader kicker="Rune builder" title="RUNES" text="Build your own rune page with the same rules as in the game." />
        {modeSwitch}
        <RuneBuilder paths={paths} colors={PATH_COLORS} />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 md:px-8">
      <PageHeader kicker={`${paths.length} paths`} title="RUNES" text="Choose a path, then click a rune to read what it does." />
      {modeSwitch}

      {/* path tabs */}
      <div className="mb-12 flex flex-wrap gap-3">
        {paths.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setActivePath(i)}
            className={'flex items-center gap-2 border px-4 py-2 transition ' + (i === activePath ? 'bg-white/5' : 'border-white/10 opacity-60 hover:opacity-100')}
            style={i === activePath ? { borderColor: PATH_COLORS[p.key] } : {}}
          >
            <img src={img.rune(p.icon)} alt="" className="h-6 w-6" />
            <span className="font-display tracking-wider">{p.name}</span>
          </button>
        ))}
      </div>

      {/* rows of the selected path */}
      <div key={path.id} className="space-y-10">
        {path.slots.map((slot, row) => (
          <div key={row} className="animate-rise" style={{ animationDelay: row * 100 + 'ms' }}>
            <p className="mb-4 text-xs uppercase tracking-[0.3em]" style={{ color }}>
              {row === 0 ? 'Keystone' : 'Row ' + row}
            </p>
            <div className="flex flex-wrap gap-6">
              {slot.runes.map((rune) => (
                <button key={rune.id} onClick={() => setSelected(rune)} className="group flex w-28 flex-col items-center gap-2 text-center">
                  <img
                    src={img.rune(rune.icon)}
                    alt={rune.name}
                    className={'rounded-full border border-white/10 p-1 transition group-hover:scale-110 ' + (row === 0 ? 'h-20 w-20' : 'h-14 w-14')}
                  />
                  <span className="text-xs text-cream/70 group-hover:text-cream">{rune.name}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <Modal onClose={() => setSelected(null)}>
          <div className="flex items-center gap-4">
            <img src={img.rune(selected.icon)} alt="" className="h-16 w-16" />
            <p className="font-display text-2xl" style={{ color }}>
              {selected.name}
            </p>
          </div>
          <div className="item-desc mt-4 text-sm leading-relaxed text-cream/80" dangerouslySetInnerHTML={{ __html: selected.longDesc }} />
        </Modal>
      )}
    </div>
  )
}

export default Runes

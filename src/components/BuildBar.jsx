import { useState } from 'react'
import { img } from '../services/api'

// readable names for the stat keys in the api
const STAT_NAMES = {
  FlatPhysicalDamageMod: 'Attack Damage',
  FlatMagicDamageMod: 'Ability Power',
  FlatHPPoolMod: 'Health',
  FlatMPPoolMod: 'Mana',
  FlatArmorMod: 'Armor',
  FlatSpellBlockMod: 'Magic Resist',
  PercentAttackSpeedMod: 'Attack Speed',
  FlatCritChanceMod: 'Crit Chance',
  FlatMovementSpeedMod: 'Move Speed',
  PercentMovementSpeedMod: 'Move Speed %',
  PercentLifeStealMod: 'Life Steal',
  FlatHPRegenMod: 'Health Regen',
}
// these come as 0.25 and should be shown as 25%
const PERCENT_STATS = ['PercentAttackSpeedMod', 'FlatCritChanceMod', 'PercentMovementSpeedMod', 'PercentLifeStealMod']

// bottom bar with the 6 item slots of the current build
function BuildBar({ build, version, onRemove, onClear }) {
  const [open, setOpen] = useState(false)

  const totalGold = build.reduce((sum, item) => sum + item.gold.total, 0)

  // add up the stats of every item
  const totals = {}
  build.forEach((item) => {
    Object.entries(item.stats || {}).forEach(([key, value]) => {
      if (STAT_NAMES[key]) totals[key] = (totals[key] || 0) + value
    })
  })

  const slots = [...build, ...Array(6 - build.length).fill(null)]

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gold-dark bg-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-3 md:px-8">
        <p className="font-display text-sm tracking-widest text-gold">YOUR BUILD</p>
        <div className="flex gap-2">
          {slots.map((item, i) =>
            item ? (
              <button key={i} onClick={() => onRemove(i)} title={'Remove ' + item.name} className="group relative">
                <img src={img.item(version, item.image.full)} alt={item.name} className="h-11 w-11 border border-gold" />
                <span className="absolute inset-0 hidden items-center justify-center bg-black/70 text-red-400 group-hover:flex">✕</span>
              </button>
            ) : (
              <div key={i} className="h-11 w-11 border border-dashed border-white/20" />
            )
          )}
        </div>
        <p className="text-sm">
          <b className="text-gold">{totalGold}</b> gold
        </p>
        <div className="ml-auto flex gap-3 text-xs uppercase tracking-widest">
          <button onClick={() => setOpen(!open)} className="text-cream/70 hover:text-gold">
            {open ? 'Hide stats' : 'Show stats'}
          </button>
          {build.length > 0 && (
            <button onClick={onClear} className="text-red-400/70 hover:text-red-400">
              Clear
            </button>
          )}
        </div>
      </div>

      {open && (
        <div className="mx-auto max-w-7xl px-4 pb-4 md:px-8">
          {Object.keys(totals).length === 0 ? (
            <p className="text-sm text-cream/40">Add items to see the total stats. Click an item, then Add to build.</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm sm:grid-cols-3 md:grid-cols-4">
              {Object.entries(totals).map(([key, value]) => (
                <p key={key} className="flex justify-between border-b border-white/5 py-1">
                  <span className="text-cream/60">{STAT_NAMES[key]}</span>
                  <span className="text-gold">+{PERCENT_STATS.includes(key) ? Math.round(value * 100) + '%' : Math.round(value)}</span>
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default BuildBar

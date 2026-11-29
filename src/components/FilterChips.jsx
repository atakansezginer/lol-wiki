// row of buttons to pick one filter, "All" clears it
function FilterChips({ options, active, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {['All', ...options].map((opt) => (
        <button
          key={opt}
          onClick={() => onSelect(opt)}
          className={
            'border px-4 py-1.5 text-xs uppercase tracking-widest transition ' +
            (active === opt ? 'border-gold bg-gold text-black' : 'border-cream/20 text-cream/70 hover:border-gold hover:text-gold')
          }
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

export default FilterChips

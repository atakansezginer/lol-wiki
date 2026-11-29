// controlled search input, parent keeps the value
function SearchBar({ value, onChange, placeholder }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full border-b border-cream/20 bg-transparent py-3 text-lg text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none md:max-w-sm"
    />
  )
}

export default SearchBar

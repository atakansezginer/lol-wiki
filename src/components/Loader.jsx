// loading state used on every page
function Loader({ text = 'Loading...' }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6">
      <div className="h-14 w-14 animate-spin rounded-full border-2 border-gold/20 border-t-gold" />
      <p className="font-display tracking-[0.3em] text-gold">{text}</p>
    </div>
  )
}

export default Loader

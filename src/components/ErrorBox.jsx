// error state used on every page
function ErrorBox({ message }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="font-display text-3xl text-red-400">Failed to load data</p>
      <p className="text-cream/60">{message}</p>
      <button
        onClick={() => window.location.reload()}
        className="border border-gold px-6 py-2 text-sm uppercase tracking-widest text-gold hover:bg-gold hover:text-black"
      >
        Try again
      </button>
    </div>
  )
}

export default ErrorBox

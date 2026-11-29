// "load more" button with a small counter
function LoadMore({ shown, total, onClick }) {
  if (shown >= total) return null
  return (
    <div className="mt-12 flex flex-col items-center gap-3">
      <p className="text-xs text-cream/40">
        Showing {shown} of {total}
      </p>
      <button
        onClick={onClick}
        className="border border-gold px-10 py-3 font-display tracking-[0.3em] text-gold transition hover:bg-gold hover:text-black"
      >
        LOAD MORE
      </button>
    </div>
  )
}

export default LoadMore

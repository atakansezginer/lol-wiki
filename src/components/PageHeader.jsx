import ScrambleText from './ScrambleText.jsx'

// big cinematic title used at the top of list pages
function PageHeader({ kicker, title, text }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs uppercase tracking-[0.4em] text-gold">{kicker}</p>
      <h1 className="break-words font-display text-4xl font-black tracking-tight text-cream sm:text-5xl md:text-7xl">
        <ScrambleText text={title} />
      </h1>
      {text && <p className="mt-4 max-w-2xl text-cream/60">{text}</p>}
    </div>
  )
}

export default PageHeader

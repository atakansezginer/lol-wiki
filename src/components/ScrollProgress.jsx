import { useEffect, useState } from 'react'

// floating scroll indicator on the right side: thin track with a glowing dot
function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed right-5 top-1/2 z-50 hidden h-48 w-[3px] -translate-y-1/2 rounded-full bg-white/10 md:block">
      <div className="w-full rounded-full bg-gold" style={{ height: progress + '%' }} />
      <div
        className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold bg-black shadow-[0_0_10px_#c8aa6e]"
        style={{ top: progress + '%' }}
      />
      <span className="absolute -left-2 top-full mt-3 text-[10px] text-gold">{Math.round(progress)}%</span>
    </div>
  )
}

export default ScrollProgress

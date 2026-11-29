import { useEffect, useState } from 'react'

// gold bar on top that fills while you scroll
function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // vertical bar on the right side of the screen
  return (
    <div className="fixed right-0 top-0 z-50 hidden h-screen w-1.5 bg-white/10 md:block">
      <div className="w-full bg-gold shadow-[0_0_12px_#c8aa6e]" style={{ height: progress + '%' }} />
    </div>
  )
}

export default ScrollProgress

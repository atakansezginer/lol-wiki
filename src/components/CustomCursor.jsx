import { useEffect, useRef } from 'react'

// gold ring cursor that grows over links and buttons
function CustomCursor() {
  const ring = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    document.body.classList.add('custom-cursor')

    function onMove(e) {
      const hovering = e.target.closest('a, button, input, select, [data-hover]')
      ring.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) scale(${hovering ? 1.8 : 1})`
    }
    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.body.classList.remove('custom-cursor')
    }
  }, [])

  return (
    <div
      ref={ring}
      className="pointer-events-none fixed -left-3 -top-3 z-[100] hidden h-6 w-6 rounded-full border-2 border-gold transition-transform duration-100 ease-out md:block"
    />
  )
}

export default CustomCursor

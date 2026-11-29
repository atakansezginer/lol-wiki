import { useEffect } from 'react'
import { createPortal } from 'react-dom'

// modal rendered with a portal so it sits above everything
function Modal({ onClose, children }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="animate-rise relative max-h-[85vh] w-full max-w-lg overflow-y-auto border border-gold-dark bg-ink p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute right-4 top-3 text-xl text-cream/50 hover:text-gold" aria-label="Close">
          ✕
        </button>
        {children}
      </div>
    </div>,
    document.body
  )
}

export default Modal

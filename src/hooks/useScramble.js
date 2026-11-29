import { useEffect, useRef, useState } from 'react'

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&*'

// letter scramble effect from my portfolio, now as a hook
export default function useScramble(text, active) {
  const [output, setOutput] = useState(text)
  const timer = useRef(null)

  useEffect(() => {
    if (!active) {
      setOutput(text)
      return
    }
    let frame = 0
    clearInterval(timer.current)
    timer.current = setInterval(() => {
      frame++
      const revealed = Math.floor(frame / 2)
      const next = text
        .split('')
        .map((ch, i) => (i < revealed || ch === ' ' ? ch : LETTERS[Math.floor(Math.random() * LETTERS.length)]))
        .join('')
      setOutput(next)
      if (revealed >= text.length) clearInterval(timer.current)
    }, 30)
    return () => clearInterval(timer.current)
  }, [text, active])

  return output
}

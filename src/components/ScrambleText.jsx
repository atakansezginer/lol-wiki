import { useState } from 'react'
import useScramble from '../hooks/useScramble'

// text that scrambles when you hover it
function ScrambleText({ text, className = '' }) {
  const [hover, setHover] = useState(false)
  const output = useScramble(text, hover)
  return (
    <span className={className} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {output}
    </span>
  )
}

export default ScrambleText

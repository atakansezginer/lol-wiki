import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="font-display text-8xl font-black text-gold">404</p>
      <p className="text-cream/60">You wandered into the fog of war. This page does not exist.</p>
      <Link to="/" className="border border-gold px-6 py-2 text-gold hover:bg-gold hover:text-black">
        Back to base
      </Link>
    </div>
  )
}

export default NotFound

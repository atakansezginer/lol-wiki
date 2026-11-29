import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import ScrollProgress from './ScrollProgress.jsx'
import CustomCursor from './CustomCursor.jsx'
import KonamiSecret from './KonamiSecret.jsx'
import MiniTeemo from './MiniTeemo.jsx'

// shared frame for every page
function Layout() {
  const { pathname } = useLocation()

  // go back to the top when the page changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <CustomCursor />
      <KonamiSecret />
      <MiniTeemo />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout

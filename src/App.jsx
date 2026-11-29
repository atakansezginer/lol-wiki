import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Loader from './components/Loader.jsx'
import Home from './pages/Home.jsx'

// pages are loaded only when they are opened (lazy + Suspense)
const Champions = lazy(() => import('./pages/Champions.jsx'))
const ChampionDetail = lazy(() => import('./pages/ChampionDetail.jsx'))
const Items = lazy(() => import('./pages/Items.jsx'))
const Runes = lazy(() => import('./pages/Runes.jsx'))
const Spells = lazy(() => import('./pages/Spells.jsx'))
const Favorites = lazy(() => import('./pages/Favorites.jsx'))
const LockIn = lazy(() => import('./pages/LockIn.jsx'))
const Compare = lazy(() => import('./pages/Compare.jsx'))
const Guess = lazy(() => import('./pages/Guess.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function App() {
  return (
    <Suspense fallback={<Loader text="Opening the portal..." />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/champions" element={<Champions />} />
          <Route path="/champions/:id" element={<ChampionDetail />} />
          <Route path="/items" element={<Items />} />
          <Route path="/runes" element={<Runes />} />
          <Route path="/spells" element={<Spells />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/lock-in" element={<LockIn />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/guess" element={<Guess />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App

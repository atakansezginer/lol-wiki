import useVersion from '../hooks/useVersion'
import ThemePicker from './ThemePicker.jsx'

function Footer() {
  const version = useVersion()
  // data dragon uses "16.23.1" but the game calls it patch 26.23 (year based names since 2025)
  const patch = version ? `${Number(version.split('.')[0]) + 10}.${version.split('.')[1]}` : null
  return (
    <footer className="border-t border-white/5 px-4 py-8 text-center text-xs text-cream/40 md:px-8">
      <ThemePicker />
      <p>
        Runeterra Codex · made by Atakan Sezginer for SE 3355 · data from Riot Data Dragon · champion sounds from CommunityDragon
        {patch && <span className="text-gold"> · patch {patch}</span>}
      </p>
      <p className="mt-2">Not endorsed by Riot Games. League of Legends is a trademark of Riot Games, Inc.</p>
    </footer>
  )
}

export default Footer

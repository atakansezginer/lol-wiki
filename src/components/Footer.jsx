import useVersion from '../hooks/useVersion'

function Footer() {
  const version = useVersion()
  return (
    <footer className="border-t border-white/5 px-4 py-8 text-center text-xs text-cream/40 md:px-8">
      <p>
        Runeterra Codex · made by Atakan Sezginer for SE 3355 · data from Riot Data Dragon · champion sounds from CommunityDragon
        {version && <span className="text-gold"> · patch {version}</span>}
      </p>
      <p className="mt-2">Not endorsed by Riot Games. League of Legends is a trademark of Riot Games, Inc.</p>
    </footer>
  )
}

export default Footer

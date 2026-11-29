import { img } from '../services/api'

// wide splash art on big screens, tall loading screen art on phones so it fits
function ChampionArt({ id, num = 0, alt = '', className = '' }) {
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={img.loading(id, num)} />
      <img src={img.splash(id, num)} alt={alt} className={className} />
    </picture>
  )
}

export default ChampionArt

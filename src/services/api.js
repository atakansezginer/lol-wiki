// All Data Dragon (Riot's public LoL data) requests live here
const BASE = 'https://ddragon.leagueoflegends.com'
const LANG = 'en_US'

let versionRequest = null

async function getJson(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to load data (' + res.status + ')')
  return res.json()
}

// latest patch number, e.g. "16.23.1"
// the whole site shares one request, so every page gets the same answer
export function getLatestVersion() {
  if (!versionRequest) {
    versionRequest = getJson(BASE + '/api/versions.json').then((versions) => versions[0])
    // if it fails, the next call asks again
    versionRequest.catch(() => {
      versionRequest = null
    })
  }
  return versionRequest
}

async function getData(file) {
  const v = await getLatestVersion()
  return getJson(`${BASE}/cdn/${v}/data/${LANG}/${file}`)
}

export async function getChampions() {
  const json = await getData('champion.json')
  return Object.values(json.data).sort((a, b) => a.name.localeCompare(b.name))
}

export async function getChampion(id) {
  const json = await getData(`champion/${id}.json`)
  const champ = json.data[id]
  // chromas are only color versions of a skin and riot has no pictures for them
  champ.skins = champ.skins.filter((skin) => skin.parentSkin === undefined)
  return champ
}

export async function getItems() {
  const json = await getData('item.json')
  // keep only items you can actually buy on Summoner's Rift
  const items = Object.entries(json.data)
    .map(([id, item]) => ({ id, ...item }))
    .filter((item) => item.gold.purchasable && item.maps['11'] && !item.requiredChampion && item.inStore !== false)
  // some items appear twice with different ids, keep only one of each name
  const seen = new Set()
  return items.filter((item) => {
    if (seen.has(item.name)) return false
    seen.add(item.name)
    return true
  })
}

export async function getRunes() {
  return getData('runesReforged.json')
}

export async function getSummonerSpells() {
  const json = await getData('summoner.json')
  return Object.values(json.data).filter((spell) => spell.modes.includes('CLASSIC'))
}

// champion sounds come from CommunityDragon (Data Dragon has no audio)
const CDRAGON = 'https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1'
export const sound = {
  pick: (key) => `${CDRAGON}/champion-sfx-audios/${key}.ogg`,
  voice: (key) => `${CDRAGON}/champion-choose-vo/${key}.ogg`,
}

// riot saves fiddlesticks pictures as "FiddleSticks", some skins are missing with the normal name
const artName = (id) => (id === 'Fiddlesticks' ? 'FiddleSticks' : id)

// image helpers
export const img = {
  champIcon: (v, file) => `${BASE}/cdn/${v}/img/champion/${file}`,
  splash: (id, num = 0) => `${BASE}/cdn/img/champion/splash/${artName(id)}_${num}.jpg`,
  loading: (id, num = 0) => `${BASE}/cdn/img/champion/loading/${artName(id)}_${num}.jpg`,
  item: (v, file) => `${BASE}/cdn/${v}/img/item/${file}`,
  spell: (v, file) => `${BASE}/cdn/${v}/img/spell/${file}`,
  passive: (v, file) => `${BASE}/cdn/${v}/img/passive/${file}`,
  rune: (icon) => `${BASE}/cdn/img/${icon}`,
}

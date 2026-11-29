# Runeterra Codex – League of Legends Wiki

SE 3355 Web Programming midterm project by Atakan Sezginer.

A League of Legends wiki built with **React (Vite)**, **React Router** and **Tailwind CSS**.
All game data comes from Riot's public **Data Dragon** API (`https://ddragon.leagueoflegends.com`), no API key needed.

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Intro to Runeterra, links to every section |
| `/champions` | All champions, search by name, filter by role, load more |
| `/champions/:id` | Lore, abilities, stats, every skin, tips |
| `/items` | Shop items, search, category filter, sort by gold, details in a modal |
| `/runes` | The five rune paths and their runes |
| `/spells` | Summoner spells with search |
| `/favorites` | Champions you starred (saved in localStorage) |
| `/lock-in` | Champion select simulation with timer and sounds |
| `/compare` | Compare two champions, radar chart and stats by level |
| `/guess` | "Who is that champion?" game with ranks and a leaderboard |

## Extra features

- Champion select (Lock In) screen with Web Audio sound effects
- Champion comparison using Riot's per level stat formula
- Guessing game with two modes, streak, best score, LoL ranks (Iron → Challenger) and a local leaderboard
- Favorites with `useContext` + `localStorage`
- Letter scramble titles, 3D tilt cards with mouse light, stacking sections, scroll progress bar, custom cursor
- Hidden Konami code easter egg (↑ ↑ ↓ ↓ ← → ← → B A)

## React topics used

`useState`, `useEffect`, `useRef`, `useMemo`, `useContext`, `useTransition`, custom hooks (`useFetch`, `useScramble`, `useVersion`),
`lazy` + `Suspense`, portals (`createPortal`) for modals, controlled forms, React Router (`useParams`, `useSearchParams`, `useNavigate`, nested layout route).

## Project structure

```
src/
  components/   reusable UI and layout (Navbar, Footer, ChampionCard, Modal, RadarChart...)
  context/      FavoritesContext
  hooks/        useFetch, useScramble, useVersion
  pages/        one file per route
  services/     api.js (all requests), sound.js (Web Audio effects)
```

## Run locally

```bash
npm install
npm run dev
```

League of Legends and Riot Games are trademarks of Riot Games, Inc. This project is not endorsed by Riot Games.

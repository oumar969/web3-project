/*
create a page that fetches the list of games from the API route and displays them
each game should link to its dynamic route page
*/
import { getGames } from '@/lib/games'
import Link from 'next/link'

export default async function Page() {
  const games = await getGames()

  return (
    <main>
      <h2>Available games</h2>
      <ul>
        {games.map((game: any) => (
          <li key={game.id}>
            <Link href={`/game/${game.id}`}>
              {game.name} ({game.players} players)
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}

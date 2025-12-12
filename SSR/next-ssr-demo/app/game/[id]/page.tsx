import { getGames } from '@/lib/games'
import JoinButton from '@/components/JoinButton'

export default async function GamePage({
  params,
}: {
  params: { id: string }
}) {
  const games = await getGames()
  const game = games.find((g: any) => g.id === params.id)

  if (!game) {
    return <p>Game not found</p>
  }

  return (
    <main>
      <h2>{game.name}</h2>
      <p>Players: {game.players}</p>

      <JoinButton gameId={game.id} />
    </main>
  )
}

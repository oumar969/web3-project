/*
create a dynamic route page that fetches game details based on the id parameter
display the game's name and number of players
include a JoinButton component that allows users to join the game
*/
import { getGames } from '@/lib/games'
import JoinButton from '@/components/JoinButton'
import GameBoard from '@/components/GameBoard'

export default async function GamePage({
  params,
}: {
  params: { id: string }
}) {
  const games = await getGames()
  const game = games.find((g: any) => g.id === params.id)
  const players = game ? game.players : 0


  if (!game) {
    return <p>Game not found</p>
    
  }

  return (
    <main>
      <h2>{game.name}</h2>
      <p>Players: {game.players}</p>

      <JoinButton gameId={game.id} />
      <div>
        <h3>Current Players:</h3>
        <ul>
          {game.playerList.map((player: any) => (
            <li key={player.id}>{player.name}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Game Details:</h3>
        <pre>{JSON.stringify(game, null, 2)}</pre>
      </div>
       
    </main>
  )
}


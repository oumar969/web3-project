export async function getGames() {
  const res = await fetch('http://localhost:3000/api/games', {
    cache: 'no-store',
  })

  if (!res.ok) {
    throw new Error('Failed to fetch games')
  }

  return res.json()
}

export async function getGameById(id: string) {
    const games = await getGames()
    return games.find((game: any) => game.id === id)
}

export async function createGame(name: string) {
    const res = await fetch('http://localhost:3000/api/games', {
        method: 'POST',
        headers: {  'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
    })  
    if (!res.ok) {
        throw new Error('Failed to create game')
    }
    return res.json()
}
export async function joinGame(gameId: string, playerName: string) {
    const res = await fetch('http://localhost:3000/api/games/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },    
        body: JSON.stringify({ gameId, name: playerName }),
    })
    if (!res.ok) {
        throw new Error('Failed to join game')
    }
    return res.json()
}   
export async function updateGamePlayers(id: string, players: any[]) {
    const res = await fetch('http://localhost:3000/api/games', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, players }),
    })
    if (!res.ok) {
        throw new Error('Failed to update game players')
    }
    return res.json()
}
export async function updateGameName(id: string, name: string) {
    const res = await fetch('http://localhost:3000/api/games', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, name }),
    })
    if (!res.ok) {
        throw new Error('Failed to update game name')
    }
    return res.json()
}

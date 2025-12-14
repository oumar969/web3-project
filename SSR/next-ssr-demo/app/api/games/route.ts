/*
define a route that returns a list of games in JSON format
each game should have an id, name, and number of players
*/
import { NextResponse } from 'next/server'

const games = [
  { id: '1', name: 'Chess', players: 2 },
  { id: '2', name: 'Poker', players: 5 },
  { id: '3', name: 'Uno', players: 4 },
]

export async function GET() {
  return NextResponse.json(games)
}

export async function POST(request: Request) {
    const { name } = await request.json()
    const newGame = { id: String(games.length + 1), name, players: 0 }
    games.push(newGame)
    return NextResponse.json(newGame, { status: 201 })
}

export async function DELETE(request: Request) {
    const { id } = await request.json()
    const index = games.findIndex(game => game.id === id)
    if (index !== -1) {
        games.splice(index, 1)
        return NextResponse.json({ message: 'Game deleted' })
    }   
    return NextResponse.json({ message: 'Game not found' }, { status: 404 })
}

export async function PUT(request: Request) {
    const { id, players } = await request.json()
    const game = games.find(game => game.id === id)
    if (game) {
        game.players = players
        return NextResponse.json(game)
    }   
    return NextResponse.json({ message: 'Game not found' }, { status: 404 })
}

export async function PATCH(request: Request) {
    const { id, name } = await request.json()
    const game = games.find(game => game.id === id)
    if (game) {
        game.name = name
        return NextResponse.json(game)
    }
    return NextResponse.json({ message: 'Game not found' }, { status: 404 })
}

export async function OPTIONS() {
    return NextResponse.json({ methods: ['GET', 'POST', 'DELETE', 'PUT', 'PATCH', 'OPTIONS'] })
}

export async function HEAD() {
    return NextResponse.json(null, { status: 200 })
}
export async function TRACE() {
    return NextResponse.json({ message: 'TRACE method not supported' }, { status: 405 })
}
export async function CONNECT() {
    return NextResponse.json({ message: 'CONNECT method not supported' }, { status: 405 })
}
export async function SEARCH() {
    return NextResponse.json({ message: 'SEARCH method not supported' }, { status: 405 })
}   
export async function COPY() {
    return NextResponse.json({ message: 'COPY method not supported' }, { status: 405 })
}
export async function MOVE() {
    return NextResponse.json({ message: 'MOVE method not supported' }, { status: 405 })
}
export async function LINK() {
    return NextResponse.json({ message: 'LINK method not supported' }, { status: 405 })
}
export async function UNLINK() {
    return NextResponse.json({ message: 'UNLINK method not supported' }, { status: 405 })
}
export async function PURGE() {
    return NextResponse.json({ message: 'PURGE method not supported' }, { status: 405 })
}
export async function LOCK() {
    return NextResponse.json({ message: 'LOCK method not supported' }, { status: 405 })
}
export async function UNLOCK() {
    return NextResponse.json({ message: 'UNLOCK method not supported' }, { status: 405 })
}
export async function PROPFIND() {
    return NextResponse.json({ message: 'PROPFIND method not supported' }, { status: 405 })
}

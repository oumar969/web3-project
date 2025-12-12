import { NextResponse } from 'next/server'

const games = [
  { id: '1', name: 'Chess', players: 2 },
  { id: '2', name: 'Poker', players: 5 },
]

export async function GET() {
  return NextResponse.json(games)
}

'use client'

import { useState } from 'react'

export default function JoinButton({ gameId }: { gameId: string }) {
  const [joined, setJoined] = useState(false)

  return (
    <button onClick={() => setJoined(true)}>
      {joined ? 'Joined!' : 'Join game'}
    </button>
  )
}


import React from 'react'
import Head from 'next/head'

const GameBoard: React.FC = () => {
  const size = 8
  const cells = Array.from({ length: size * size })
  return (
    <div>
      <Head>
        <title>Game Board</title>
        <meta name="description" content="Simple game board page" />
      </Head>
      <main style={{ padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h1>Game Board</h1>
        <div
          style={{
            width: 480,
            height: 480,
            display: 'grid',
            gridTemplateColumns: `repeat(${size}, 1fr)`,
            gap: 4,
            background: '#ddd',
            padding: 4,
            boxSizing: 'border-box',
          }}
        >
          {cells.map((_, i) => (
            <div
              key={i}
              style={{
                background: (Math.floor(i / size) + (i % size)) % 2 === 0 ? '#fff' : '#888',
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#222',
                fontSize: 12,
              }}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default GameBoard

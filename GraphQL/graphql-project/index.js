const express = require('express')// Express framework
const cors = require('cors')// to handle CORS issues
const bodyParser = require('body-parser')// to parse JSON bodies
const { ApolloServer } = require('@apollo/server')// Apollo Server
const { expressMiddleware } = require('@apollo/server/express4') // to integrate Apollo Server with Express

// --- GraphQL schema 
const typeDefs = `
  type Game {
    id: ID!
    creator: String!
    players: [String!]!
    number_of_players: Int!
  }

  type Query {
    games: [Game!]!
  }

  input GameInput {
    creator: String!
    number_of_players: Int!
  }

  type Mutation {
    addGame(game: GameInput!): Game!
  }
`
//type hjælper med at definere strukturen af dataene i GraphQL
//query hjælper med at hente data
//mutation hjælper med at ændre data
//input hjælper med at definere input data strukturen

let games = [
  { id: "1", creator: "Ali", players: ["Ali", "Sara"], number_of_players: 2 },
]

const resolvers = {
  Query: { games: () => games },
  Mutation: {
    addGame: (_, { game }) => {
      const newGame = {
        id: String(games.length + 1),
        creator: game.creator,
        players: [game.creator],
        number_of_players: game.number_of_players
      }
      games.push(newGame)
      return newGame
    }
  }
}

async function startServer() {
  const server = new ApolloServer({ typeDefs, resolvers })
  await server.start()

  const app = express()
  app.use(cors({ origin: 'http://localhost:5173' }))
  app.use(bodyParser.json())
  app.use('/graphql', expressMiddleware(server))

  app.listen(4000, () => {
    console.log('🚀 GraphQL Server running at http://localhost:4000/graphql')
  })
}

startServer()

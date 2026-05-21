import express from 'express'
import { faker } from '@faker-js/faker'
import swaggerJsdoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'
import cors from 'cors'
import http from 'http'
import { WebSocketServer, WebSocket } from 'ws'

interface Transaction {
  id: string
  amount: number
  type: string
  createdAt: Date
}

interface Bet {
  id: string
  amount: number
  status: string
  createdAt: Date
  winAmount: number | null
}

interface Player {
  id: string
  name: string
  email: string
  password: string
  confirmPassword: string
  balance: number
  currency: string
  accessToken: string | null
  bets: Bet[]
  transactions: Transaction[]
}

const app = express()
const port = 3000
const noAuth = process.argv.includes('--no-auth')

function resolvePlayer(authorization: string | undefined): Player | undefined {
  if (noAuth) return players[0]
  if (!authorization) return undefined
  return players.find(p => p.accessToken === authorization.replace('Bearer ', ''))
}

app.use(cors())
app.use(express.json())

const players: Player[] = []

const clients = new Map<string, WebSocket>()

function notifyPlayerUpdate(playerId: string, payload: any) {
  const ws = clients.get(playerId)
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ type: 'update', ...payload }))
  }
}

app.post('/register', (req, res) => {
  const { name, email, password, confirmPassword } = req.body
  const id = faker.string.uuid()

  if (players.find(player => player.email === email))
    return res.status(400).json({ message: 'Email já cadastrado' })

  if (password !== confirmPassword)
    return res.status(400).json({ message: 'Senhas não conferem' })

  players.push({
    id,
    name,
    email,
    password,
    confirmPassword,
    balance: 1000,
    currency: 'BRL',
    accessToken: null,
    bets: [],
    transactions: [],
  })

  res.json({
    id,
    name,
  })
})

app.post('/login', (req, res) => {
  const { email, password } = req.body

  const player = players.find(player => player.email === email && player.password === password)

  if (!player) return res.status(400).json({ message: 'Email ou senha inválidos' })

  const accessToken = faker.string.uuid()

  player.accessToken = accessToken

  res.json({
    id: player.id,
    name: player.name,
    balance: player.balance,
    currency: player.currency,
    accessToken,
  })
})

app.post('/bet', (req, res) => {
  const { amount } = req.body
  const authorization = req.headers.authorization

  const player = resolvePlayer(authorization)
  if (!player) return res.status(401).json({ message: 'Token inválido' })

  if (player.balance < amount) return res.status(400).json({ message: 'Saldo insuficiente' })

  if (amount < 1) return res.status(400).json({ message: 'Valor mínimo para aposta é 1' })

  const isWin = Math.random() < 0.3
  const betTransactionId = faker.string.uuid()

  player.balance = player.balance - amount

  if (isWin) player.balance = player.balance + amount * 2

  player.transactions.push({
    id: betTransactionId,
    amount,
    type: 'bet',
    createdAt: new Date(),
  })

  if (isWin)
    player.transactions.push({
      id: faker.string.uuid(),
      amount: amount * 2,
      type: 'win',
      createdAt: new Date(),
    })

  player.bets.push({
    id: betTransactionId,
    amount,
    status: isWin ? 'win' : 'lost',
    createdAt: new Date(),
    winAmount: isWin ? amount * 2 : null,
  })

  notifyPlayerUpdate(player.id, {
    balance: player.balance
  })

  res.json({
    transactionId: betTransactionId,
    currency: 'BRL',
    balance: player.balance,
    winAmount: isWin ? amount * 2 : null,
  })
})

app.get('/my-bets', (req, res) => {
  const { id, status, page, limit } = req.query
  const authorization = req.headers.authorization

  if (!page || !limit) return res.status(400).json({ message: 'Parâmetros inválidos' })

  const player = resolvePlayer(authorization)
  if (!player) return res.status(401).json({ message: 'Token inválido' })

  const pageNum = Number(page)
  const limitNum = Number(limit)

  const bets = player.bets
    .filter(bet => (!id || bet.id === id) && (!status || bet.status === status) && bet)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())

  const total = bets.length
  const data = bets.slice((pageNum - 1) * limitNum, pageNum * limitNum)

  res.json({
    data,
    total,
    page: pageNum,
    limit: limitNum,
  })
})

app.delete('/my-bet/:id', (req, res) => {
  const { id } = req.params
  const authorization = req.headers.authorization

  const player = resolvePlayer(authorization)
  if (!player) return res.status(401).json({ message: 'Token inválido' })

  const bet = player.bets.find(bet => bet.id === id)

  if (!bet) return res.status(404).json({ message: 'Aposta não encontrada' })

  if (bet.status === 'canceled') return res.status(400).json({ message: 'Aposta já cancelada' })

  if (bet.status === 'win' && player.balance < bet.amount)
    return res.status(400).json({ message: 'Aposta já finalizada' })

  player.balance += bet.amount
  bet.status = 'canceled'

  player.transactions.push({
    id: faker.string.uuid(),
    amount: bet.amount,
    type: 'cancel',
    createdAt: new Date(),
  })

  notifyPlayerUpdate(player.id, {
    balance: player.balance
  })

  res.json({
    transactionId: id,
    balance: player.balance,
    currency: player.currency,
  })
})

app.get('/my-transactions', (req, res) => {
  const { id, type, page, limit } = req.query
  const authorization = req.headers.authorization

  if (!page || !limit) return res.status(400).json({ message: 'Parâmetros inválidos' })

  const player = resolvePlayer(authorization)
  if (!player) return res.status(401).json({ message: 'Token inválido' })

  const pageNum = Number(page)
  const limitNum = Number(limit)

  const transactions = player.transactions
    .filter(
      transaction =>
        (!id || transaction.id === id) && (!type || transaction.type === type) && transaction,
    )
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())

  const total = transactions.length
  const data = transactions.slice((pageNum - 1) * limitNum, pageNum * limitNum)

  res.json({
    data,
    total,
    page: pageNum,
    limit: limitNum,
  })
})

app.use(
  '/docs',
  swaggerUi.serve,
  swaggerUi.setup(
    swaggerJsdoc({
      swaggerDefinition: {
        openapi: '3.0.0',
        info: {
          title: 'Wallet Mock API',
          version: '1.0.0',
        },
      },
      apis: ['api.ts'],
    }),
  ),
)

const server = http.createServer(app)
const wss = new WebSocketServer({ server })

wss.on('connection', (ws) => {
  let authenticatedPlayerId: string | null = null

  ws.on('message', (message) => {
    try {
      const parsed = JSON.parse(message.toString())
      if (parsed.type === 'auth' && parsed.token) {
        const player = players.find(p => p.accessToken === parsed.token)
        if (player) {
          authenticatedPlayerId = player.id
          clients.set(player.id, ws)
          ws.send(JSON.stringify({ type: 'welcome', message: 'Conectado com sucesso!' }))
        }
      }
    } catch (e) {
      console.error('Erro de WebSocket:', e)
    }
  })

  ws.on('close', () => {
    if (authenticatedPlayerId) {
      clients.delete(authenticatedPlayerId)
    }
  })
})

server.listen(port, () => {
  console.log(`Listening with WebSocket: http://localhost:${port}`)
  if (noAuth) console.log('Running in --no-auth mode: token validation is disabled')
})

/**
 * @swagger
 * components:
 *   securitySchemes:
 *    bearerAuth:
 *     type: http
 *     scheme: bearer
 *     bearerFormat: JWT
 *   schemas:
 *     RegisterPlayerDto:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *         - confirmPassword
 *       properties:
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         password:
 *           type: string
 *         confirmPassword:
 *           type: string
 *     RegisterPlayerResponseDto:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         name:
 *           type: string
 *     LoginDto:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *         password:
 *           type: string
 *     LoginResponseDto:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         name:
 *           type: string
 *         balance:
 *           type: integer
 *         currency:
 *           type: string
 *         accessToken:
 *           type: string
 *     BetDto:
 *       type: object
 *       required:
 *         - amount
 *       properties:
 *         amount:
 *           type: number
 *           description: Amount wagered
 *     BetResponseDto:
 *       type: object
 *       properties:
 *         transactionId:
 *           type: string
 *         currency:
 *           type: string
 *         balance:
 *           type: number
 *         winAmount:
 *           type: number
 *     MyBetsResponseDto:
 *        type: object
 *        properties:
 *         id:
 *           type: string
 *         createdAt:
 *           type: string
 *         amount:
 *           type: number
 *         winAmount:
 *           type: number
 *         status:
 *           type: number
 *     MyTransactionResponseDto:
 *        type: object
 *        properties:
 *         id:
 *           type: string
 *         createdAt:
 *           type: string
 *         amount:
 *           type: number
 *         type:
 *           type: number
 *     PaginateTransactionResponseDto:
 *        type: object
 *        properties:
 *         data:
 *           type: array
 *           items:
 *            $ref: '#/components/schemas/MyTransactionResponseDto'
 *         total:
 *           type: number
 *         page:
 *           type: number
 *         limit:
 *           type: number
 *     PaginateResponseDto:
 *        type: object
 *        properties:
 *         data:
 *           type: array
 *           items:
 *            $ref: '#/components/schemas/MyBetsResponseDto'
 *         total:
 *           type: number
 *         page:
 *           type: number
 *         limit:
 *           type: number
 *     CancelBetResponseDto:
 *        type: object
 *        properties:
 *         transactionId:
 *           type: string
 *         balance:
 *          type: number
 *         currency:
 *          type: string
 *
 * /register:
 *   post:
 *     summary: Create a new player
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterPlayerDto'
 *     responses:
 *       201:
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RegisterPlayerResponseDto'
 * /login:
 *   post:
 *     summary: Player login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginDto'
 *     responses:
 *       201:
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponseDto'
 *
 * /bet:
 *   post:
 *     summary: Place a bet
 *     tags: [Bet]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BetDto'
 *     responses:
 *       201:
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BetResponseDto'
 * /my-bet/{id}:
 *   delete:
 *     summary: Cancel a bet
 *     tags: [Bet]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *      - in: path
 *        name: id
 *        schema:
 *          type: string
 *          required: true
 *     responses:
 *       201:
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CancelBetResponseDto'
 * /my-bets:
 *   get:
 *     summary: Get player bets
 *     tags: [Bet]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *      - in: query
 *        name: id
 *        schema:
 *          type: string
 *        required: false
 *      - in: query
 *        name: status
 *        schema:
 *          type: string
 *        required: false
 *      - in: query
 *        name: page
 *        schema:
 *          type: integer
 *        required: true
 *      - in: query
 *        name: limit
 *        schema:
 *          type: integer
 *        required: true
 *     responses:
 *       201:
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/PaginateResponseDto'
 *
 * /my-transactions:
 *   get:
 *     summary: Get player transactions
 *     tags: [Wallet]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *      - in: query
 *        name: id
 *        schema:
 *          type: string
 *        required: false
 *      - in: query
 *        name: type
 *        schema:
 *          type: string
 *        required: false
 *      - in: query
 *        name: page
 *        schema:
 *          type: integer
 *        required: true
 *      - in: query
 *        name: limit
 *        schema:
 *          type: integer
 *        required: true
 *     responses:
 *       201:
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/PaginateTransactionResponseDto'
 *
 */

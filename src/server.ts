import express from 'express'
import { endpointPontos } from './routes/pontos'

export const app = express()

app.use(express.json())
app.use(endpointPontos)

app.listen(3333, () => {
  console.log('O server está rodando.')
})
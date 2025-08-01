import { Router, type Request, type Response } from 'express'
import { mongodb } from '../lib/mongodb'
import { ObjectId } from 'mongodb'

const endpointPontos = Router()

type Ponto = {
  x: number
  y: number
}

endpointPontos.post('/pontos', async (
  request: Request<{}, {}, { pontos: Ponto[] }>,
  response: Response
) => {
  const { pontos } = request.body

  const result = await mongodb.collection('pontos').insertOne({ pontos })

  return response.status(201).json({ id: result.insertedId })
})

endpointPontos.get('/pontos/:id', async (
  request: Request<{ id: string }, {}, {}>,
  response: Response) => {
  
  const { id } = request.params

  console.log(id)

  const ponto = await mongodb.collection('pontos').findOne({
    _id: new ObjectId(id),
  })

  if (!ponto) {
    return response.status(404)
  }

  return response.status(200).json(ponto)
})

export { endpointPontos }
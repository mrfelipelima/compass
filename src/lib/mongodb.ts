import { MongoClient } from 'mongodb'

const uri = "mongodb://docker:docker@localhost:27017"

const client = new MongoClient(uri)

export const mongodb = client.db('logistica')

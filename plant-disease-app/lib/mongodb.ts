import { MongoClient, ServerApiVersion } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/"
const MONGODB_DB = process.env.MONGODB_DB || "plantcare_ai"

let client: MongoClient | null = null
let clientPromise: Promise<MongoClient> | null = null

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined
}

export async function getMongoClient(): Promise<MongoClient> {
  if (client && client.topology && client.topology.isConnected()) {
    return client
  }

  if (!clientPromise) {
    const mongoClient = new MongoClient(MONGODB_URI, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: false,
        deprecationErrors: false,
      },
    })
    clientPromise = mongoClient.connect().then((connected) => {
      client = connected
      return connected
    })
  }
  return clientPromise
}

export async function getDb() {
  const c = await getMongoClient()
  return c.db(MONGODB_DB)
}

export type ChatMessage = {
  role: "user" | "assistant" | "system"
  content: string
  timestamp: Date
}

export async function saveChatMessage(sessionId: string, message: ChatMessage) {
  const db = await getDb()
  const collection = db.collection("messages")
  await collection.insertOne({ sessionId, ...message })
}

export async function getChatHistory(sessionId: string, limit = 30) {
  const db = await getDb()
  const collection = db.collection("messages")
  return collection
    .find({ sessionId })
    .sort({ timestamp: 1 })
    .limit(limit)
    .toArray()
}




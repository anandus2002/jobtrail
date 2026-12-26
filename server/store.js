import { MongoClient } from 'mongodb'
import { sampleJobs } from './sampleJobs.js'

export function memoryStore(initial = sampleJobs()) {
  const jobs = [...initial]
  return {
    list: async () => [...jobs],
    add: async job => { jobs.unshift(job) },
    close: async () => {},
  }
}

export async function mongoStore(uri) {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 })
  try {
    await client.connect()
    const jobs = client.db().collection('jobs')
    await jobs.createIndex({ id: 1 }, { unique: true })
    // Upserts preserve submitted jobs and sample timestamps across restarts.
    await jobs.bulkWrite(sampleJobs().map(job => ({
      updateOne: { filter: { id: job.id }, update: { $setOnInsert: job }, upsert: true },
    })))
    return {
      list: () => jobs.find({}, { projection: { _id: 0 } }).sort({ createdAt: -1, _id: -1 }).toArray(),
      add: job => jobs.insertOne({ ...job }),
      close: () => client.close(),
    }
  } catch (error) {
    await client.close()
    throw error
  }
}

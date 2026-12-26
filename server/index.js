import 'dotenv/config'
import { createApp } from './app.js'
import { memoryStore, mongoStore } from './store.js'

const port = Number(process.env.API_PORT || 4000)
const uri = process.env.MONGODB_URI?.trim()

try {
  const store = uri ? await mongoStore(uri) : memoryStore()
  const server = createApp(store).listen(port, () => {
    console.log('JobTrail API at http://localhost:' + port + ' using ' + (uri ? 'MongoDB' : 'in-memory storage'))
  })

  function shutdown() {
    server.close(async () => { await store.close() })
  }
  process.once('SIGINT', shutdown)
  process.once('SIGTERM', shutdown)
} catch (error) {
  console.error('Unable to start storage (' + error.name + '). Check MONGODB_URI and your database connection.')
  process.exitCode = 1
}

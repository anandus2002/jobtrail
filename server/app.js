import { randomUUID } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import express from 'express'
import { validateJob } from '../shared/jobs.js'

export function createApp(store) {
  const app = express()
  app.disable('x-powered-by')
  app.use(express.json({ limit: '64kb' }))

  app.get('/jobs', async (_req, res) => {
    res.set('Cache-Control', 'no-store').json(await store.list())
  })

  app.post('/jobs', async (req, res) => {
    const { job, errors } = validateJob(req.body)
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: 'Check the highlighted fields.', errors })
    }

    const record = { ...job, id: randomUUID(), createdAt: new Date().toISOString() }
    await store.add(record)
    res.status(201).json(record)
  })

  // In production Express serves the compiled React app on the same port.
  app.use(express.static(fileURLToPath(new URL('../client/dist/', import.meta.url))))
  app.use((_req, res) => res.status(404).json({ message: 'Route not found.' }))
  app.use((error, _req, res, _next) => {
    if (error.type === 'entity.parse.failed') {
      return res.status(400).json({ message: 'Invalid JSON.' })
    }
    if (error.type === 'entity.too.large') {
      return res.status(413).json({ message: 'Request too large.' })
    }
    console.error('Job storage error:', error.name)
    res.status(500).json({ message: 'Job storage is unavailable. Please try again.' })
  })
  return app
}

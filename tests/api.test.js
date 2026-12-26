import assert from 'node:assert/strict'
import { once } from 'node:events'
import { test } from 'node:test'
import { createApp } from '../server/app.js'
import { memoryStore } from '../server/store.js'

const fields = {
  title: '  React Developer ',
  company: 'Acme',
  location: 'Kochi',
  category: 'Development',
  description: 'Build and test reusable React components.',
}

async function api(t) {
  const server = createApp(memoryStore()).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => new Promise(resolve => server.close(resolve)))
  const url = 'http://127.0.0.1:' + server.address().port + '/jobs'
  return {
    list: () => fetch(url),
    post: body => fetch(url, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  }
}

test('GET /jobs returns the sample postings, newest first', async t => {
  const { list } = await api(t)
  const response = await list()
  assert.equal(response.status, 200)
  const jobs = await response.json()
  assert.ok(jobs.length > 0)
  assert.ok(jobs.every((job, i) => !i || job.createdAt <= jobs[i - 1].createdAt))
})

test('POST /jobs accepts five required fields and the next GET includes the new job', async t => {
  const { list, post } = await api(t)
  const original = await (await list()).json()
  const response = await post({ ...fields, id: 'forged-id', hidden: true })
  assert.equal(response.status, 201)
  const job = await response.json()
  assert.equal(job.title, 'React Developer')
  assert.equal(job.type, 'Full-time')
  assert.notEqual(job.id, 'forged-id')
  assert.equal(job.hidden, undefined)
  const jobs = await (await list()).json()
  assert.equal(jobs.length, original.length + 1)
  assert.deepEqual(jobs[0], job)
})

test('invalid posts return field errors and never change the list', async t => {
  const { list, post } = await api(t)
  const before = await (await list()).json()
  for (const [key, value] of Object.entries({
    title: '   ', company: {}, location: '', category: 'Unknown', description: 'x'.repeat(5001), type: 'other',
  })) {
    const response = await post({ ...fields, [key]: value })
    assert.equal(response.status, 400)
    assert.ok((await response.json()).errors[key])
  }
  assert.deepEqual(await (await list()).json(), before)
})

test('malformed JSON and oversized payloads get useful status codes', async t => {
  const { post } = await api(t)
  assert.equal((await post('{')).status, 400)
  assert.equal((await post({ description: 'z'.repeat(70000) })).status, 413)
})

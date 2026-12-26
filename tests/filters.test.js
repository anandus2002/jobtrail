import { test } from 'node:test'
import assert from 'node:assert/strict'
import { filterJobs, initialFilters, timeAgo } from '../client/src/filters.js'
import { sampleJobs } from '../server/sampleJobs.js'

const jobs = sampleJobs()
const results = override => filterJobs(jobs, { ...initialFilters, ...override })

test('search matches titles or company names regardless of case and spacing', () => {
  assert.equal(results({ query: '  liNEAr ' })[0].title, 'Frontend Developer')
  assert.equal(results({ query: 'frontEnd' })[0].company, 'Linear')
  assert.deepEqual(results({ query: 'no-match-123' }), [])
})

test('category, location and keyword filters intersect and can be cleared', () => {
  const filters = { query: 'designer', category: 'Design', location: 'Remote' }
  assert.deepEqual(results(filters).map(job => job.company), ['Dropbox'])
  assert.deepEqual(results({ ...filters, category: 'Product' }), [])
  assert.deepEqual(results({}), jobs)
})

test('sorting does not mutate the API results', () => {
  const first = jobs[0]
  assert.equal(results({ sort: 'oldest' })[0], jobs.at(-1))
  assert.equal(results({ sort: 'title' })[0].title, 'Account Executive')
  assert.equal(jobs[0], first)
})

test('posting time changes between minutes, hours and days', () => {
  const created = new Date(0).toISOString()
  assert.equal(timeAgo(created, 5000), 'Just now')
  assert.equal(timeAgo(created, 180000), '3 min ago')
  assert.equal(timeAgo(created, 3600000), '1h ago')
  assert.equal(timeAgo(created, 86400000), '1d ago')
})

export const initialFilters = { query: '', location: '', category: '', sort: 'newest' }

export function filterJobs(jobs, filters) {
  const { query, location, category, sort } = filters
  const keyword = query.trim().toLowerCase()
  const results = jobs.filter(job =>
    (!category || job.category === category) &&
    (!location || job.location === location) &&
    (job.title.toLowerCase().includes(keyword) || job.company.toLowerCase().includes(keyword))
  )

  if (sort === 'title') return results.sort((a, b) => a.title.localeCompare(b.title))
  const direction = sort === 'oldest' ? 1 : -1
  return results.sort((a, b) => direction * a.createdAt.localeCompare(b.createdAt))
}

export function timeAgo(createdAt, now = Date.now()) {
  const mins = Math.floor((now - Date.parse(createdAt)) / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return mins + ' min ago'
  if (mins < 1440) return Math.floor(mins / 60) + 'h ago'
  return Math.floor(mins / 1440) + 'd ago'
}

import { useCallback, useEffect, useRef, useState } from 'react'

export function useJobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const request = useRef(null)

  const refresh = useCallback(async () => {
    request.current?.abort()
    const controller = new AbortController()
    request.current = controller
    setError('')
    setLoading(true)
    try {
      const response = await fetch('/jobs', { signal: controller.signal })
      if (!response.ok) throw new Error('Cannot load jobs')
      setJobs(await response.json())
    } catch {
      if (!controller.signal.aborted) setError('Unable to refresh jobs. Check your connection and try again.')
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
    return () => request.current?.abort()
  }, [refresh])

  async function postJob(job) {
    const response = await fetch('/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(job),
    })
    const data = await response.json()
    if (!response.ok) throw Object.assign(new Error(data.message), { fields: data.errors })

    // Keep the confirmed POST visible even if the follow-up GET fails.
    setJobs(current => [data, ...current.filter(item => item.id !== data.id)])
    refresh()
  }

  return { jobs, loading, error, refresh, postJob }
}

import { useEffect, useState } from 'react'

const key = 'jobtrail.saved'

function readSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem(key))
    if (Array.isArray(ids)) return ids.filter(id => typeof id === 'string')
  } catch {
    // Storage may be unavailable in private browsing mode.
  }
  return []
}

export function useSavedJobs() {
  const [saved, setSaved] = useState(readSaved)

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(saved))
    } catch {
      // Keep bookmarks available in this session.
    }
  }, [saved])

  function toggle(id) {
    setSaved(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id])
  }

  return { saved, toggle }
}

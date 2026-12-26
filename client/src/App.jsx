import { useEffect, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Header, Footer } from './components/Navigation.jsx'
import SearchHero from './components/SearchHero.jsx'
import JobBoard from './components/JobBoard.jsx'
import PostJob from './components/PostJob.jsx'
import JobDetails from './components/JobDetails.jsx'
import { useJobs } from './hooks/useJobs.js'
import { useSavedJobs } from './hooks/useSavedJobs.js'
import { initialFilters, filterJobs } from './filters.js'
import styles from './App.module.css'

function currentSection() {
  const hash = window.location.hash.slice(1)
  return ['jobs', 'saved', 'contact'].includes(hash) ? hash : 'home'
}

export default function App() {
  const { jobs, loading, error, refresh, postJob } = useJobs()
  const { saved, toggle } = useSavedJobs()
  const [section, setSection] = useState(currentSection)
  const [filters, setFilters] = useState(initialFilters)
  const [posting, setPosting] = useState(false)
  const [selected, setSelected] = useState(null)
  const [notice, setNotice] = useState('')

  const savedOnly = section === 'saved'
  const savedJobs = jobs.filter(job => saved.includes(job.id))
  const results = filterJobs(savedOnly ? savedJobs : jobs, filters)
  const locations = [...new Set(jobs.map(job => job.location))].sort()

  useEffect(() => {
    function onHashChange() {
      setSection(currentSection())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 3500)
    return () => clearTimeout(timer)
  }, [notice])

  function changeFilters(patch) {
    setFilters(previous => ({ ...previous, ...patch }))
  }

  function navigate(next, reset = true) {
    if (reset) setFilters(initialFilters)
    setSection(next)
    if (window.location.hash !== '#' + next) window.location.hash = next
    // The saved list and all jobs share the same board.
    requestAnimationFrame(() => document.getElementById(next === 'saved' ? 'jobs' : next)?.scrollIntoView())
  }

  function bookmark(job) {
    setNotice(saved.includes(job.id) ? 'Removed from saved jobs' : 'Job saved')
    toggle(job.id)
  }

  async function publish(job) {
    await postJob(job)
    setPosting(false)
    setNotice('Your job was posted successfully')
    navigate('jobs')
  }

  return (
    <>
      <Header section={section} count={savedJobs.length} onNavigate={navigate} onPost={() => setPosting(true)} />
      <main>
        <SearchHero
          filters={filters} onChange={changeFilters} locations={locations}
          onSearch={() => navigate(savedOnly ? 'saved' : 'jobs', false)}
        />
        <JobBoard
          jobs={results} loading={loading} error={error} onRetry={refresh}
          saved={saved} savedOnly={savedOnly} savedCount={savedJobs.length}
          filters={filters} onChange={changeFilters} onReset={() => setFilters(initialFilters)}
          onBrowse={() => navigate('jobs')} onOpen={setSelected} onBookmark={bookmark}
        />
      </main>
      <Footer onNavigate={navigate} onPost={() => setPosting(true)} />
      {posting && <PostJob onSubmit={publish} onClose={() => setPosting(false)} />}
      {selected && (
        <JobDetails job={selected} saved={saved.includes(selected.id)}
          onBookmark={bookmark} onClose={() => setSelected(null)} />
      )}
      <div role="status" className={styles.toast}>
        {notice && <><CheckCircle2 size={20} aria-hidden="true" />{notice}</>}
      </div>
    </>
  )
}

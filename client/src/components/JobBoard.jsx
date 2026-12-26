import { useEffect, useState } from 'react'
import {
  ArrowDownWideNarrow, Bookmark, ChartNoAxesColumn, ChevronDown, CodeXml,
  Layers3, LayoutGrid, Megaphone, Palette, SearchX, TrendingUp, X,
} from 'lucide-react'
import { categories } from '../../../shared/jobs.js'
import JobCard from './JobCard.jsx'
import styles from './JobBoard.module.css'

const icons = {
  '': LayoutGrid, Design: Palette, Development: CodeXml, Marketing: Megaphone,
  Product: Layers3, Sales: TrendingUp, Data: ChartNoAxesColumn,
}

function Categories({ category, onChange }) {
  return (
    <div className={styles.categories} role="group" aria-label="Filter by category">
      {['', ...categories].map(name => {
        const Icon = icons[name] || Layers3
        return (
          <button key={name} aria-pressed={category === name} onClick={() => onChange({ category: name })}>
            <Icon size={17} aria-hidden="true" /> {name || 'All jobs'}
          </button>
        )
      })}
    </div>
  )
}

function EmptyList({ noSaved, onBrowse, onReset }) {
  return (
    <div className={styles.empty}>
      {noSaved ? <Bookmark /> : <SearchX />}
      <h3>{noSaved ? 'No saved jobs yet' : 'No matching jobs'}</h3>
      <p>{noSaved ? 'Use the bookmark on a job to keep it here.' : 'Try a different title, company or location.'}</p>
      <button className="primary" onClick={noSaved ? onBrowse : onReset}>
        {noSaved ? 'Browse jobs' : 'Clear filters'}
      </button>
    </div>
  )
}

export default function JobBoard({
  jobs, loading, error, onRetry, savedOnly, saved, savedCount, filters, onChange, onReset,
  onBrowse, onOpen, onBookmark,
}) {
  const [now, setNow] = useState(Date.now)
  const filtered = filters.query.trim() || filters.location || filters.category
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="jobs" className={'container ' + styles.board} aria-labelledby="board-title">
      <div className={styles.toolbar}>
        <h2 id="board-title" aria-live="polite">
          {savedOnly ? 'Saved jobs' : filtered ? 'Matching jobs' : 'Latest jobs'}
          {!loading && <span>{jobs.length}</span>}
        </h2>
        <label className={styles.sort}>
          <ArrowDownWideNarrow size={18} aria-hidden="true" />
          <select aria-label="Sort jobs" value={filters.sort} onChange={event => onChange({ sort: event.target.value })}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title A–Z</option>
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </label>
      </div>
      <Categories category={filters.category} onChange={onChange} />
      {(filters.query.trim() || filters.location || savedOnly) && (
        <div className={styles.summary}>
          {filters.query.trim() && <button onClick={() => onChange({ query: '' })}>
            “{filters.query.trim()}” <X size={15} aria-label="Remove search" />
          </button>}
          {filters.location && <button onClick={() => onChange({ location: '' })}>
            {filters.location} <X size={15} aria-label="Remove location" />
          </button>}
          {savedOnly && <button onClick={onBrowse}>Browse all jobs</button>}
        </div>
      )}
      {error && <div className={styles.error} role="alert">{error} <button onClick={onRetry}>Retry</button></div>}
      {loading && !jobs.length && <p role="status">Loading jobs…</p>}
      {!loading && !error && !jobs.length && (
        <EmptyList noSaved={savedOnly && !savedCount} onBrowse={onBrowse} onReset={onReset} />
      )}
      <div className={styles.grid}>
        {jobs.map(job => (
          <JobCard key={job.id} job={job} now={now} saved={saved.includes(job.id)}
            onOpen={onOpen} onBookmark={onBookmark} />
        ))}
      </div>
    </section>
  )
}

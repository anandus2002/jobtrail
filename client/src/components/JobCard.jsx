import { Bookmark, Clock3, MapPin } from 'lucide-react'
import { timeAgo } from '../filters.js'
import CompanyMark from './CompanyMark.jsx'
import styles from './JobCard.module.css'

export function JobInfo({ job, now }) {
  return (
    <>
      <div className={styles.tags}>
        <span data-category={job.category}>{job.category}</span>
        <span>{job.type}</span>
      </div>
      <div className={styles.meta}>
        <span><MapPin size={16} aria-hidden="true" />{job.location}</span>
        <time dateTime={job.createdAt} title={new Date(job.createdAt).toLocaleString()}>
          <Clock3 size={15} aria-hidden="true" />{timeAgo(job.createdAt, now)}
        </time>
      </div>
    </>
  )
}

export default function JobCard({ job, saved, now, onOpen, onBookmark }) {
  return (
    <article className={styles.card}>
      <div className={styles.head}>
        <CompanyMark company={job.company} />
        <div className={styles.identity}>
          <h3>
            <button className={styles.open} onClick={() => onOpen(job)}>{job.title}</button>
          </h3>
          <p>{job.company}</p>
        </div>
        <button className={styles.bookmark} onClick={() => onBookmark(job)}
          aria-label={(saved ? 'Unsave ' : 'Save ') + job.title + ' at ' + job.company}
          aria-pressed={saved}>
          <Bookmark size={21} strokeWidth={1.8} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <JobInfo job={job} now={now} />
    </article>
  )
}

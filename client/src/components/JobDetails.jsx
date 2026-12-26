import { Bookmark } from 'lucide-react'
import Dialog from './Dialog.jsx'
import CompanyMark from './CompanyMark.jsx'
import { JobInfo } from './JobCard.jsx'
import styles from './Dialog.module.css'

export default function JobDetails({ job, saved, onClose, onBookmark }) {
  return (
    <Dialog onClose={onClose}>
      <div className={styles.details}>
        <CompanyMark company={job.company} />
        <div>
          <h2 id="dialog-title">{job.title}</h2>
          <p>{job.company}</p>
        </div>
      </div>
      <JobInfo job={job} />
      <h3>Job description</h3>
      <p className={styles.description}>{job.description}</p>
      <div className={styles.actions}>
        <button type="button" className="secondary" onClick={onClose}>Close</button>
        <button className="primary" onClick={() => onBookmark(job)} aria-pressed={saved}>
          <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
          {saved ? 'Saved' : 'Save job'}
        </button>
      </div>
    </Dialog>
  )
}

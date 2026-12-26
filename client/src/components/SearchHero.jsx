import { ChevronDown, MapPin, Search, X } from 'lucide-react'
import styles from './SearchHero.module.css'

export default function SearchHero({ filters, onChange, locations, onSearch }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={'container ' + styles.inner}>
        <h1 id="hero-title">Find Your <span>Dream Job.</span></h1>
        <p>Explore open roles and take the next step in your career.</p>
        <form role="search" className={styles.search} onSubmit={event => {
          event.preventDefault()
          onSearch()
        }}>
          <div className={styles.keyword}>
            <Search size={21} aria-hidden="true" />
            <input type="text" aria-label="Job title or company" placeholder="Job title or company"
              value={filters.query} onChange={event => onChange({ query: event.target.value })} />
            {filters.query && <button type="button" aria-label="Clear search" onClick={() => onChange({ query: '' })}>
              <X size={17} />
            </button>}
          </div>
          <label className={styles.location}>
            <MapPin size={20} aria-hidden="true" />
            <select aria-label="Location" onChange={event => onChange({ location: event.target.value })}
              value={filters.location}>
              <option value="">All locations</option>
              {locations.map(place => <option key={place} value={place}>{place}</option>)}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </label>
          <button className="primary" type="submit">Search jobs</button>
        </form>
      </div>
    </section>
  )
}

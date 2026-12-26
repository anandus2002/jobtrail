import { useState } from 'react'
import { Menu, Plus, X } from 'lucide-react'
import { FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { SiX } from 'react-icons/si'
import styles from './Navigation.module.css'

function Brand({ onNavigate }) {
  return (
    <a href="#home" className={styles.brand} onClick={event => {
      event.preventDefault()
      onNavigate('home')
    }}>
      <img src="/mountain.svg" width="42" height="36" alt="" />
      JobTrail
    </a>
  )
}

const links = { home: 'Home', jobs: 'Jobs', saved: 'Saved jobs', contact: 'Contact' }

export function Header({ section, count, onNavigate, onPost }) {
  const [open, setOpen] = useState(false)

  function visit(key) {
    setOpen(false)
    onNavigate(key, key !== 'contact')
  }

  return (
    <header id="home" className={styles.header} onKeyDown={event => {
      if (event.key === 'Escape') setOpen(false)
    }}>
      <div className={'container ' + styles.bar}>
        <Brand onNavigate={visit} />
        <nav id="navigation" aria-label="Main" className={styles.nav} data-open={open}>
          {Object.entries(links).map(([key, label]) => (
            <a key={key} href={'#' + key} aria-current={section === key ? 'page' : undefined}
              onClick={event => { event.preventDefault(); visit(key) }}>
              {label}{key === 'saved' && count > 0 && <span>{count}</span>}
            </a>
          ))}
        </nav>
        <div className={styles.actions}>
          <button className="primary" onClick={() => { setOpen(false); onPost() }}>
            <Plus size={19} aria-hidden="true" /> Post a Job
          </button>
          <button className={styles.menu} aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

export function Footer({ onNavigate, onPost }) {
  const url = encodeURIComponent(window.location.origin + '/')
  return (
    <footer className={styles.footer} id="contact">
      <div className={'container ' + styles.footRow}>
        <Brand onNavigate={onNavigate} />
        <nav aria-label="Footer">
          <a href="#jobs" onClick={event => { event.preventDefault(); onNavigate('jobs') }}>Browse jobs</a>
          <button onClick={onPost}>Post a Job</button>
          <a href="mailto:hello@jobtrail.example">hello@jobtrail.example</a>
        </nav>
        <div className={styles.social}>
          <span>Share</span>
          <a aria-label="Share on LinkedIn" href={'https://www.linkedin.com/sharing/share-offsite/?url=' + url}
            target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
          <a aria-label="Share on X" href={'https://twitter.com/intent/tweet?url=' + url}
            target="_blank" rel="noreferrer"><SiX /></a>
          <a aria-label="Share on WhatsApp" href={'https://wa.me/?text=' + url}
            target="_blank" rel="noreferrer"><FaWhatsapp /></a>
        </div>
      </div>
      <div className={'container ' + styles.disclaimer}>© {new Date().getFullYear()} JobTrail. Sample listings are for demonstration only.</div>
    </footer>
  )
}

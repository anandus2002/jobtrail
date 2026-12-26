import {
  SiAirbnb, SiAtlassian, SiDiscord, SiDropbox, SiGithub, SiLinear, SiNotion,
  SiShopify, SiSpotify, SiStripe, SiVercel,
} from 'react-icons/si'
import styles from './JobCard.module.css'

function Figma() {
  return (
    <svg viewBox="0 0 20 30" height="31" width="21">
      <path fill="#F24E1E" d="M5 0h5v10H5A5 5 0 0 1 5 0Z" />
      <path fill="#FF7262" d="M10 0h5a5 5 0 0 1 0 10h-5Z" />
      <path fill="#A259FF" d="M5 10h5v10H5a5 5 0 0 1 0-10Z" />
      <circle fill="#1ABCFE" cx="15" cy="15" r="5" />
      <path fill="#0ACF83" d="M5 20h5v5a5 5 0 1 1-5-5Z" />
    </svg>
  )
}

const brands = {
  Figma: [Figma, '#16161a'],
  Linear: [SiLinear, '#6564e8'],
  Spotify: [SiSpotify, '#1ed760', '#0d1612'],
  Notion: [SiNotion, '#f4f4f4', '#151515'],
  Stripe: [SiStripe, '#645bff'],
  Airbnb: [SiAirbnb, '#ff5364'],
  Shopify: [SiShopify, '#78a62c'],
  Dropbox: [SiDropbox, '#0660ff'],
  GitHub: [SiGithub, '#1a2029'],
  Discord: [SiDiscord, '#5865f2'],
  Atlassian: [SiAtlassian, '#1657c5'],
  Vercel: [SiVercel, '#171717'],
}

export default function CompanyMark({ company }) {
  const [Icon, background, color] = Object.hasOwn(brands, company) ? brands[company] : []
  const initials = company.split(/\s+/).slice(0, 2).map(part => part[0]).join('')
  return (
    <span aria-hidden="true" className={styles.mark} style={{ background, color }}>
      {Icon ? <Icon size={29} /> : initials.toUpperCase()}
    </span>
  )
}

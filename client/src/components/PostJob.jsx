import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { categories, jobTypes, limits, validateJob } from '../../../shared/jobs.js'
import Dialog from './Dialog.jsx'
import styles from './Dialog.module.css'

const fields = [
  { name: 'title', label: 'Job title', placeholder: 'e.g. Frontend Developer' },
  { name: 'company', label: 'Company name', placeholder: 'e.g. Acme' },
  { name: 'category', label: 'Category', options: categories, placeholder: 'Select category' },
  { name: 'type', label: 'Employment type', options: jobTypes },
  { name: 'location', label: 'Location', placeholder: 'e.g. Kochi, India or Remote' },
  { name: 'description', label: 'Description', placeholder: 'Describe the role, responsibilities and skills needed.' },
]

function Field({ field, error }) {
  const { name, label, options, placeholder } = field
  const props = {
    name, id: 'post-' + name, required: true, 'aria-invalid': Boolean(error),
    'aria-describedby': error ? name + '-error' : undefined,
  }

  return (
    <div className={options ? styles.half : styles.full}>
      <label htmlFor={props.id}>{label}</label>
      {options ? (
        <div className={styles.select}>
          <select {...props} defaultValue={placeholder ? '' : options[0]}>
            {placeholder && <option value="" disabled>{placeholder}</option>}
            {options.map(value => <option key={value}>{value}</option>)}
          </select>
          <ChevronDown aria-hidden="true" size={17} />
        </div>
      ) : name === 'description' ? (
        <textarea {...props} placeholder={placeholder} maxLength={limits[name]} rows={4} />
      ) : (
        <input {...props} type="text" placeholder={placeholder} maxLength={limits[name]} />
      )}
      {error && <small id={name + '-error'}>{error}</small>}
    </div>
  )
}

export default function PostJob({ onSubmit, onClose }) {
  const [errors, setErrors] = useState({})
  const [pending, setPending] = useState(false)

  async function submit(event) {
    event.preventDefault()
    if (pending) return
    const form = event.currentTarget
    const { job, errors: problems } = validateJob(Object.fromEntries(new FormData(form)))
    setErrors(problems)
    if (Object.keys(problems).length) {
      form.elements.namedItem(Object.keys(problems)[0])?.focus()
      return
    }
    setPending(true)
    try {
      await onSubmit(job)
    } catch (error) {
      setErrors(error.fields || { form: 'Unable to post the job. Check the connection and try again.' })
      setPending(false)
    }
  }

  return (
    <Dialog onClose={onClose} busy={pending}>
      <h2 id="dialog-title">Post a Job</h2>
      <p>Fill in the details to publish a new opening.</p>
      <form onSubmit={submit} className={styles.form} noValidate onChange={event => {
        const name = event.target.name
        setErrors(previous => ({ ...previous, [name]: '', form: '' }))
      }}>
        {fields.map(field => <Field key={field.name} field={field} error={errors[field.name]} />)}
        {errors.form && <small className={styles.full} role="alert">{errors.form}</small>}
        <div className={styles.actions}>
          <button type="button" className="secondary" disabled={pending} onClick={onClose}>Cancel</button>
          <button className="primary" type="submit" disabled={pending}>
            {pending ? 'Posting…' : 'Post job'}
          </button>
        </div>
      </form>
    </Dialog>
  )
}

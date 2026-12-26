export const categories = ['Design', 'Development', 'Marketing', 'Product', 'Sales', 'Data']
export const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship']
export const limits = { title: 100, company: 80, location: 80, description: 5000 }

const labels = {
  title: 'Job title',
  company: 'Company name',
  location: 'Location',
  description: 'Description',
}

const clean = value => typeof value === 'string' ? value.trim() : ''

// Return only the permitted fields. IDs and timestamps belong to the server.
export function validateJob(input) {
  const errors = {}
  const job = {}
  for (const [key, max] of Object.entries(limits)) {
    const value = clean(input?.[key])
    if (!value) errors[key] = labels[key] + ' is required.'
    else if (value.length > max) errors[key] = 'Use at most ' + max + ' characters.'
    job[key] = value
  }

  job.category = clean(input?.category)
  if (!categories.includes(job.category)) errors.category = 'Choose a category.'
  // A client can submit just the five required assessment fields.
  job.type = input?.type === undefined ? 'Full-time' : clean(input.type)
  if (!jobTypes.includes(job.type)) errors.type = 'Choose an employment type.'

  return { job, errors }
}

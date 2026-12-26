// Fictional openings for demonstrating the board. Stable IDs keep bookmarks valid on restart.
const samples = [
  {
    title: 'Product Designer', company: 'Figma', category: 'Design',
    location: 'Bengaluru, India', type: 'Full-time', hoursAgo: 2,
    description: 'Help design how creative teams share early ideas and turn feedback into polished work. You will research collaboration habits, prototype new interactions and test them with designers.\n\nBring a portfolio that explains the decisions behind your designs and an interest in accessible interfaces.',
  },
  {
    title: 'Frontend Developer', company: 'Linear', category: 'Development',
    location: 'Remote', type: 'Full-time', hoursAgo: 4,
    description: 'Build keyboard-friendly project views in React and TypeScript. Work with the design team to refine interactions and keep the interface responsive on large projects.\n\nYou should be comfortable with hooks, component tests and browser performance tools.',
  },
  {
    title: 'Marketing Specialist', company: 'Spotify', category: 'Marketing',
    location: 'Mumbai, India', type: 'Full-time', hoursAgo: 6,
    description: 'Plan campaigns that help listeners discover emerging artists. Coordinate launches with editors, write campaign briefs and measure how recommendations affect listening habits.\n\nThis role suits a clear writer who is happy working with spreadsheets and audience data.',
  },
  {
    title: 'Product Manager', company: 'Notion', category: 'Product',
    location: 'Remote', type: 'Full-time', hoursAgo: 10,
    description: 'Improve the first week for teams moving to a shared workspace. Interview new customers, map out common obstacles and run experiments with design and engineering partners.',
  },
  {
    title: 'Backend Engineer', company: 'Stripe', category: 'Development',
    location: 'Hyderabad, India', type: 'Full-time', hoursAgo: 16,
    description: 'Develop and test APIs for a merchant reporting dashboard. Own small features from the database query to the published API reference. Experience with Node.js and relational databases will be useful.',
  },
  {
    title: 'Data Analyst', company: 'Airbnb', category: 'Data',
    location: 'Gurugram, India', type: 'Contract', hoursAgo: 22,
    description: 'Use SQL and Python to understand how guests compare stays. Create weekly reports, document metric definitions and share recommendations with the search team.',
  },
  {
    title: 'Sales Associate', company: 'Shopify', category: 'Sales',
    location: 'Kochi, India', type: 'Full-time', hoursAgo: 28,
    description: 'Guide small businesses through their first online store setup. Prepare product demos and keep accurate notes on merchant needs. Strong listening and presentation skills are important.',
  },
  {
    title: 'Visual Designer', company: 'Dropbox', category: 'Design',
    location: 'Remote', type: 'Contract', hoursAgo: 35,
    description: 'Create illustrations, launch graphics and reusable templates for product announcements. Work with writers to adapt the same visual idea for email, social and web.',
  },
  {
    title: 'Software Engineer Intern', company: 'GitHub', category: 'Development',
    location: 'Bengaluru, India', type: 'Internship', hoursAgo: 52,
    description: 'Pair with an engineer to improve code review tools. You will work on small issues, write tests and participate in pull request reviews. Familiarity with Git and JavaScript is helpful.',
  },
  {
    title: 'Community Manager', company: 'Discord', category: 'Marketing',
    location: 'Pune, India', type: 'Part-time', hoursAgo: 74,
    description: 'Support local creator communities by hosting online events and building a practical guide for new moderators. Gather feedback and share common concerns with the product team.',
  },
  {
    title: 'Product Analyst', company: 'Atlassian', category: 'Data',
    location: 'Chennai, India', type: 'Full-time', hoursAgo: 91,
    description: 'Build dashboards for planning and reporting features. Partner with engineers to verify event data, then present trends and suggested improvements to product managers.',
  },
  {
    title: 'Account Executive', company: 'Vercel', category: 'Sales',
    location: 'Remote', type: 'Full-time', hoursAgo: 120,
    description: 'Help development teams evaluate hosting options. Run discovery calls, coordinate technical demos and create onboarding plans with customer success partners.',
  },
]

export function sampleJobs(now = Date.now()) {
  return samples.map(({ hoursAgo, ...job }) => ({
    ...job,
    id: 'sample-' + job.company.toLowerCase(),
    createdAt: new Date(now - hoursAgo * 3600000).toISOString(),
  }))
}

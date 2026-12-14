// Everything personal lives here. Edit this file to make the site yours.
// Values marked "sample" are placeholders: swap them for the real thing.

export const site = {
  name: 'Blaise',
  role: 'Head of Care & VP of Products',
  city: 'Nairobi',
  country: 'Kenya',
  timezone: 'Africa/Nairobi',
  status: 'Open to mentoring and speaking',
  email: 'hello@blaise.me', // sample
  intro:
    'One team hears what people need, the other decides what we build next, and my job is to keep them in the same room.',
  about: [
    "I'm Blaise, Head of Care and VP of Products, based in Nairobi. I sit where customer conversations and product decisions meet, and I care a lot about closing the gap between the two.", // sample
    'I came up through customer support, so I still read tickets every week. It keeps the roadmap honest and reminds me who we are building for.', // sample
    "Away from work I'm usually following motorsport and football, out on an adventure, or watching a good movie.",
  ],
  facts: [
    { k: 'Role', v: 'Head of Care & VP of Products' },
    { k: 'Based in', v: 'Nairobi, Kenya' },
    { k: 'Leads', v: 'Customer care and product teams' },
    { k: 'Off screen', v: 'Motorsport, football, adventure, movies' },
  ],
  now: [
    'Joining support themes into the product backlog',
    'Hiring for the care team',
    'Reading Continuous Discovery Habits',
  ], // sample
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' }, // sample: add your profile URL
    { label: 'GitHub', href: 'https://github.com/blaise-kav' },
    { label: 'X', href: 'https://x.com/' }, // sample
  ],
};

export const hats = [
  {
    name: 'Care',
    line: 'Every customer heard, quickly and properly.',
    items: ['Lead the care team and its standards', 'Turn conversations into insight', 'Playbooks so great service scales'],
  },
  {
    name: 'Product',
    line: 'Deciding what we build next, and what we don’t.',
    items: ['Own the roadmap and how it is made', 'Discovery with real customers', 'Ship small, measure honestly'],
  },
];

export const principles = [
  { title: 'Ask why twice', text: 'The first answer is the symptom. The second is usually the product problem.' },
  { title: 'Care and product together', text: 'Whoever hears the complaint should sit next to whoever can fix it.' },
  { title: 'Small and shipped', text: 'A modest fix this week beats a grand plan next quarter.' },
  { title: 'Write it down', text: 'Clear docs let a team move fast without waiting on one person.' },
];

// Care projects.
export const projects = [
  {
    slug: 'dreamsite', title: 'DIY Dreamsite', area: 'Care', year: '2026', icon: 'rocket',
    text: 'Onboarded the client onto WP Maintain, set up with their own white-label branding.',
    tags: ['WP Maintain', 'Onboarding', 'White-label'], hue: 175,
  },
  {
    slug: 'sparktank', title: 'Sparktank agency', area: 'Care', year: '2026', icon: 'chat',
    text: 'Full white-label setup on the agency’s own domain, with ongoing care support for their clients.',
    tags: ['White-label', 'Custom domain', 'Care support'], hue: 220,
  },
  {
    slug: 'pressable', title: 'Pressable support', area: 'Care', year: '2024', icon: 'book',
    text: 'Customer care support for Pressable, the managed WordPress hosting platform.',
    tags: ['Support', 'WordPress hosting'], hue: 190,
  },
];

// Products Blaise has built. Real, with live links.
export const products = [
  {
    name: 'WP Maintain', kind: 'WordPress maintenance app', year: '2026', logo: 'wpmaintain.webp', url: 'https://app.wpmaintain.com', host: 'app.wpmaintain.com',
    line: 'WordPress management for agencies and hosts.',
    text: 'One platform to look after many WordPress sites: bulk updates, monitoring and white-label options for agencies and hosting companies.',
    tags: ['SaaS', 'Maintenance', 'White-label'],
  },
  {
    name: 'WP Quoter', kind: 'Quotation app', year: '2026', logo: 'wpquoter.webp', url: 'https://app.wpquoter.com', host: 'app.wpquoter.com',
    line: 'WordPress project quotes in minutes.',
    text: 'A quoting tool for WordPress agencies: build proposals from a service catalog, follow the workspace’s pricing rules, and move each quote from draft to sent to accepted.',
    tags: ['SaaS', 'Agencies', 'Proposals'],
  },
];

// Sections in reading order: the menu, footer and "next section" links all come from here.
export const SECTIONS = [
  { href: '/manifesto/', short: 'Manifesto', label: 'Manifesto', blurb: 'Why human formation must be renewed, in nine movements.' },
  { href: '/foundations/', label: 'Historical Foundations', blurb: 'Paideia, the liberal arts, humanism and the industrial school.' },
  { href: '/ai-transition/', label: 'The AI Transition', blurb: 'What METR measures, what it does not, and three planning horizons.' },
  { href: '/framework/', short: 'Framework', label: 'The Knowledge Architecture', blurb: 'The interactive map: domains, overlaps, lineage, fields.' },
  { href: '/domains/', short: 'Domains', label: 'The Ten Domains', blurb: 'From LOGOS to EPISTEME: each domain\'s question and practices.' },
  { href: '/capabilities/', short: 'Capabilities', label: 'Human Capabilities', blurb: 'Ten transversal capabilities and AI fluency.' },
  { href: '/power-wisdom-gap/', label: 'The Power–Wisdom Gap', blurb: 'Why growing power demands growing wisdom.' },
  { href: '/post-labor/', label: 'Post-Labor Economics', blurb: 'Why post-labor does not automatically mean utopia.' },
  { href: '/flourishing/', label: 'Human Flourishing', blurb: 'Education beyond employment: transition and post-labor horizons.' },
  { href: '/research/', short: 'Research', label: 'Research & Bibliography', blurb: 'Method, claim categories and every source with its limits.' },
  { href: '/open-questions/', label: 'Open Questions', blurb: 'What this framework has not settled.' },
];

export const PRIMARY = ['/manifesto/', '/framework/', '/domains/', '/capabilities/', '/research/'];

export const next = (href) => {
  const i = SECTIONS.findIndex((s) => s.href === href);
  return i >= 0 && i < SECTIONS.length - 1 ? SECTIONS[i + 1] : null;
};

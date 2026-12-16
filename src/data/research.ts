// Everything on the Research page. Each list renders as its own section, in the order
// below; add new entries at the top of the relevant list.

export interface Link {
  label: string;
  href: string;
}

/** Peer-reviewed papers and manuscripts. */
export interface Paper {
  title: string;
  /** Where the title links to (usually the ePrint / paper landing page). */
  url: string;
  authors: string[];
  venue: string;
  year: number;
  links: Link[];
}

/** Zcash Improvement Proposals, as listed at https://zips.z.cash. */
export interface Zip {
  /** Leave out for a draft that has no ZIP number yet (and give `url`). */
  number?: number;
  title: string;
  /** Defaults to the zips.z.cash page for `number`. */
  url?: string;
  /** The ZIP's "Owners" field, in its order. */
  authors: string[];
  status: 'Draft' | 'Proposed' | 'Implemented' | 'Final' | 'Active' | 'Withdrawn';
}

export interface Talk {
  title: string;
  event: string;
  year: number;
  /** Co-presenters, if any. */
  with?: string[];
  links: Link[];
}

export const conferencePapers: Paper[] = [
  {
    title: 'Dual-Mode NIZKs: Possibility and Impossibility Results for Property Transfer',
    url: 'https://eprint.iacr.org/2020/629',
    authors: ['Vivek Arte', 'Mihir Bellare'],
    venue: 'Indocrypt 2020',
    year: 2020,
    links: [
      { label: 'Paper', href: 'https://eprint.iacr.org/2020/629.pdf' },
      { label: 'Slides', href: '/assets/pubs/AB20_slides.pdf' },
      { label: 'Talk', href: 'https://youtu.be/Bq-YvLsBAfg' },
    ],
  },
  {
    title: 'Incremental Cryptography Revisited: PRFs, Nonces, and Modular Design',
    url: 'https://eprint.iacr.org/2020/1360',
    authors: ['Vivek Arte', 'Mihir Bellare', 'Louiza Khati'],
    venue: 'Indocrypt 2020',
    year: 2020,
    links: [
      { label: 'Paper', href: 'https://eprint.iacr.org/2020/1360.pdf' },
      { label: 'Slides', href: '/assets/pubs/ABK20_slides.pdf' },
      { label: 'Talk', href: 'https://youtu.be/FCjhscrEU2M' },
    ],
  },
];

export const manuscripts: Paper[] = [
  {
    title: 'What are we PSIgning up for? Analyzing Applications of Two-Party Private Set Intersection',
    url: '/assets/pubs/VA-Report.pdf',
    authors: ['Vivek Arte'],
    venue: 'Research Exam, MS in Computer Science, UC San Diego, 2021',
    year: 2021,
    links: [
      { label: 'Paper', href: '/assets/pubs/VA-Report.pdf' },
      { label: 'Slides', href: '/assets/pubs/VA-Slides.pdf' },
    ],
  },
];

export const zips: Zip[] = [
  {
    number: 226,
    title: 'Transfer and Burn of Zcash Shielded Assets',
    authors: ['Pablo Kogan', 'Vivek Arte', 'Daira-Emma Hopwood', 'Jack Grigg'],
    status: 'Draft',
  },
  {
    number: 227,
    title: 'Issuance of Zcash Shielded Assets',
    authors: ['Pablo Kogan', 'Vivek Arte', 'Daira-Emma Hopwood', 'Jack Grigg'],
    status: 'Draft',
  },
  {
    number: 228,
    title: 'Asset Swaps for Zcash Shielded Assets',
    authors: [
      'Antoine Rondelet',
      'Pablo Kogan',
      'Vivek Arte',
      'Alexey Koren',
      'Constance Beguier',
      'Daira-Emma Hopwood',
      'Jack Grigg',
    ],
    status: 'Draft',
  },
  {
    title: 'ZSA Transaction Format and Digests',
    url: 'https://zcash-zips-qedit.netlify.app/draft-qedit-zsa-transaction-format-and-digests',
    authors: ['Daira-Emma Hopwood', 'Pablo Kogan', 'Vivek Arte'],
    status: 'Draft',
  },
  {
    number: 230,
    title: 'Version 6 Transaction Format',
    authors: [
      'Daira-Emma Hopwood',
      'Jack Grigg',
      'Sean Bowe',
      'Kris Nuttycombe',
      'Pablo Kogan',
      'Vivek Arte',
    ],
    status: 'Withdrawn',
  },
];

export const talks: Talk[] = [
  {
    title: 'Exploring Zcash Shielded Assets with QEDIT',
    event: 'ZecHub Community Call',
    year: 2026,
    with: ['Pablo Kogan'],
    links: [{ label: 'Video', href: 'https://www.youtube.com/watch?v=fvMKccfYR7c' }],
  },
  {
    title: 'ZSA Demo: Issuing, Transferring and Burning ZSAs on Zebra',
    event: 'Zcash community call',
    year: 2024,
    with: ['Jonathan Rouach', 'Constance Beguier', 'Pablo Kogan'],
    links: [{ label: 'Video', href: 'https://www.youtube.com/watch?v=1MZMGC9ViyA' }],
  },
  {
    title: 'ZSAs and Swaps: A Status Report',
    event: 'ZconV (virtual)',
    year: 2024,
    with: ['Pablo Kogan'],
    links: [{ label: 'Video', href: 'https://www.youtube.com/watch?v=L_ZtZCUvDqw' }],
  },
  {
    title: 'ZSA Interaction Workshop',
    event: 'Zcon4, Barcelona',
    year: 2023,
    with: ['Pablo Kogan', 'Alexey Koren'],
    links: [{ label: 'Video', href: 'https://www.youtube.com/watch?v=bRdNvepJVXM' }],
  },
  {
    title: 'Sketching a Shielded Assets Future',
    event: 'Zcon4, Barcelona',
    year: 2023,
    links: [{ label: 'Video', href: 'https://www.youtube.com/watch?v=VFQHJGqO_bY' }],
  },
];

/** "A", "A and B", "A, B and C". */
export const joinAuthors = (authors: string[]) =>
  authors.length <= 2
    ? authors.join(' and ')
    : `${authors.slice(0, -1).join(', ')} and ${authors.at(-1)}`;

export const zipUrl = (z: Zip) =>
  z.url ?? `https://zips.z.cash/zip-${String(z.number).padStart(4, '0')}`;

export const zipTitle = (z: Zip) => (z.number ? `ZIP ${z.number}: ${z.title}` : `Draft ZIP: ${z.title}`);

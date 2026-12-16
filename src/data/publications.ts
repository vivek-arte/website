// Add new papers at the top of this list; the Publications page renders it.

export interface Publication {
  title: string;
  /** Where the title links to (usually the ePrint / paper landing page). */
  url: string;
  authors: string[];
  venue: string;
  year: number;
  links: { label: string; href: string }[];
}

export const publications: Publication[] = [
  {
    title: 'What are we PSIgning up for? Analyzing Applications of Two-Party Private Set Intersection',
    url: '/assets/pubs/VA-Report.pdf',
    authors: ['Vivek Arte'],
    venue: 'Submitted as part of the Master of Science in Computer Science requirements at UC San Diego',
    year: 2021,
    links: [
      { label: 'Paper', href: '/assets/pubs/VA-Report.pdf' },
      { label: 'Slides', href: '/assets/pubs/VA-Slides.pdf' },
    ],
  },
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

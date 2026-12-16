// Entries for the timelines on the CV page, newest first.
//
// Logos: put the image in src/assets/logos/, import it here and set `logo: thatImport`.
// Until an entry has a logo, the page shows a coloured tile with `monogram` on it.

import type { ImageMetadata } from 'astro';
import qedit from '../assets/logos/qedit.svg';
import galois from '../assets/logos/galois.png';
import tau from '../assets/logos/tau.png';
import ucsd from '../assets/logos/ucsd-seal.svg';
import takshashila from '../assets/logos/takshashila.png';
import iitb from '../assets/logos/iitb.png';

export interface CvEntry {
  org: string;
  url: string;
  logo?: ImageMetadata;
  /** Fill the whole tile (for logos that are already a coloured square). */
  logoBleed?: boolean;
  /** Short text for the placeholder tile, e.g. "UCSD". */
  monogram: string;
  /** Placeholder tile colour. */
  color: string;
  role: string;
  /** Optional line under the role (advisor, specialisation, ...). */
  detail?: string;
  location?: string;
  dates: string;
  /** Grades shown as small labels, e.g. { label: 'GPA', value: '4.0/4.0' }. */
  grades?: { label: string; value: string }[];
}

export const CV_PDF = {
  href: '/assets/CV_VivekArte.pdf',
  updated: 'March 2024',
};

export const experience: CvEntry[] = [
  {
    org: 'QEDIT',
    url: 'https://www.qed-it.com',
    logo: qedit,
    monogram: 'Q',
    color: '#2b2d42',
    role: 'Cryptography Engineer',
    dates: 'Mar 2022 – present',
  },
  {
    org: 'Galois, Inc.',
    url: 'https://galois.com',
    logo: galois,
    logoBleed: true,
    monogram: 'G',
    color: '#3d5a80',
    role: 'Research Intern',
    dates: 'Jun – Sep 2020',
  },
  {
    org: 'Tel Aviv University',
    url: 'https://english.tau.ac.il',
    logo: tau,
    monogram: 'TAU',
    color: '#1f3a68',
    role: 'Summer Research',
    dates: 'Summer 2015',
  },
];

export const education: CvEntry[] = [
  {
    org: 'University of California San Diego',
    url: 'https://www.ucsd.edu',
    logo: ucsd,
    monogram: 'UCSD',
    color: '#182b49',
    role: 'Master of Science in Computer Science',
    detail: 'Advisor: Prof. Mihir Bellare',
    location: 'La Jolla, CA, USA',
    dates: '2018 – 2021',
    grades: [{ label: 'GPA', value: '4.0/4.0' }],
  },
  {
    org: 'Takshashila Institution',
    url: 'https://takshashila.org.in',
    logo: takshashila,
    monogram: 'T',
    color: '#8c2f39',
    role: 'Graduate Certificate in Public Policy (Technology and Policy)',
    location: 'Bengaluru, India',
    dates: '2021',
    grades: [{ label: 'Grade', value: 'A' }],
  },
  {
    org: 'Indian Institute of Technology Bombay',
    url: 'https://www.iitb.ac.in',
    logo: iitb,
    monogram: 'IITB',
    color: '#0b3d91',
    role: 'B.Tech. + M.Tech. in Electrical Engineering (Dual Degree)',
    detail: 'Microelectronics specialization · Minor in CSE',
    location: 'Mumbai, India',
    dates: '2013 – 2018',
    grades: [{ label: 'CPI', value: '9.39/10 · Minor 9.60/10' }],
  },
];

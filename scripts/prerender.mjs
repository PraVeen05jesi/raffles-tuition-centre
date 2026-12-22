import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const indexPath = path.join(distDir, 'index.html');

const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
const { render, SITE_FACTS } = await import(ssrEntryUrl);

const baseUrl = SITE_FACTS.siteUrl.replace(/\/+$/, '');
const orgId = `${baseUrl}/#organisation`;

const addressSchema = {
  '@type': 'PostalAddress',
  streetAddress: SITE_FACTS.address.streetAddress,
  addressLocality: SITE_FACTS.address.addressLocality,
  postalCode: SITE_FACTS.address.postalCode,
  addressCountry: SITE_FACTS.address.addressCountry,
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  '@id': orgId,
  name: SITE_FACTS.legalName,
  alternateName: SITE_FACTS.tradingName,
  url: `${baseUrl}/`,
  logo: `${baseUrl}/logo.png`,
  image: `${baseUrl}/og-image.jpg`,
  description:
    'Primary and Secondary Tamil tuition in Singapore, aligned with the MOE syllabus and the Cambridge curriculum. Small groups of five, Saturdays at 7 Hindoo Road.',
  telephone: SITE_FACTS.telephone,
  email: SITE_FACTS.email,
  address: addressSchema,
  areaServed: { '@type': 'Country', name: 'Singapore' },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: SITE_FACTS.openingHours.dayOfWeek,
      opens: SITE_FACTS.openingHours.opens,
      closes: SITE_FACTS.openingHours.closes,
    },
  ],
  ...(SITE_FACTS.sameAs.length > 0 ? { sameAs: SITE_FACTS.sameAs } : {}),
};

const primaryCourseSchema = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Tamil Tuition Primary (Singapore)',
  description:
    'Primary Tamil tuition aligned to the MOE syllabus, covering vocabulary, comprehension, oral and composition, with past-year paper practice.',
  provider: { '@id': orgId },
  educationalLevel: 'Primary',
  teaches: [
    'Vocabulary Building & Sentence Construction',
    'Reading Comprehension & Oral Communication',
    'Composition Writing (Narrative & Situational)',
    'Practice with MOE Past-Year Papers',
  ],
  hasCourseInstance: {
    '@type': 'CourseInstance',
    courseMode: 'onsite',
    location: {
      '@type': 'Place',
      name: SITE_FACTS.tradingName,
      address: addressSchema,
    },
    courseSchedule: {
      '@type': 'Schedule',
      byDay: 'Saturday',
      startTime: '10:00',
      endTime: '11:30',
    },
    maximumAttendeeCapacity: 5,
  },
  offers: {
    '@type': 'Offer',
    price: '200',
    priceCurrency: 'SGD',
    category: 'Tuition',
    url: `${baseUrl}/#courses`,
  },
};

const secondaryCourseSchema = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Tamil Tuition Secondary (Singapore)',
  description:
    'Secondary Tamil tuition aligned to MOE and Cambridge standards for O-Level Tamil and IGCSE Tamil, covering grammar, comprehension, essays, oral, literature, and past-year papers.',
  provider: { '@id': orgId },
  educationalLevel: 'Secondary',
  teaches: [
    'Advanced Grammar & Vocabulary Development',
    'Comprehension & Critical Reading',
    'Essay Writing & Situational Tasks',
    'Oral Communication & Literature Appreciation',
    'Exam Preparation with Past-Year Papers',
  ],
  hasCourseInstance: {
    '@type': 'CourseInstance',
    courseMode: 'onsite',
    location: {
      '@type': 'Place',
      name: SITE_FACTS.tradingName,
      address: addressSchema,
    },
    courseSchedule: {
      '@type': 'Schedule',
      byDay: 'Saturday',
      startTime: '11:30',
      endTime: '13:00',
    },
    maximumAttendeeCapacity: 5,
  },
  offers: {
    '@type': 'Offer',
    price: '300',
    priceCurrency: 'SGD',
    category: 'Tuition',
    url: `${baseUrl}/#courses`,
  },
};

// Note: Review, AggregateRating, and FAQPage schema are intentionally omitted
// until the client supplies verified, attributed reviews and real Q&A in siteFacts.ts.
const jsonLdBlocks = [organizationSchema, primaryCourseSchema, secondaryCourseSchema]
  .map((block) => `    <script type="application/ld+json">${JSON.stringify(block)}</script>`)
  .join('\n');

const appHtml = render();
let html = fs.readFileSync(indexPath, 'utf8');

if (!html.includes('<div id="root"></div>')) {
  throw new Error('Could not find empty <div id="root"></div> mount point in dist/index.html');
}

html = html.replace('</head>', `${jsonLdBlocks}\n  </head>`);
html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

fs.writeFileSync(indexPath, html, 'utf8');

// Generate robots.txt with explicit AI crawler permissions
const robotsTxt = [
  'User-agent: *',
  'Allow: /',
  '',
  'User-agent: GPTBot',
  'Allow: /',
  'User-agent: OAI-SearchBot',
  'Allow: /',
  'User-agent: ClaudeBot',
  'Allow: /',
  'User-agent: PerplexityBot',
  'Allow: /',
  'User-agent: Google-Extended',
  'Allow: /',
  '',
  `Sitemap: ${baseUrl}/sitemap.xml`,
  '',
].join('\n');
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

// Generate sitemap.xml stamped with build date
const lastmod = new Date().toISOString().slice(0, 10);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${lastmod}</lastmod>
  </url>
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

// Clean temporary SSR bundle
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`Prerendered dist/index.html (${Buffer.byteLength(html, 'utf8')} bytes), robots.txt, and sitemap.xml (lastmod=${lastmod})`);

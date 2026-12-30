/**
 * Central source of truth for verified site facts and [needs client] placeholders.
 *
 * Do NOT guess values marked [needs client]. Leave placeholders empty or pointed
 * at clearly documented temporary targets until the client confirms them.
 */

export const SITE_FACTS = {
  /**
   * [needs client] Final canonical domain (Punch list item #4).
   * Currently set to the live Netlify staging/deploy URL until the client confirms
   * whether https://rafflestuition.sg/ will be replaced with 301 redirects or kept live.
   */
  siteUrl: 'https://raffles-tuition.netlify.app',

  /** Legal entity name already published in the footer. */
  legalName: 'Raffles Tuition Pte Ltd',

  /**
   * [needs client] Official trading name spelling: "Centre" vs "Center" (Punch list item #14).
   * Keeping "Raffles Tuition Centre" to match DESIGN.md until client confirms.
   */
  tradingName: 'Raffles Tuition Centre',

  /** [needs client] Singapore UEN if the client wants it published in schema/footer. */
  uen: null as string | null,

  /** Confirmed published phone line (updated per client request). */
  telephone: '+65 9170 0870',

  /** Published enquiry mailbox (see AUDIT #4 in Enquiry.tsx). */
  email: 'hello@rafflestuition.sg',

  address: {
    streetAddress: '7 Hindoo Road',
    addressLocality: 'Singapore',
    postalCode: '209108',
    addressCountry: 'SG',
  },

  /** Neighbourhood already verified from 7 Hindoo Road, Singapore 209108. */
  neighbourhood: 'Little India',

  openingHours: {
    dayOfWeek: 'Saturday',
    opens: '10:00',
    closes: '17:00',
  },

  /** Meta title (~58 chars) and description leading with level, location, and price. */
  seoTitle: 'Tamil Tuition in Singapore | Primary & Secondary | Raffles',
  seoDescription:
    'Small-group Tamil tuition in Little India for Primary and Secondary, MOE and Cambridge syllabus. Saturdays at 7 Hindoo Road. From $200.',

  /**
   * [needs client] Fee billing period (Punch list item #1 / AUDIT #21).
   * Left null so Course Offer schema emits bare price values without guessing a unit.
   */
  feePeriod: null as string | null,

  /**
   * [needs client] Language of instruction for Course schema inLanguage (Punch list item #15).
   * Left null until client confirms Tamil, English, or both.
   */
  courseInLanguage: null as string[] | null,

  /**
   * [needs client] Social & Google Business Profile URLs for schema sameAs (Punch list item #2).
   * Left empty so no placeholder URLs leak into JSON-LD.
   */
  sameAs: [] as string[],

  /**
   * [needs client] Final PDPA consent wording and privacy policy URL (Punch list item #5).
   * Temporarily links to the client's existing live privacy policy page on rafflestuition.sg.
   */
  privacyConsentText: 'We use your name and contact details only to reply about this enquiry. See our ',
  privacyPolicyUrl: 'https://rafflestuition.sg/privacy-policy/',
  privacyPolicyLabel: 'privacy policy',

  /**
   * [needs client] Verified FAQ items for FAQPage schema (Punch list item #6).
   * Leave empty — do NOT emit FAQPage schema until client supplies real Q&A.
   */
  faqs: [] as Array<{ question: string; answer: string }>,

  /**
   * [needs client] Verified/attributed reviews for Review & AggregateRating schema (Punch list item #7).
   * Leave empty — do NOT emit Review or AggregateRating schema until client confirms real reviews.
   */
  verifiedReviews: [] as Array<{ author: string; rating: number; body: string; datePublished?: string }>,

  /**
   * [needs client] Teacher credentials (Punch list item #8).
   * Leave empty until client supplies qualifications/years of experience.
   */
  teacherCredentials: {} as Record<string, string>,
} as const;

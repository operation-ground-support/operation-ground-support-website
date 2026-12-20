/**
 * Single source of truth for organizational facts.
 *
 * Rules for this file:
 *
 *  1. Every field is either a real, verified fact or `null`. Never a plausible-looking guess.
 *     A funder doing diligence will check these, and one invented number discredits the rest.
 *  2. A `null` field makes its whole UI block disappear rather than rendering an empty shell.
 *  3. `just audit` lists every `null` that a grant reviewer would expect to find, so the gaps
 *     are a visible worklist instead of an invisible omission.
 *
 * Facts currently marked TODO are the ones that were missing from the Squarespace site and are
 * the actual reason the funding application read as thin. Filling them in matters more than
 * anything about the design.
 *
 * What belongs here versus in `i18n/ui.ts`: this file holds things that would change if the
 * organization changed. `ui.ts` holds things that would change if the site were redesigned. The
 * EIN *value* is a fact and lives here; the word "EIN" that labels it in the transparency bar is
 * furniture and lives there. When a fact is prose and so has to be said differently per language,
 * it is a `Localized` — the same type `ui.ts` uses, so the two files are one idea in two places
 * rather than two formats.
 */
import type { Localized } from '../i18n/routes'

/** Listed on the About page in both languages, so the role and bio are said once per language. */
export interface Person {
  name: string
  role: Localized
  /**
   * Optional bio, in English and Spanish. Each side is one string for a single paragraph, or a
   * list with one string per paragraph. A line break typed inside a string does not show on the
   * page. Empty strings are skipped, so `['']` is a slot waiting to be filled. Shorter reads
   * better: a reviewer is scanning, not reading.
   */
  bio?: Localized<string | string[]>
}

/** Shown on both homepages, so the label and basis are said once per language. */
export interface Metric {
  /** The number itself, already formatted for display, e.g. "40" or "~1,200". */
  value: string
  /** What was counted, e.g. "bags of groceries distributed in a typical week". */
  label: Localized
  /** How it was counted. Specificity is the credibility; vague metrics read as marketing. */
  basis: Localized
  /** ISO date of the most recent count backing this number. */
  asOf: string
}

/** Shown on both homepages, so every field is said once per language. */
export interface Program {
  /** Short name, used as the heading. */
  name: Localized
  /** Two sentences at most — this is a list someone scans, not a page they read. */
  description: Localized
  /**
   * What kind of work it is, or who it runs through. A named partner doubles as verifiable
   * evidence: "Powered by EETZ" is a claim a funder can check, which is the point.
   */
  tag: Localized
}

export interface Filing {
  year: number
  /** Path under /public, e.g. "/filings/form-990-2025.pdf", or an external URL. */
  href: string
}

/** The name the IRS and Candid have on file, used in the tax status below and as `legalName`. */
const legalName = 'Operation Ground Support Foundation'

export const org = {
  name: 'Operation Ground Support',

  /**
   * The registered name, as on the IRS determination letter and the Candid profile. The site uses
   * `name` everywhere else; a reviewer comparing the two documents should find this one stated.
   */
  legalName,

  /** Main statement: the first sentence of the homepage lede, the About lede, and the RSS feed's description. */
  mission: {
    en: 'Operation Ground Support (OGS) is a 501(c)(3) nonprofit organization dedicated to serving our neighbors in Dallas.',
    es: 'Operation Ground Support (OGS) es una organización sin fines de lucro 501(c)(3) dedicada a servir a nuestros vecinos en Dallas.',
  } as Localized,

  /**
   * The formal tax classification. 509(a)(2) is the public-support test for organizations funded
   * mainly by program revenue and contributions, as distinct from 509(a)(1); stating it tells a
   * grant reviewer the status was actually determined rather than assumed. Shown on the About
   * page. A `Localized` so it is ready when About is translated; the Spanish is a literal rendering
   * of a legal statement and should still be read in the final translation pass.
   */
  taxStatus: {
    en: `Operation Ground Support (our legal name is ${legalName}) is a 501(c)(3) tax-exempt public charity, classified under IRC Section 509(a)(2).`,
    es: `Operation Ground Support (nuestro nombre legal es ${legalName}) es una organización benéfica pública exenta de impuestos según la sección 501(c)(3), clasificada bajo la sección 509(a)(2) del Código de Rentas Internas.`,
  } as Localized,

  /**
   * A one-line positioning statement: the homepage headline, and the footer on every page.
   */
  tagline: {
    en: "The bridge between need and what's already there to meet it.",
    es: 'El puente entre la necesidad y lo que ya existe para atenderla.',
  } as Localized,

  /* NOTE: The only thing I wanted to add to this lede is to add on "with dignity". The specific context given to me by Anne Winters is that it is very common for homeless or food-insecure people to be embarrassed, and we want to treat them with some dignity. But in a short lede at the beginning of the website, it can be interpreted differently, and also it is ambiguous how this already long sentence flows */
  lede: {
    en: 'We support partners with community hubs across Dallas to deliver zero-barrier direct relief, lead collaborative homelessness summits, and build holistic stabilization, for our unhoused and food-insecure neighbors.',
    es: 'Apoyamos a organizaciones aliadas con centros comunitarios en todo Dallas para brindar ayuda directa sin barreras, encabezamos cumbres colaborativas sobre la falta de vivienda y construimos una estabilidad integral para nuestros vecinos sin hogar o con inseguridad alimentaria.',
  } as Localized,

  /**
   * What the organization actually does, in the order it was given by the board.
   *
   * This is the section that answers the question a funder asks after "is this real": *what do
   * you do, specifically*. Keep each one concrete enough to picture. A program that stops running
   * gets deleted from this list rather than left standing — a stale program list is the same
   * failure as a stale impact number, discovered the same way.
   */
  programs: [
    {
      name: {
        en: 'Food Bank Referrals',
        es: 'Referidos a bancos de alimentos',
      },
      description: {
        en: "We connect people facing hunger directly to food banks and pantries near them, cutting through confusion about what's available.",
        es: 'Conectamos directamente a las personas que pasan hambre con los bancos de alimentos y las despensas cercanas, y les aclaramos qué ayuda hay disponible.',
      },
      tag: { en: 'Referral network', es: 'Red de referidos' },
    },
    {
      name: {
        en: 'Community Meal Prep',
        es: 'Preparación de comidas comunitarias',
      },
      description: {
        en: 'We accept excess produce, surplus catering, and other perishable food donations from local businesses, farms, and events, that would otherwise go to waste. Our volunteers turn this into prepared meals that go straight to people who need them.',
        es: 'Recibimos donaciones de frutas y verduras sobrantes, excedentes de catering y otros alimentos perecederos de negocios, granjas y eventos locales que de otro modo se desperdiciarían. Nuestros voluntarios los convierten en comidas preparadas que llegan directamente a quienes las necesitan.',
      },
      tag: { en: 'Food rescue and preparation', es: 'Rescate y preparación de alimentos' },
    },
    {
      name: {
        en: 'Homelessness Summits',
        es: 'Cumbres sobre la falta de vivienda',
      },
      description: {
        en: 'We host summits that bring together service providers, city agencies, and neighbors to confront homelessness in Dallas head-on, and coordinate long term solutions.',
        es: 'Organizamos cumbres que reúnen a proveedores de servicios, agencias de la ciudad y vecinos para enfrentar de lleno la falta de vivienda en Dallas y coordinar soluciones a largo plazo.',
      },
      tag: { en: 'Convening and coordination', es: 'Convocatoria y coordinación' },
    },
    {
      name: {
        en: 'Clothing Distribution',
        es: 'Distribución de ropa',
      },
      description: {
        en: 'Donated clothing is sorted and distributed to individuals and families who need it, with a focus on dignity and choice.',
        es: 'La ropa donada se clasifica y se reparte entre personas y familias que la necesitan, con énfasis en la dignidad y en que cada quien pueda elegir.',
      },
      tag: { en: 'Direct service', es: 'Servicio directo' },
    },
    {
      name: {
        en: 'Community Feeding Events',
        es: 'Eventos de alimentación comunitaria',
      },
      description: {
        en: 'Regular events put warm meals directly into the hands of people in our community, without paperwork or barriers.',
        es: 'En eventos periódicos entregamos comidas calientes directamente a personas de nuestra comunidad, sin trámites ni barreras.',
      },
      tag: { en: 'Direct service', es: 'Servicio directo' },
    },
    {
      name: {
        en: 'Stocking Local Pantries',
        es: 'Abastecimiento de despensas locales',
      },
      description: {
        en: 'We keep food pantries supplied so their staff and volunteers can stay focused on the ground.',
        es: 'Mantenemos abastecidas las despensas de alimentos para que su personal y sus voluntarios puedan concentrarse en el trabajo de campo.',
      },
      tag: { en: 'Supply', es: 'Abastecimiento' },
    },
    {
      name: {
        en: 'EETZ Food Rescue App',
        es: 'App de rescate de alimentos EETZ',
      },
      description: {
        en: 'We coordinate real-time pickup and delivery of surplus food through the EETZ app.',
        es: 'Coordinamos en tiempo real la recolección y entrega de alimentos sobrantes a través de la app EETZ.',
      },
      tag: { en: 'Powered by EETZ', es: 'Con tecnología de EETZ' },
    },
    {
      name: {
        en: 'Noble Truth IT Inventory Management',
        es: 'Gestión de inventario Noble Truth IT',
      },
      description: {
        en: 'Every donation is tracked through the Operation Ground Support Inventory Management app, built with Noble Truth IT. This provides information for real-time logistics and for audits.',
        es: 'Cada donación se registra en la app de gestión de inventario de Operation Ground Support, desarrollada con Noble Truth IT. Así contamos con información para la logística en tiempo real y para las auditorías.',
      },
      tag: { en: 'Powered by Noble Truth IT', es: 'Con tecnología de Noble Truth IT' },
    },
  ] as Program[],

  // ---------------------------------------------------------------------------------------------
  // Partners, listed on the Partners page. The organization is the bridge between the providers
  // that have resources and the people on the ground doing the work, so these are its other half.
  // They are in no particular order, which is why the page shows them without numbers. A named
  // partner is a claim a funder can check: delete one that stops being a partner.
  // ---------------------------------------------------------------------------------------------

  partners: [
    'Hope House',
    'The Bridge',
    'City of Dallas',
    'TRAC',
    'Resource Center',
    'Bear Creek Community Church',
    'Friendship House',
    'Dallas Sandwich Sundays',
    'Under My Umbrella',
    'Dallas ISD Homeless Dept.',
    'Oak Lawn United Methodist Church',
    'Streetside Showers',
    'Dallas Life',
    "PF Changes", // not P.F. Chang's
    '3H',
    'Stewpot',
    'Rhema Church',
    'Jubilee Food Pantry',
    'Paradise Produce',
    'Grace United Methodist Church',
    'North Texas Food Bank',
    'Dallas College'
  ] as string[],

  /** Partners that build the software the organization runs on, rather than moving goods. */
  techPartners: ['EETZ Food Rescue', 'Noble Truth IT'] as string[],

  // ---------------------------------------------------------------------------------------------
  // Legitimacy. These are the fields a grant reviewer looks for first, and all of them were
  // missing from the Squarespace site.
  // ---------------------------------------------------------------------------------------------

  /** Federal EIN, formatted "12-3456789". Lights up the transparency bar and the footer. */
  ein: '42-1818184',
  /**
   * Path under /public to a scan of the IRS 501(c)(3) determination letter: Letter 947, dated
   * 2026-06-29. Made from a phone photo with its location data removed, and with the mailing
   * address blacked out because it was temporary. A replacement needs the same: a phone photo of a
   * document carries GPS coordinates like any other.
   */
  determinationLetter: '/filings/irs-determination-letter.pdf' as string | null,
  /** Candid/GuideStar profile URL. Grantmakers check it directly; viewing it needs a Candid sign-in. */
  candidUrl: 'https://app.candid.org/profile/16723534/operation-ground-support-foundation-42-1818184' as
    | string
    | null,
  /**
   * When the organization began operating, as an ISO year or year and month (`2025`, `2025-06`).
   * Earlier than `exemptSince`: the work began before the IRS recognized it. Shown on About and
   * published as `foundingDate`.
   */
  founded: '2025-06' as string | null,
  /**
   * When the 501(c)(3) exemption took effect, as an ISO date: the "effective date of exemption" on
   * the determination letter. Shown on About as when nonprofit status became official.
   */
  exemptSince: '2026-04-06' as string | null,
  /**
   * Public financial filings, newest first. None yet: no annual return (Form 990, 990-EZ, or
   * 990-N) has been filed. The determination letter says one is required, so the first belongs here.
   */
  filings: [] as Filing[],
  /** Path under /public to an annual report, if one exists. TODO. */
  annualReport: null as string | null,

  // ---------------------------------------------------------------------------------------------
  // People. "A 501(c)(3) with no identifiable people" is the loudest red flag in diligence.
  // ---------------------------------------------------------------------------------------------

  board: [
    {
      name: 'Anne Winters',
      role: { en: 'President & Founder', es: 'Presidenta y fundadora' },
      bio: { en: [''], es: [''] },
    },
    {
      name: 'Kelly McLaughlin',
      role: { en: 'Board Secretary', es: 'Secretaría de la junta directiva' },
      bio: { en: [''], es: [''] },
    },
    {
      name: 'Paula McElheney',
      role: { en: 'Administration', es: 'Administración' },
      bio: { en: [''], es: [''] },
    },
    {
      name: 'Lloyd MacMann',
      role: { en: 'Logistics', es: 'Logística' },
      bio: { en: [''], es: [''] },
    },
    {
      name: 'Dennis Cheatum',
      role: { en: 'Supply Chain Management', es: 'Gestión de la cadena de suministro' },
      bio: { en: [''], es: [''] },
    },
  ] as Person[],
  staff: [] as Person[],

  // ---------------------------------------------------------------------------------------------
  // Evidence of activity. Publish only what was actually counted. One honest, specific number
  // beats three round invented ones.
  // ---------------------------------------------------------------------------------------------

  metrics: [] as Metric[],

  // ---------------------------------------------------------------------------------------------
  // Contact and place.
  // ---------------------------------------------------------------------------------------------

  email: 'info@operation-ground-support.org',
  phone: '972-325-6470',

  /**
   * The organization's own accounts on other sites, shown as icons in the footer and published to
   * search engines as the same organization. Null leaves one out. A new platform also needs its
   * logo in `SocialLinks.astro`, and the type check fails until it has one.
   */
  social: {
    /**
     * The Page's numeric address, since it has no username yet. Once it has one, the shorter
     * `https://www.facebook.com/<username>` reads better wherever someone sees it.
     */
    facebook: 'https://www.facebook.com/profile.php?id=61577838038180' as string | null,
    instagram: null as string | null,
    youtube: null as string | null,
  },

  // TODO when we get our postal address
  postal_address: {
    street: '',
    city: 'Dallas',
    state: 'TX',
    zip: '',
    mapUrl: '',
  },

  // ---------------------------------------------------------------------------------------------
  // Money. Squarespace's /cart is vestigial and should not be linked.
  // ---------------------------------------------------------------------------------------------

  donate: {
    /** The donation processor, named on the link that shows if its form does not load. */
    platform: 'Donorbox' as string | null,
    /** The hosted campaign page. The Donate page embeds this campaign's form. */
    url: 'https://donorbox.org/operation-ground-support' as string | null,
    /**
     * The organization's page on PayPal Giving Fund, offered under the form as the way to give
     * without fees: PayPal covers them there. The money reaches us as a monthly grant from the
     * fund, a few weeks late, with the donor's name only if they chose to share it, so it is the
     * second choice on the page and Donorbox the first.
     */
    givingFundUrl: 'https://www.paypal.com/US/fundraiser/charity/6139945' as string | null,
    /**
     * Zelle, set up with the bank rather than through Donorbox. A gift arrives with only the
     * sender's name, so it is entered in Donorbox by hand, and the page asks donors to email for a
     * receipt.
     */
    zelle: {
      /** The Zelle tag a donor sends to. Null hides the Zelle line. */
      tag: 'operation-ground-support' as string | null,
      /**
       * The account name a sender's bank shows for the tag, which the page tells donors to check
       * before they send, since a Zelle payment cannot be undone. Fill it in only once someone has
       * seen it from an account at another bank; until then the page leaves that sentence out.
       */
      recipient: null as string | null,
    },
  },

  /**
   * Volunteer sign-up: the Google Form ("Email Signup") that the old site's /sign-up page embedded.
   * Linked directly rather than through that page, which goes away when this site replaces it.
   */
  signUpUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSe3z53OnVcsepw2VL25Qgf-Elj3j9T2gJ0ug7ZDM8jTQpaMuA/viewform' as string | null,
} as const satisfies Record<string, unknown>

/**
 * The postal address as display lines — `['123 Main St', 'Dallas, TX 75246']` — leaving out any
 * part that is empty. With no street and no ZIP it is just `['Dallas, TX']`, rather than a stray
 * comma or a blank line where the missing parts would go.
 */
export const addressLines: string[] = (() => {
  const { street, city, state, zip } = org.postal_address
  const cityLine = [[city, state].filter(Boolean).join(', '), zip].filter(Boolean).join(' ')
  return [street, cityLine].filter(Boolean)
})()

/**
 * Fields a grant reviewer expects to find, checked by `just audit`. The message is what the
 * audit prints, so write it as an instruction rather than a description.
 */
export const REQUIRED_FOR_FUNDERS: { path: string; why: string }[] = [
  { path: 'ein', why: 'Put the EIN in the footer so a reviewer can verify the 501(c)(3) without leaving the site.' },
  { path: 'determinationLetter', why: 'Scan the IRS determination letter to /public/filings/ and link it.' },
  { path: 'candidUrl', why: 'Claim the free Candid/GuideStar profile; grantmakers check it directly.' },
  { path: 'founded', why: 'State the founding year. Being new is fine; being undated is not.' },
  { path: 'board', why: 'List board members by name and role. No named people is the single loudest diligence red flag.' },
  { path: 'metrics', why: 'Publish at least one number that someone actually counted, with its basis and date.' },
  { path: 'postal_address.street', why: 'A real street address makes the organization locatable.' },
  { path: 'donate.url', why: 'Link the Donorbox campaign page so the Donate page has a form.' },
  { path: 'lede', why: 'Write the plain-language homepage sentence and get the board to approve it.' },
]

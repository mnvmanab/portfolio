/**
 * Site-wide identity, links and hero copy.
 *
 * There is deliberately no email address here — contact routes through
 * LinkedIn so no inbox is exposed on a public page.
 */

import { ROLES, yearsShipping } from './experience'

export const LINKEDIN_URL =
  'https://www.linkedin.com/in/manab-jyoti-gogoi-861953222/'

/** Primary nav in the hero. */
export const NAV = [
  { label: 'Work', href: '#work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

/** Three-up stat row under the hero copy. */
export const HERO_STATS = [
  // Derived from ROLES so the hero figure can never drift out of sync with
  // the experience section's "N+ YEARS" caption.
  { value: String(yearsShipping(ROLES)), suffix: '+', label: 'Years shipping' },
  { value: 'B2B', suffix: ' & SaaS', label: 'Domain' },
  { value: 'India', suffix: '', label: 'Based in' },
]

/** Portrait on the hero lanyard badge. null renders a labelled slot. */
export const BADGE_PHOTO: string | null = '/assets/images/profile-photo.jpeg'

export const BADGE_NAME = 'Manab Jyoti Gogoi'
export const BADGE_ROLE = 'iOS ENGINEER & DESIGNER'

/** Footer links. GitHub and Dribbble are intentionally commented out. */
export const SOCIALS = [
  // { label: 'GitHub', href: 'https://github.com/mnvmanab' }, // hidden for now
  // { label: 'Dribbble', href: '#' }, // hidden for now
  { label: 'LinkedIn', href: LINKEDIN_URL },
]

/** Set false to drop the green availability line in the contact section. */
export const SHOW_AVAILABILITY = true

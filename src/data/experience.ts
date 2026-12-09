/**
 * Work history, newest first.
 *
 * `from`/`to` drive the computed duration label in the experience section —
 * keep them in sync with `dates` when you edit either.
 */

export type Role = {
  company: string
  title: string
  /** [year, monthIndex] — monthIndex is 0-based, so 6 = July */
  from: [number, number]
  /** null = still there */
  to: [number, number] | null
  dates: string
  /** Logo path under public/assets/logos/ — null renders a labelled slot */
  logo: string | null
  /**
   * Whether this role's months count toward the "N+ YEARS SHIPPING" hero
   * stat. Defaults to true. Set `false` for freelance / side-of-desk work
   * that overlaps a full-time role, so the stat doesn't double-count time.
   */
  countsTowardTotal?: boolean
  /**
   * Override the default logo container styling. 'light' swaps the cream
   * background for white and adds internal padding — use it for logos
   * that need breathing room (wordmarks, wide aspect ratios).
   */
  logoStyle?: 'default' | 'light'
}

export const ROLES: Role[] = [
  {
    company: 'Vantage Circle',
    title: 'Software Engineer — II (iOS)',
    from: [2022, 11],
    to: null,
    dates: 'Dec 2022 — Present',
    logo: '/assets/logos/vantage-circle.png',
  },
  {
    company: 'EduNova',
    title: 'UI/UX Designer & App Developer (Freelance)',
    from: [2026, 2],
    to: [2026, 10],
    dates: 'Mar 2026 — Nov 2026',
    logo: '/assets/logos/edunova.png',
    // Concurrent with Vantage Circle — excluded from the hero "N+ YEARS"
    // stat so overlapping months don't double-count.
    countsTowardTotal: false,
    logoStyle: 'light',
  },
  {
    company: 'Geekworkx',
    title: 'Software Engineer — Intern',
    from: [2019, 0],
    to: [2019, 5],
    dates: 'Jan 2019 — Jun 2019',
    logo: '/assets/logos/geekworkx.png',
  },
]

/**
 * Total months across every role (open ranges run to "now"). Roles flagged
 * `countsTowardTotal: false` are skipped — use that for freelance or side
 * work that overlaps a full-time role so months don't double-count.
 * Shared helper so hero stat, experience caption and anywhere else that
 * mentions the figure all derive from the same computation.
 */
export function totalMonths(roles: Role[] = ROLES): number {
  const now = new Date()
  return roles.reduce((sum, role) => {
    if (role.countsTowardTotal === false) return sum
    const start = new Date(role.from[0], role.from[1])
    const end = role.to ? new Date(role.to[0], role.to[1]) : now
    const m =
      (end.getFullYear() - start.getFullYear()) * 12 +
      (end.getMonth() - start.getMonth()) +
      (role.to ? 1 : 0)
    return sum + Math.max(0, m)
  }, 0)
}

/** Whole years of shipping, e.g. 4 for "4+ YEARS". */
export function yearsShipping(roles: Role[] = ROLES): number {
  return Math.floor(totalMonths(roles) / 12)
}

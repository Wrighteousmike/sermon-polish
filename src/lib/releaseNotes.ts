// What's New: shown once, the first time the app starts after an update. Add an entry for every release
// (newest first); a version with no entry shows nothing. Plain words, no jargon.
export interface ReleaseNote {
  version: string
  title: string
  items: string[]
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.3.2',
    title: 'Performance enhancements',
    items: [
      'You can start trimming much sooner after opening a recording.',
      'Room echo and clip repair now work only on the part you keep, so cleaning a long recording takes a fraction of the time and uses far less of your computer.',
      'Room echo reduction is the slowest step, so a short notice explains it and lets you skip it. The i button on the Room echo card brings it back any time.',
      'Going back to change the trim now warns you that the cleaning will start again.',
    ],
  },
]

const SEEN = 'whats-new-seen'

/** The note to show for `version`, or null: nothing to say, already seen, or a brand-new install. */
export function whatsNewFor(version: string): ReleaseNote | null {
  const note = RELEASE_NOTES.find((n) => n.version === version) ?? null
  let seen: string | null = null
  let existingUser = false
  try {
    seen = localStorage.getItem(SEEN)
    existingUser = localStorage.getItem('tour-seen') === '1' // versions before this one didn't record anything
  } catch {
    return null
  }
  if (import.meta.env.DEV && new URLSearchParams(window.location.search).get('whatsnew')) return note ?? RELEASE_NOTES[0]
  if (seen === version) return null
  if (seen === null && !existingUser) {
    markWhatsNewSeen(version) // a fresh install has nothing "new"
    return null
  }
  if (!note) {
    markWhatsNewSeen(version)
    return null
  }
  return note
}

export function markWhatsNewSeen(version: string) {
  try {
    localStorage.setItem(SEEN, version)
  } catch {
    /* it may show again next time */
  }
}

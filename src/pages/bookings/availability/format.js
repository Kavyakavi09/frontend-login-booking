/** Time and date formatting that matches the Figma copy. */
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const WEEKDAY_INITIALS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const DAY_MS = 86400000

const hour12 = (m) => ((Math.floor(m / 60) % 24) + 11) % 12 + 1
const clock = (m) => `${hour12(m)}:${String(m % 60).padStart(2, '0')}`
const meridiem = (m) => (Math.floor(m / 60) % 24 < 12 ? 'AM' : 'PM')

/** 600 → "10:00 AM" */
export const fmtTime = (m) => `${clock(m)} ${meridiem(m)}`

/** "10:00 AM – 1:00 PM", or "3:00 – 6:00 PM" when both ends share AM/PM (as in Figma). */
export const fmtRange = ([a, b]) => (meridiem(a) === meridiem(b) ? `${clock(a)} – ${fmtTime(b)}` : `${fmtTime(a)} – ${fmtTime(b)}`)

export const sameBlocks = (a, b) => a.length === b.length && a.every(([s, e], i) => s === b[i][0] && e === b[i][1])

/** Comparable day number, ignoring the time of day. */
export const dayKey = (d) => d.getFullYear() * 10000 + d.getMonth() * 100 + d.getDate()
export const sameDay = (a, b) => dayKey(a) === dayKey(b)
export const daysBetween = (a, b) => Math.round((b - a) / DAY_MS) + 1

export const monthShort = (d) => MONTHS[d.getMonth()].slice(0, 3)

/** "Thu, Oct 15" */
export const fmtFullDay = (d) => `${d.toLocaleDateString('en-US', { weekday: 'short' })}, ${monthShort(d)} ${d.getDate()}`

/** "15–18" or "15" */
export const fmtDayRange = ({ start, end }) => (sameDay(start, end) ? `${start.getDate()}` : `${start.getDate()}–${end.getDate()}`)

/** "Mon, Tue and Wed" */
export function listDays(days) {
  const short = days.map((d) => d.slice(0, 3))
  return short.length > 1 ? `${short.slice(0, -1).join(', ')} and ${short.at(-1)}` : short.join('')
}

/** Monday-first weeks for a month; days outside it are null. */
export function monthWeeks(month) {
  const first = (month.getDay() + 6) % 7
  const daysIn = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells = Array.from({ length: Math.ceil((first + daysIn) / 7) * 7 }, (_, i) => {
    const n = i - first + 1
    return n >= 1 && n <= daysIn ? new Date(month.getFullYear(), month.getMonth(), n) : null
  })
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7))
}

/** Mock data for C5 (Availability) and its states — times are minutes from midnight. */
export const H = 60
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
export const WEEKDAY_COUNT = 5
export const DEFAULT_BLOCK = [10 * H, 18 * H] // used when a day is switched on with no hours

export const INITIAL_HOURS = {
  Monday: { on: true, blocks: [[10 * H, 13 * H], [15 * H, 18 * H]] },
  Tuesday: { on: true, blocks: [[10 * H, 13 * H], [14 * H, 18 * H]] },
  Wednesday: { on: true, blocks: [[10 * H, 18 * H]] },
  Thursday: { on: true, blocks: [[11 * H, 13 * H], [14 * H, 18 * H]] },
  Friday: { on: true, blocks: [[10 * H, 16 * H]] },
  Saturday: { on: true, blocks: [[11 * H, 14 * H]] },
  Sunday: { on: false, blocks: [] },
}

/** Time list in the "+ Add hours" editor: 6:00 AM – 11:30 PM in 30-minute steps. */
export const TIME_SLOTS = Array.from({ length: 36 }, (_, i) => 6 * H + i * 30)
export const LAST_SLOT = 23 * H + 30

export const BOOKING_RULES = [
  { key: 'gap', label: 'Break between calls', options: ['No break', '5 min', '10 min', '15 min', '30 min'] },
  { key: 'notice', label: 'Notice before a booking', options: ['2 hours', '12 hours', '24 hours', '48 hours'] },
  { key: 'ahead', label: 'Book up to', options: ['7 days ahead', '14 days ahead', '30 days ahead', '60 days ahead', '90 days ahead'] },
]
export const RULE_DEFAULTS = { gap: '15 min', notice: '24 hours', ahead: '30 days ahead' }

export const TIMEZONES = ['Asia/Kolkata (IST)', 'Asia/Dubai (GST)', 'Europe/London (GMT)', 'America/New_York (EST)']

/** The design's "today" (Oct 12, 2026): earlier days can't be picked in the calendar. */
export const TODAY = new Date(2026, 9, 12)

export const BOOKED_CALLS = [
  { who: 'Ananya Rao', date: new Date(2026, 9, 21), text: 'Wed, Oct 21 · 6:00 PM · Voice' },
  { who: 'Mamaearth', date: new Date(2026, 9, 22), text: 'Thu, Oct 22 · 2:00 PM · Video' },
]

export const INITIAL_UNAVAILABLE = [{ id: 1, start: new Date(2026, 9, 15), end: new Date(2026, 9, 18), note: 'Travelling' }]

export const INITIAL_AVAILABILITY = {
  hours: INITIAL_HOURS,
  rules: RULE_DEFAULTS,
  tz: TIMEZONES[0],
  off: INITIAL_UNAVAILABLE,
}

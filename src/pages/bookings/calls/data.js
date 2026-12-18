import priyaImg from '../../../assets/avatar-priya.png'
import rohanImg from '../../../assets/avatar-rohan.png'
import kabirImg from '../../../assets/avatar-kabir.png'
import ananyaImg from '../../../assets/avatar-ananya.png'
import meeraImg from '../../../assets/avatar-meera.png'

/** Mock data for C1 (Calls landing) and its panels. */
export const REQUESTS = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    first: 'Priya',
    pronoun: 'her',
    photo: priyaImg,
    type: 'Video',
    mins: 30,
    price: '₹1,500',
    handle: '@priya.wellness · First-time booking',
    since: '@priya.wellness · Fan since Aug 2026',
    respond: 'Respond in 22h',
    when: 'Thu, Oct 8 · 4:00 – 4:30 PM',
    whenShort: 'Thu, Oct 8 · 4:00 PM',
    conflict: '1 other request for this time · the first one you accept gets the slot',
    conflictLong: '1 other request for this time — the first one you accept gets the slot',
    firstTime: true,
    message: '“Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.”',
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    first: 'Rohan',
    pronoun: 'his',
    photo: rohanImg,
    type: 'Voice',
    mins: 15,
    price: '₹800',
    handle: '@rohan.lifts · Booked 2 calls before',
    since: '@rohan.lifts · Fan since Mar 2026',
    respond: 'Respond in 40h',
    when: 'Fri, Oct 9 · 11:00 – 11:15 AM',
    whenShort: 'Fri, Oct 9 · 11:00 AM',
    message: '“Quick fitness Q&A, following up on your last reel.”',
  },
]

export const UPCOMING = [
  { id: 'kabir', day: 'TODAY', date: '5', name: 'Kabir Singh', photo: kabirImg, icon: 'VideoCamera', meta: '4:00 – 4:30 PM · Video · 30 min · ₹1,500', today: true },
  { id: 'ananya', day: 'WED', date: '7', name: 'Ananya Rao', photo: ananyaImg, icon: 'Phone', meta: '6:00 – 6:15 PM · Voice · 15 min · ₹800' },
  { id: 'meera', day: 'SAT', date: '10', name: 'Meera Iyer', photo: meeraImg, icon: 'VideoCamera', meta: '12:00 – 12:30 PM · Video · 30 min · ₹1,500' },
]

export const STATS = ['Total live streams', 'Total video calls', 'Total audio calls', 'Total bookings']

export const DECLINE_REASONS = ['I’m not available then', 'Not something I offer', 'Fully booked this week', 'Other']

/** Copy for Kabir's call in each phase of the demo call clock (C1 → C48 → C50). */
export const NEXT_CALL_COPY = {
  later: { chip: 'Next call', right: 'in 2h 15m', button: 'Opens at 3:50 PM', hint: 'You can join 10 minutes before the call.' },
  soon: { chip: 'Next call', right: 'in 8 min', button: 'Join call', hint: 'Check your camera and mic in the lobby before Kabir joins.' },
  live: { chip: 'Live now', right: 'Started 2 min ago', button: 'Join now', hint: 'Kabir is waiting for you.' },
}

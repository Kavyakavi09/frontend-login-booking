/** Every item is a route; sections without a designed screen open the placeholder dashboard. */
export const NAV = [
  {
    label: 'OVERVIEW',
    items: [
      { icon: 'House', text: 'Home', to: '/home' },
      { icon: 'Calendar', text: 'Bookings', to: '/bookings' },
      { icon: 'ChatCircleDots', text: 'Messages', to: '/messages' },
      { icon: 'ChartBar', text: 'Analytics', to: '/analytics' },
    ],
  },
  {
    label: 'MAIN',
    items: [
      { icon: 'Handshake', text: 'Brands & Work', badge: 3, to: '/brands' },
      { icon: 'Lightning', text: 'DM Automation', to: '/dm-automation' },
      { icon: 'Images', text: 'Scheduling Posts', to: '/scheduling-posts' },
    ],
  },
  {
    label: 'MORE',
    items: [
      { icon: 'Wallet', text: 'Wallet & Earnings', to: '/wallet' },
      { icon: 'BookOpen', text: 'Learn & Earn', to: '/learn' },
    ],
  },
]

/** Sidebar sections with no designed screen: they open the placeholder dashboard. */
export const PLACEHOLDER_SECTIONS = NAV.flatMap((g) => g.items).filter((i) => !['/home', '/bookings'].includes(i.to))

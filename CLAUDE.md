# Frontend: Login & Booking Flows

## Goal
Build the login and booking flows from the Figma design as a React app styled with Tailwind CSS.
**The main thing being judged is how closely the result matches the Figma design**, so pixel fidelity comes before anything else.

## Figma sources
- Prototype (flow order): https://www.figma.com/proto/YdyFaMZAga19l4V4gWkBpF/Assignment?node-id=1-1527&p=f&scaling=contain&content-scaling=fixed&page-id=0%3A1
- Design file: https://www.figma.com/design/YdyFaMZAga19l4V4gWkBpF/Assignment?node-id=0-1
- File key: `YdyFaMZAga19l4V4gWkBpF`

## Skills to use
Installed in `.agents/skills` (linked into `.claude/skills`):
- `figma`: read design context, screenshots, variables and assets from Figma before building any screen.
- `figma-generate-design`: Figma design-system workflow (only for pushing designs into Figma).
- `frontend-design`: visual and typographic quality guidance.

## Stack
- React (Vite) + Tailwind CSS. No other UI kit or component library.
- Routing: `react-router-dom`.
- Do not add icon packages. Export icons and images from Figma into `src/assets`.

## Rules for matching the design
1. Before building a screen, open its Figma frame and note its exact size, colors, font family, weights, sizes, line heights, spacing, border radii and shadows.
2. Put design tokens (colors, fonts, radii, shadows) in the Tailwind theme (`src/index.css` `@theme`). Don't scatter hex values through the components.
3. Use the same copy as Figma, word for word, capitalization included.
4. Build reusable components (Button, Input, Header, etc.) once and reuse them across screens.
5. Wire up the screen-to-screen navigation the way the Figma prototype links them.
6. When a screen is done, compare it side by side with the Figma frame in the browser at the frame's width, and fix any differences.
7. Unclear design details (missing states, unknown behavior): ask the user instead of guessing.

## Commands
- `npm install`: install dependencies
- `npm run dev`: start the dev server
- `npm run build`: production build

## Code structure (src)
- `components/ui.jsx`: auth primitives (Button, TextField, PasswordField, FieldError, EmailChip, StepHeading).
- `components/dashboard/`: dashboard primitives, imported from the folder index (ActionButton, Avatar, Card, Checkbox, ChevronLink, Chip, CloseButton, Modal, PageHeader, PillSelect, Popover, SectionTitle, SidePanel, Toast). Reuse these before writing new markup.
- `components/layout/`: AuthLayout, DashboardLayout (sidebar + call clock), Sidebar, CallNotification, RequireEmail route guard.
- `hooks/`: useOutsideClick, useEscapeKey, useTimedValue.
- `state/`: SessionProvider + `useSession` (sessionContext.js), `useCallClock` (callClockContext.js), demo credentials (demoAccount.js).
- `pages/bookings/{availability,calls}/`: one file per Figma piece, plus `data.js` for mock data. Page files only compose them.
- Colours, shadows and radii come from `@theme` tokens in `index.css`; only data values (the website colour swatches) may hold raw hex.
- `npm run lint` runs oxlint with the React hooks rules (`.oxlintrc.json`); keep it at zero warnings.

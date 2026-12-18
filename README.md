# Creators.app: Login & Booking Flows

A React + Tailwind CSS build of the **login** and **booking** flows from the Figma assignment, matched to the design screen by screen.

- Figma design: https://www.figma.com/design/YdyFaMZAga19l4V4gWkBpF/Assignment?node-id=0-1
- Figma prototype (flow order): https://www.figma.com/proto/YdyFaMZAga19l4V4gWkBpF/Assignment?node-id=1-1527&p=f&scaling=contain&content-scaling=fixed&page-id=0%3A1

---

## 1. Run it

Requirements: **Node.js 18 or newer** (built and tested on Node 20).

```bash
npm install
npm run dev
```

Open **http://localhost:5173** in a desktop browser.

> The screens are designed at **1440 px wide** (the Figma frame width). For the closest match to Figma, view them in a browser window at least 1440 px wide.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Lints `src` with oxlint, including the React hooks rules |

### Deploy (Netlify)

[`netlify.toml`](netlify.toml) holds all the settings Netlify needs:
- build command `npm run build`
- publish folder `dist`
- Node 20
- a redirect so deep links and page refreshes (e.g. `/bookings/availability`) load the app instead of a 404

To deploy:
1. In Netlify, choose **Add new site → Import an existing project → GitHub**.
2. Pick this repository. Netlify reads the settings from `netlify.toml`, so you don't need to fill anything in.

---

## 2. Demo values

There is no backend. These values drive the different paths and error states:

| What | Value | Where it's used |
| --- | --- | --- |
| Existing account email | `aanya@example.com` | Sign in: goes to **Enter your password** |
| Password for that account | `Creator@123` | Password step: anything else shows "Incorrect password" |
| Any other email | e.g. `you@example.com` | Sign in: goes to **Create a password** (new account) |
| Mobile number | any number | Sign in → "Use Mobile Number" → **Send Code** |
| Mobile verification code (OTP) | `482916` | Code step: anything else shows "Incorrect code" |
| Taken usernames | `aanya`, `creator`, `admin`, `creators` | Profile step: shows "already taken" with suggestions |
| New password rule | 8+ characters with a letter, a number and a symbol, e.g. `Hello@123` | Create password: weaker passwords show the error |

All values live in [`src/state/demoAccount.js`](src/state/demoAccount.js).

> **Important:** app state (who you signed in as, saved availability, etc.) is kept **in memory only**. **Refreshing the page resets the demo.** Steps that need an email, such as the password screen, then send you back to sign-in. Navigate with the in-app buttons and links instead of reloading.

---

## 3. Guided walkthrough

### A. New creator (full sign-up flow)

1. **Landing** (`/`): click **Get Started**, **Join as a Creator** or **Sign In**.
2. **Sign in or sign up** (`/auth`): enter a new email such as `you@example.com` and click **Continue with Email**.
   - Try an invalid email such as `abc` to see the error state.
3. **Create a password**: enter a weak password to see the strength error, then a strong one (`Hello@123`), then **Create Account**.
4. **Complete your profile** (`/profile`):
   - Click **Continue** without a photo to see "A profile photo is required".
   - Upload a file over 5 MB, or one that isn't PNG/JPG, to see the size error.
   - Upload a PNG/JPG and the **Crop your photo** dialog opens: drag to pan, use the slider to zoom, then **Save**.
   - Enter username `aanya` to see "This username is already taken" and the **Try:** suggestions.
   - Use a free username and click **Continue**.
5. **Here's your website** (`/website`): change the **Color** and **Font** to see the live preview update, then click **Complete Building the Website** or **Skip to Dashboard**.
6. You land on **Bookings** (see section C).

### B. Other sign-in paths

- **Existing account:** on `/auth` enter `aanya@example.com` and go to **Enter your password**.
  - A wrong password shows the "Incorrect password" state.
  - `Creator@123` logs straight into **Bookings**. Existing accounts skip profile and website setup, per the Figma note.
  - **Forgot password** (3b-recovery):
    - **Forgot password?** opens **Reset your password**.
    - **Send Reset Link** opens **Check your inbox**.
    - **Back to Log In** returns to the password step.
    - **Didn't get it? Resend link** goes back to the request step to send it again.
    - No email is actually sent (there's no backend), and Figma has no "set a new password" screen, so the flow ends at the inbox step.
- **Mobile number:** on `/auth` click **Use Mobile Number**, enter any number, then **Send Code**.
  - Enter a wrong code to see the error state, then `482916` to continue to the profile step.
  - Pasting the 6 digits fills all the boxes.

### C. Bookings (dashboard)

1. **First visit: Bookings intro.** The hero and the "Get started" steps. Click **Set up bookings** or **Set hours & prices**.
2. **Availability** (`/bookings/availability`):
   - **Weekly hours:**
     - Tick or untick a day to turn it on or off.
     - Click **+** to add hours. A time list opens; times already in use are greyed out.
     - Hover a time block and click ✕ to remove it.
   - **Copy:** copies one day's hours to other days. Weekdays are pre-ticked, and days with identical hours are marked "Same hours".
   - **Add unavailable days:** pick a day or a range on the calendar.
     - Pick **Oct 20–22** to see the warning about calls already booked on those days.
   - **Booking rules:** change the dropdowns, or click **Reset to recommended**.
   - **Save availability:**
     - Shows "Saving..." and then the "Availability saved" toast.
     - About 2 seconds later it moves on to the **Calls** page, where you can see your bookings. This follows the Figma flow arrow from "Changes Saved" to "Upcoming calls and call request".
     - Editing again during those 2 seconds keeps you on the page.
   - Make a change and leave without saving (**← Bookings**, any sidebar link, or the browser's back button) to see the **Save changes to availability?** dialog:
     - **Save and leave** saves, then continues to where you were going.
     - **Discard** leaves without saving.
     - **Keep editing** stays on the page.
3. **Bookings: Calls landing.** After availability is saved, **Bookings** shows the calls dashboard.
   - **View details** on a request opens the side panel.
   - **Decline** opens the decline dialog. Confirming shows a toast with **Undo**.
   - **Accept** books the call and removes the request.
   - The **⋯** menu on an upcoming call shows **Cancel all upcoming calls**.
4. **Call reminders (demo clock).** Time is compressed for the demo:
   - About **45 seconds** after opening the dashboard, the "Your call with Kabir is coming up" notification appears. The upcoming row and the **Next call** card switch to their "starts in 8 min" state.
   - Click **Remind me in 5 min**. About **15 seconds** later the call goes **Live** and shows the "Kabir is waiting" notification.

   To jump straight to a state, open:
   - http://localhost:5173/bookings?phase=soon
   - http://localhost:5173/bookings?phase=live

---

## 4. Screen and route map

| Route | Figma screen |
| --- | --- |
| `/` | Landing (Lo-Fi) |
| `/auth` | 3a: Sign In or Sign Up (email and mobile variants) |
| `/auth/password` | 3b: Continue with Email, existing account (incl. incorrect password) |
| `/auth/create-password` | 3c: Continue with Email, new account (incl. weak password) |
| `/auth/otp` | 3e: OTP verification (incl. incorrect code) |
| `/auth/check-inbox` | 3b recovery: Check your inbox |
| `/auth/reset-password` | 3b recovery: Reset password |
| `/profile` | 3f: Profile completion, crop photo, upload and username errors |
| `/website` | 3g: Website builder with live preview |
| `/bookings` | C0: Bookings intro (before setup) / C1: Calls landing (after setup) |
| `/bookings/availability` | C5: Availability, with its editor, copy, calendar and save states |
| `/home` | Placeholder dashboard shown behind the call notifications |
| `/messages`, `/analytics`, `/brands`, `/dm-automation`, `/scheduling-posts`, `/wallet`, `/learn` | Sidebar sections not in the design: the same placeholder dashboard, titled with the section name |

---

## 5. How it's built

- **Stack:** React 19 + Vite 6, Tailwind CSS v4, `react-router-dom` v7. No UI kit or icon package; icons and images are exported from Figma into `src/assets`.
- **Design tokens:** every colour, shadow and radius from Figma is a token in the Tailwind theme (`src/index.css` → `@theme`). Components use the tokens, not raw hex values.
- **Reusable components:**
  - `src/components/ui.jsx`: auth form parts (Button, TextField, PasswordField, FieldError…).
  - `src/components/dashboard/`: dashboard parts (ActionButton, Card, Chip, Avatar, Modal, SidePanel, Popover, Toast, PageHeader…).
  - `src/components/layout/`: AuthLayout, DashboardLayout, Sidebar, CallNotification, and the route guard.
- **Hooks:** `src/hooks/` holds `useOutsideClick`, `useEscapeKey` and `useTimedValue`.
- **Feature folders:** `src/pages/bookings/availability/` and `src/pages/bookings/calls/` hold one component per Figma piece, plus a `data.js` with the mock data. The page files only put those pieces together.
- **State:**
  - A small session context (`src/state/`) carries the demo data between screens.
  - The availability editor uses a reducer, and tracks unsaved changes by comparing the edited copy with the last save.
- **Routing:** each screen is lazy-loaded. Email-dependent steps are protected by a route guard.

```
src/
├── assets/            icons (SVG) and images exported from Figma
├── components/
│   ├── dashboard/     reusable dashboard UI
│   ├── layout/        page shells, sidebar, notifications, route guard
│   ├── ui.jsx         reusable auth form UI
│   ├── CropPhotoModal.jsx
│   └── SitePreview.jsx
├── hooks/
├── pages/
│   ├── auth/          sign in, passwords, OTP, profile
│   ├── bookings/      intro, calls, availability (+ feature folders)
│   ├── Landing.jsx, Website.jsx, Home.jsx
├── state/             session + call clock contexts, demo values
├── App.jsx            routes
└── index.css          Tailwind theme tokens
```

---

## 6. Notes and assumptions

- Only what's in the Figma file is built. **Manage availability & Pricing** opens the Availability screen; there is no separate Pricing screen in the design.
- A few interactions have no designed result screen, so they use the closest existing pattern:
  - **Accept** shows a toast: "Call booked with …".
  - **Cancel all upcoming calls** empties the upcoming list.
- Dates follow the design: "today" is **Oct 12, 2026** in the Availability calendar, so earlier days are disabled.
- Built for desktop at the 1440 px Figma frame width. Smaller viewports are not part of the design.

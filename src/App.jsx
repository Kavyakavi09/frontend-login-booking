import { lazy, Suspense } from 'react'
import { createBrowserRouter, createRoutesFromElements, Navigate, Outlet, Route, RouterProvider } from 'react-router-dom'
import SessionProvider from './state/SessionProvider'
import DashboardLayout from './components/layout/DashboardLayout'
import RequireEmail from './components/layout/RequireEmail'
import { PLACEHOLDER_SECTIONS } from './components/layout/navItems'

// Route-level code splitting: each screen loads on first visit.
const Landing = lazy(() => import('./pages/Landing'))
const SignIn = lazy(() => import('./pages/auth/SignIn'))
const Password = lazy(() => import('./pages/auth/Password'))
const CreatePassword = lazy(() => import('./pages/auth/CreatePassword'))
const Otp = lazy(() => import('./pages/auth/Otp'))
const ResetPassword = lazy(() => import('./pages/auth/ResetPassword'))
const CheckInbox = lazy(() => import('./pages/auth/CheckInbox'))
const Profile = lazy(() => import('./pages/auth/Profile'))
const Website = lazy(() => import('./pages/Website'))
const Home = lazy(() => import('./pages/Home'))
const Placeholder = lazy(() => import('./pages/Placeholder'))
const BookingsIndex = lazy(() => import('./pages/bookings/BookingsIndex'))
const Calls = lazy(() => import('./pages/bookings/Calls'))
const Availability = lazy(() => import('./pages/bookings/Availability'))

function Root() {
  return (
    <Suspense fallback={null}>
      <Outlet />
    </Suspense>
  )
}

/**
 * Screen-to-screen navigation follows the Figma prototype links. A data router
 * (createBrowserRouter) is used so screens can block navigation with
 * useBlocker, e.g. Availability's "Save changes to availability?" prompt.
 */
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Root />}>
      <Route path="/" element={<Landing />} />
      <Route path="/auth" element={<SignIn />} />
      <Route path="/auth/otp" element={<Otp />} />
      <Route element={<RequireEmail />}>
        <Route path="/auth/password" element={<Password />} />
        <Route path="/auth/create-password" element={<CreatePassword />} />
        <Route path="/auth/reset-password" element={<ResetPassword />} />
        <Route path="/auth/check-inbox" element={<CheckInbox />} />
      </Route>
      <Route path="/profile" element={<Profile />} />
      <Route path="/website" element={<Website />} />
      <Route element={<DashboardLayout />}>
        <Route path="/home" element={<Home />} />
        {PLACEHOLDER_SECTIONS.map(({ to, text }) => (
          <Route key={to} path={to} element={<Placeholder key={to} title={text} />} />
        ))}
        <Route path="/bookings" element={<BookingsIndex />} />
        <Route path="/bookings/calls" element={<Calls />} />
        <Route path="/bookings/availability" element={<Availability />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>,
  ),
)

export default function App() {
  return (
    <SessionProvider>
      <RouterProvider router={router} />
    </SessionProvider>
  )
}

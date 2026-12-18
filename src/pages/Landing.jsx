import { Link } from 'react-router-dom'

/** Landing Page — Lo-Fi (Dummy). "Sign In" and "Join as a Creator" open 3a. */
export default function Landing() {
  return (
    <div className="flex min-h-full flex-col bg-white font-inter">
      <nav className="flex h-[65px] shrink-0 items-center justify-between bg-lofi-nav px-6 py-4">
        <span className="h-6 w-[110px] bg-lofi-logo" />
        <div className="flex items-center gap-8 bg-white text-sm leading-[16.9px] text-lofi-muted">
          <span>Nav 1</span>
          <span>Nav 2</span>
          <span>Nav 3</span>
          <span>Nav 4</span>
        </div>
        <div className="flex w-[467px] items-center justify-end gap-6">
          <Link to="/auth" className="text-sm leading-[16.9px] text-lofi-ink hover:underline">
            Sign In
          </Link>
          <Link
            to="/auth"
            className="rounded-[4px] bg-lofi-dark px-4 py-2 text-sm leading-[16.9px] text-white transition-opacity hover:opacity-90"
          >
            Join as a Creator
          </Link>
        </div>
      </nav>

      <main className="flex flex-1 flex-col items-center gap-5 bg-lofi-bg px-6 pt-24 pb-24">
        <p className="text-xs leading-[14.5px] tracking-[1.2px] text-lofi-faint">PLACEHOLDER EYEBROW TEXT</p>
        <h1 className="w-[760px] text-center text-5xl leading-[58.1px] font-bold text-lofi-heading">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="w-[560px] text-center text-lg leading-[21.8px] text-lofi-muted">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content
          is finalized.
        </p>
        <div className="flex items-start gap-3">
          <Link to="/auth" className="rounded-[4px] bg-lofi-button px-6 py-3 text-sm leading-[16.9px] text-white">
            Get Started
          </Link>
          <button type="button" className="h-[43px] rounded-[4px] border border-lofi-border px-6 text-sm leading-[16.9px] text-lofi-button">
            Learn More
          </button>
        </div>
        <div className="flex h-[460px] w-[1000px] shrink-0 items-center justify-center bg-lofi-image">
          <span className="text-sm leading-[16.9px] text-lofi-faint">IMAGE PLACEHOLDER</span>
        </div>
      </main>
    </div>
  )
}

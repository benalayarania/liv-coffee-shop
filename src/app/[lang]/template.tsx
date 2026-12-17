import type { ReactNode } from 'react'

/** Re-mounts on every navigation, which replays the CSS fade between pages. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>
}

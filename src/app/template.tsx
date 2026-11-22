import type { ReactNode } from "react";

/** Re-mounts on every navigation, so the .page entrance animation replays. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page">{children}</div>;
}

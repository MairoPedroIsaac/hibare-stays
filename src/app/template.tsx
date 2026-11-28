// Re-mounts on every navigation so each page fades in, like the original design.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="pg">{children}</div>;
}

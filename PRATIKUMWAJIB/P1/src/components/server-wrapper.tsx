export function ServerWrapper({ children }: { children: React.ReactNode }) {
  console.log("[SERVER] ServerWrapper rendered at:", new Date().toISOString());

  return (
    <section className="interleave-shell">
      <div className="interleave-controls">
        <div>
          <span className="counter-label">SERVER WRAPPER · RSC</span>
          <p className="small-muted">Dirender di server dan membungkus Client Component.</p>
        </div>
        <span className="node-label">SERVER</span>
      </div>
      <div className="server-slot">{children}</div>
    </section>
  );
}

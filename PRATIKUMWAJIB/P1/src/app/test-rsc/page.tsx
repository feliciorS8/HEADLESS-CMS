import Link from "next/link";

export const dynamic = "force-dynamic";

export default function TestRscPage() {
  const renderedAt = new Date().toISOString();
  console.log("[SERVER] Rendered at:", renderedAt);

  return (
    <main className="lesson-page">
      <p className="eyebrow"><span className="status-dot" /> EXPERIMENT 01 / SERVER RUNTIME</p>
      <h1>Server Component</h1>
      <p className="lesson-lede">
        File ini tidak memiliki direktif <code>&quot;use client&quot;</code>.
        Next.js menjalankannya di server untuk menghasilkan UI dan RSC payload.
      </p>
      <section className="proof-grid">
        <article className="proof-card">
          <span className="module-tag">TERMINAL SERVER</span>
          <h2>Log dieksekusi di Node.js.</h2>
          <p>Cari <code>[SERVER] Rendered at:</code> di terminal tempat dev server berjalan.</p>
          <code className="timestamp">{renderedAt}</code>
        </article>
        <article className="proof-card">
          <span className="module-tag">BROWSER DEVTOOLS</span>
          <h2>Kode halaman tidak berjalan di browser.</h2>
          <p>
            Next.js dalam mode development dapat meneruskan log server ke
            DevTools dengan label <code>Server</code>. Itu bukan eksekusi di
            browser; verifikasi sumbernya di terminal server.
          </p>
        </article>
      </section>
      <div className="notice">
        <strong>0 kB berarti kode komponen ini, bukan seluruh halaman.</strong>
        <span>Runtime Next.js/React dan kode navigasi aplikasi tetap dapat diunduh oleh browser.</span>
      </div>
      <div className="code-panel">
        <div className="code-panel-head"><span>src/app/test-rsc/page.tsx</span><span>SERVER</span></div>
        <pre><code>{`export const dynamic = "force-dynamic";

export default function TestRscPage() {
  console.log("[SERVER] Rendered at:", new Date().toISOString());
  return <main>HTML awal dibuat di server</main>;
}`}</code></pre>
      </div>
      <div className="lesson-actions">
        <Link className="button button-primary" href="/test-client">Lanjut: Client Component ↗</Link>
      </div>
    </main>
  );
}

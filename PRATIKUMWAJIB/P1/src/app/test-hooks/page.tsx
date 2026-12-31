import Link from "next/link";

const invalidExample = `import { useState } from "react";

export default function BrokenServerPage() {
  const [value, setValue] = useState(0); // tidak didukung di Server Component
  return <button onClick={() => setValue(value + 1)}>{value}</button>;
}`;

export default function TestHooksPage() {
  return (
    <main className="lesson-page">
      <p className="eyebrow"><span className="status-dot" /> EXPERIMENT 04 / ARCHITECTURE BOUNDARY</p>
      <h1>Hooks punya batas.</h1>
      <p className="lesson-lede">
        Server Component tidak memiliki siklus state interaktif per pengguna.
        Hooks interaktif seperti <code>useState</code> dan <code>useEffect</code>{" "}
        harus berada di Client Component.
      </p>
      <div className="warning-card">
        <span className="warning-mark">!</span>
        <div>
          <strong>Contoh berikut sengaja tidak dipasang sebagai route aktif.</strong>
          <p>Memasukkan pemanggilan Hook yang tidak valid ke aplikasi dapat menggagalkan compile/build praktikum lainnya.</p>
        </div>
      </div>
      <div className="code-panel">
        <div className="code-panel-head"><span>Contoh yang tidak valid · jangan commit</span><span>EXPECTED DIAGNOSTIC</span></div>
        <pre><code>{invalidExample}</code></pre>
      </div>
      <section className="proof-card diagnostic-card">
        <span className="module-tag">EKSPERIMEN TERKONTROL</span>
        <ol className="steps-list">
          <li><span>01</span>Salin contoh ke file route sementara di luar aplikasi atau pada branch eksperimen.</li>
          <li><span>02</span>Jalankan dev server dan catat diagnostik yang benar-benar muncul pada versi Next.js/React Anda.</li>
          <li><span>03</span>Hapus file eksperimen setelah observasi, lalu pastikan build utama tetap berhasil.</li>
        </ol>
        <p className="small-muted">Teks diagnostik bisa berbeda menurut versi dan apakah pemeriksaan terjadi saat compile atau render.</p>
      </section>
      <div className="notice">
        <strong>Hasil uji · Next.js 16.5.1</strong>
        <span>
          You&apos;re importing a module that depends on `useState` into a React
          Server Component module. This API is only available in Client
          Components. To fix, mark the file (or its parent) with the
          &quot;use client&quot; directive.
        </span>
      </div>
      <div className="notice">
        <strong>Ini guardrail arsitektur, bukan fitur keamanan.</strong>
        <span>Server Components dapat melakukan komputasi dan data fetching per render/request; yang tidak tersedia adalah lifecycle interaktif client seperti state dan effect.</span>
      </div>
      <div className="lesson-actions">
        <Link className="button button-primary" href="/interleaving">Lanjut: interleaving ↗</Link>
      </div>
    </main>
  );
}

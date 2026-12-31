"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function TestClientPage() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("[CLIENT] Mounted");
  }, []);

  return (
    <main className="lesson-page">
      <p className="eyebrow"><span className="status-dot" /> EXPERIMENT 02 / HYDRATION</p>
      <h1>Client Component</h1>
      <p className="lesson-lede">
        Direktif <code>&quot;use client&quot;</code> membuka boundary untuk
        state dan event handler. Komponen tetap dapat di-SSR untuk HTML awal,
        lalu di-hydrate oleh browser.
      </p>
      <div className="counter-panel">
        <div>
          <span className="counter-label">CLIENT STATE</span>
          <p className="counter-value" aria-live="polite">{count}</p>
        </div>
        <button className="button button-primary" onClick={() => setCount((value) => value + 1)}>
          Tambah hitungan <span aria-hidden="true">+</span>
        </button>
      </div>
      <section className="observation-grid">
        <article className="proof-card">
          <span className="module-tag">01 · BROWSER</span>
          <h2>Amati Console</h2>
          <p>Buka DevTools → Console. Log <code>[CLIENT] Mounted</code> dari <code>useEffect</code> hanya berjalan setelah hydration di browser.</p>
        </article>
        <article className="proof-card">
          <span className="module-tag">02 · INTERACTION</span>
          <h2>Klik tombol beberapa kali</h2>
          <p>State berubah di browser dan setiap perubahan mencatat nilai hitungan baru.</p>
        </article>
      </section>
      <div className="notice">
        <strong>Log mount ini dijalankan browser.</strong>
        <span>Client Component tetap dapat di-SSR untuk HTML awal, tetapi effect berjalan setelah hydration. Development Strict Mode dapat menjalankan effect mount lebih dari sekali.</span>
      </div>
      <div className="lesson-actions">
        <Link className="button button-primary" href="/bundle">Lanjut: ukur bundle ↗</Link>
      </div>
    </main>
  );
}

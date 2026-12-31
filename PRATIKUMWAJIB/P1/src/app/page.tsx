import Link from "next/link";

const modules = [
  {
    number: "01",
    href: "/test-rsc",
    title: "Server Component",
    tag: "NODE.JS RUNTIME",
    description:
      "Lacak log di terminal dan amati HTML yang dikirim tanpa JavaScript komponen halaman.",
    outcome: "Identifikasi batas eksekusi server",
  },
  {
    number: "02",
    href: "/test-client",
    title: "Hydration & interaksi",
    tag: "BROWSER V8",
    description:
      "Ubah state, amati log browser, lalu bedakan SSR awal dari eksekusi setelah hydration.",
    outcome: "Buktikan interaktivitas di browser",
  },
  {
    number: "03",
    href: "/bundle",
    title: "Inspeksi bundle",
    tag: "NETWORK / JS",
    description:
      "Bandingkan transfer JavaScript rute RSC dan Client Component dengan cache dinonaktifkan.",
    outcome: "Ukur pada lingkungan Anda",
  },
  {
    number: "04",
    href: "/test-hooks",
    title: "Batas Hooks",
    tag: "COMPILER GUARDRAIL",
    description:
      "Pahami diagnostik Hooks di Server Component dan jalankan eksperimen dengan aman.",
    outcome: "Jelaskan batasan arsitektur",
  },
  {
    number: "05",
    href: "/interleaving",
    title: "Interleaving pattern",
    tag: "CHILDREN SLOT",
    description:
      "Komposisikan konten server ke wrapper interaktif tanpa mengimpor server module ke client.",
    outcome: "Pertahankan pemisahan bundle",
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> FIELD GUIDE / 2026</p>
          <h1>
            Di mana kode
            <br />
            <span>React</span> dijalankan?
          </h1>
          <p className="hero-description">
            Lima eksperimen singkat untuk membedah runtime, hydration, ukuran
            bundle, batas Hooks, dan komposisi Server Components.
          </p>
          <Link className="button button-primary" href="/test-rsc">
            Mulai pengamatan <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div aria-label="Diagram alur render server ke browser" className="runtime-card">
          <div className="runtime-card-head">
            <span>RENDER PIPELINE</span>
            <span className="pill">APP ROUTER</span>
          </div>
          <div className="runtime-node">
            <span className="node-icon">01</span>
            <span><strong>Node.js server</strong><small>RSC render · console.log</small></span>
            <span className="node-label">SERVER</span>
          </div>
          <div className="pipeline-line"><span>HTML + RSC payload</span></div>
          <div className="runtime-node browser-node">
            <span className="node-icon">02</span>
            <span><strong>Browser · V8</strong><small>Hydration · event handlers</small></span>
            <span className="node-label">CLIENT</span>
          </div>
          <div className="runtime-note">
            <span aria-hidden="true">↳</span>
            Server Component tidak mengirim kode komponennya sebagai bundle
            browser.
          </div>
        </div>
      </section>

      <section aria-labelledby="outcomes-title" className="outcomes">
        <div>
          <p className="eyebrow">HASIL PEMBELAJARAN</p>
          <h2 id="outcomes-title">Lima hal yang akan Anda buktikan.</h2>
        </div>
        <p>
          Jalankan tiap rute, periksa terminal dan DevTools, lalu catat bukti
          dari lingkungan Anda sendiri.
        </p>
      </section>

      <section aria-label="Modul praktikum" className="module-grid">
        {modules.map((module) => (
          <Link className="module-card" href={module.href} key={module.number}>
            <div className="module-card-top">
              <span className="module-number">{module.number}</span>
              <span className="module-tag">{module.tag}</span>
            </div>
            <h3>{module.title}</h3>
            <p>{module.description}</p>
            <div className="module-card-bottom">
              <span>{module.outcome}</span>
              <span aria-hidden="true" className="arrow">↗</span>
            </div>
          </Link>
        ))}
      </section>

      <aside className="callout">
        <span className="callout-icon">i</span>
        <p>
          <strong>Catatan pengukuran</strong>
          <br />
          Ukuran bundle aktual bergantung pada versi framework, mode build,
          browser, dan cache. Gunakan hasil Network tab Anda—bukan angka
          perkiraan sebagai patokan universal.
        </p>
        <Link href="/bundle">Panduan ukur <span aria-hidden="true">→</span></Link>
      </aside>
    </main>
  );
}

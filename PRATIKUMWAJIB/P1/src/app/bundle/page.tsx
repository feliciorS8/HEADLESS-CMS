import Link from "next/link";

const steps = [
  "Buka DevTools → Network, aktifkan Disable cache, lalu pilih filter JS.",
  "Hard reload /test-rsc dan catat total ukuran kolom Transferred (atau Size).",
  "Hard reload /test-client dengan kondisi yang sama dan catat hasilnya.",
  "Bandingkan request/chunk yang memuat modul counter serta selisih total transfer.",
];

export default function BundlePage() {
  return (
    <main className="lesson-page">
      <p className="eyebrow"><span className="status-dot" /> EXPERIMENT 03 / NETWORK ANALYSIS</p>
      <h1>Ukur, jangan menebak.</h1>
      <p className="lesson-lede">
        Bandingkan halaman RSC dengan halaman yang menambahkan interaktivitas.
        Gunakan sesi dan kondisi cache yang sama agar hasil lebih bermakna.
      </p>
      <section className="bundle-layout">
        <article className="proof-card">
          <span className="module-tag">PROSEDUR</span>
          <ol className="steps-list">
            {steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>)}
          </ol>
          <p className="small-muted">Gunakan hard reload pada setiap rute. Catat hasil development dan production secara terpisah bila ingin membandingkan keduanya.</p>
        </article>
        <aside className="measurement-card">
          <span className="module-tag">CATATAN PRAKTIKUM</span>
          <h2>Hasil pengamatan Anda</h2>
          <label>
            <span>/test-rsc · JS transferred</span>
            <input aria-label="Ukuran transfer JS pada test-rsc" placeholder="contoh: 98 KB" />
          </label>
          <label>
            <span>/test-client · JS transferred</span>
            <input aria-label="Ukuran transfer JS pada test-client" placeholder="contoh: 112 KB" />
          </label>
          <p>Isi dari status bar Network tab. Nilai ini tidak dikirim atau disimpan.</p>
        </aside>
      </section>
      <section aria-label="Hasil pengukuran aktual" className="proof-card observed-results">
        <span className="module-tag">OBSERVED · NEXT 16.5.1 DEV · CACHE DISABLED</span>
        <h2>Hasil dari browser praktikum ini</h2>
        <div className="observed-grid">
          <div>
            <span>/test-rsc</span>
            <strong>788.9 KiB</strong>
            <small>807,848 B transferred</small>
          </div>
          <div>
            <span>/test-client</span>
            <strong>794.4 KiB</strong>
            <small>813,424 B transferred</small>
          </div>
          <div>
            <span>SELISIH</span>
            <strong>+5.45 KiB</strong>
            <small>+5,576 B · sekitar +0.69%</small>
          </div>
        </div>
        <p className="small-muted">
          Total mencakup runtime Next.js/React dan development tools yang sama
          pada kedua rute. Client route menambahkan chunk interaktif. Ukuran
          development ini bukan angka production atau patokan universal.
        </p>
      </section>
      <div className="notice">
        <strong>Jangan menganggap 85 KB / 120 KB sebagai angka universal.</strong>
        <span>Bundle dasar, kompresi, dev overlay, versi framework, browser, serta ekstensi dapat mengubah total. Cari chunk halaman dan komponen yang bertambah—bukan hanya angka total.</span>
      </div>
      <div className="lesson-actions">
        <Link className="button button-primary" href="/test-hooks">Lanjut: batas Hooks ↗</Link>
      </div>
    </main>
  );
}

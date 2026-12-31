export function ServerContent() {
  console.info("[SERVER] ServerContent rendered at", new Date().toISOString());

  return (
    <article className="server-content">
      <span className="module-tag">SERVER COMPONENT · 0 KB COMPONENT CODE</span>
      <h3>Konten ini dirender di server.</h3>
      <p>
        Client wrapper menerima hasilnya melalui <code>children</code>. Tombol
        dapat menyembunyikan atau menampilkan slot di browser; modul Server
        Component tidak menjadi bagian dari bundle client.
      </p>
      <div className="server-proof">
        <span className="status-dot" />
        <span>Periksa terminal dev server untuk log [SERVER].</span>
      </div>
    </article>
  );
}

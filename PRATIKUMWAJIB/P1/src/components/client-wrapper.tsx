"use client";

import { useState } from "react";

export function ClientWrapper({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section className="interleave-shell">
      <div className="interleave-controls">
        <div>
          <span className="counter-label">CLIENT WRAPPER</span>
          <p className="small-muted">State interaktif · konten server diterima sebagai slot.</p>
        </div>
        <button
          aria-expanded={isOpen}
          className="button button-secondary"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? "Sembunyikan konten" : "Tampilkan konten"}
          <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
        </button>
      </div>
      {isOpen && <div className="server-slot">{children}</div>}
    </section>
  );
}

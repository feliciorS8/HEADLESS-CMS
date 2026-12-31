import Link from "next/link";
import { ClientWrapper } from "@/components/client-wrapper";
import { ServerContent } from "@/components/server-content";
import { ClientCounter } from "@/components/client-counter";
import { ServerWrapper } from "@/components/server-wrapper";

export const dynamic = "force-dynamic";

export default function InterleavingPage() {
  return (
    <main className="lesson-page">
      <p className="eyebrow"><span className="status-dot" /> EXPERIMENT 05 / COMPOSITION</p>
      <h1>Komposisi dua arah.</h1>
      <p className="lesson-lede">
        Server Component dapat membungkus Client Component, dan Client Component
        dapat menerima Server Component sebagai slot <code>children</code>.
        Amati kedua pola di bawah.
      </p>
      <section aria-label="Server wrapper dengan client counter" className="composition-demo">
        <span className="module-tag">RSC PARENT → CLIENT CHILD</span>
        <ServerWrapper>
          <ClientCounter />
        </ServerWrapper>
        <div className="notice">
          <strong>Verifikasi kedua runtime.</strong>
          <span>
            Cari <code>[SERVER] ServerWrapper</code> di terminal dev server,
            lalu <code>[CLIENT] ClientCounter mounted</code> di Browser Console.
            Tekan Increment untuk membuktikan state berjalan di browser.
          </span>
        </div>
      </section>
      <section aria-label="Kode ServerWrapper dan page" className="code-columns">
        <div className="code-panel">
          <div className="code-panel-head"><span>ServerWrapper</span><span>RSC</span></div>
          <pre><code>{`export function ServerWrapper({ children }) {
  console.log("[SERVER] ServerWrapper rendered");
  return <section>{children}</section>;
}`}</code></pre>
        </div>
        <div className="code-panel">
          <div className="code-panel-head"><span>app/interleaving/page.tsx</span><span>SERVER</span></div>
          <pre><code>{`import { ServerWrapper } from "@/components/server-wrapper";
import { ClientCounter } from "@/components/client-counter";

export default function Page() {
  return <ServerWrapper><ClientCounter /></ServerWrapper>;
}`}</code></pre>
        </div>
      </section>

      <div className="composition-divider">
        <span className="module-tag">KEBALIKAN POLA · CLIENT PARENT → RSC SLOT</span>
      </div>
      <ClientWrapper>
        <ServerContent />
      </ClientWrapper>
      <section className="code-columns">
        <div className="code-panel">
          <div className="code-panel-head"><span>Client wrapper</span><span>CLIENT</span></div>
          <pre><code>{`"use client";

export function ClientWrapper({ children }) {
  const [isOpen, setIsOpen] = useState(true);
  return isOpen ? children : null;
}`}</code></pre>
        </div>
        <div className="code-panel">
          <div className="code-panel-head"><span>Server page</span><span>SERVER</span></div>
          <pre><code>{`import { ClientWrapper } from "./client-wrapper";
import { ServerContent } from "./server-content";

export default function Page() {
  return <ClientWrapper><ServerContent /></ClientWrapper>;
}`}</code></pre>
        </div>
      </section>
      <div className="notice">
        <strong>Perhatikan boundary module.</strong>
        <span>Jangan mengimpor Server Component ke dalam file yang ditandai &quot;use client&quot;. Komposisikan di Server Component lalu teruskan sebagai children/slot. Child tetap dirender di server; wrapper menangani toggle di browser.</span>
      </div>
      <div className="lesson-actions">
        <Link className="button button-secondary" href="/">Kembali ke ringkasan ↗</Link>
      </div>
    </main>
  );
}

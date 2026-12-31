# Praktikum React Server Components

Praktikum interaktif untuk membandingkan Server Component dan Client Component di Next.js App Router.

## Menjalankan aplikasi

Persyaratan: Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Gunakan navigasi untuk mengerjakan lima pengamatan.

## Rute praktikum

- `/test-rsc` — log server, HTML awal, dan inspeksi komponen RSC.
- `/test-client` — state interaktif dan log browser saat hydration/perubahan state.
- `/bundle` — prosedur membandingkan request JavaScript di Network.
- `/test-hooks` — batas Hooks di Server Component dan eksperimen error terkontrol.
- `/interleaving` — Server wrapper membungkus Client counter; pola kebalikannya juga ditampilkan dengan Server Component pada slot `children` Client wrapper.

## Catatan pengamatan

Angka transfer JavaScript dipengaruhi versi Next.js/React, mode development atau production, browser, cache, dan ekstensi. Catat angka dari lingkungan praktikum Anda; nilai seperti “85 KB” atau “120 KB” bukan jaminan tetap. Komponen Server tidak menambahkan kode komponennya ke bundle browser, tetapi aplikasi tetap memerlukan runtime JavaScript Next/React untuk navigasi dan hydration.

Pada pengukuran development lokal dengan cache dinonaktifkan, `/test-rsc` mentransfer 807,848 B (788.9 KiB) JavaScript dan `/test-client` 813,424 B (794.4 KiB), selisih 5,576 B (5.45 KiB). Total mencakup runtime dan development tools bersama; angka aktual production dapat berbeda.

Client Component juga dapat di-render di server untuk HTML awal. Karena itu log pada render body-nya dapat muncul di server saat SSR dan di browser saat hydration/render ulang. Contoh praktikum menggunakan `useEffect` untuk log yang hanya dijalankan di browser setelah komponen terpasang.

Pada mode development, Next.js dapat meneruskan log Server Component ke DevTools browser dengan label `Server`. Lokasi eksekusinya tetap server; verifikasi dengan label tersebut dan output terminal. Perilaku relay ini berbeda dari log Client Component.

Uji `useState` pada Server Component di Next.js 16.5.1 menghasilkan build error: `You're importing a module that depends on useState into a React Server Component module. This API is only available in Client Components. To fix, mark the file (or its parent) with the "use client" directive.` Contoh ini tidak dibiarkan aktif agar route dan build praktikum tetap berfungsi.

Panggilan Hooks yang tidak didukung pada Server Component adalah batasan arsitektur React/Next, bukan mekanisme keamanan untuk mencegah kebocoran memori atau race condition.

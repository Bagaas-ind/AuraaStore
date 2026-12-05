# JasDor Template — Source Code Website Jasa Order Indonesia

[![CI](https://github.com/Bagaas-ind/Jasdor-Template/actions/workflows/ci.yml/badge.svg)](https://github.com/Bagaas-ind/Jasdor-Template/actions/workflows/ci.yml) [![Browser Smoke](https://github.com/Bagaas-ind/Jasdor-Template/actions/workflows/browser-smoke.yml/badge.svg)](https://github.com/Bagaas-ind/Jasdor-Template/actions/workflows/browser-smoke.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**JasDor adalah source code website jasa order Indonesia berbasis React, TypeScript, dan Vite.** Template open-source ini dapat dikembangkan menjadi website pemesanan online multi-brand dan multi-outlet, katalog produk lokal, serta checkout melalui WhatsApp.

JasDor menyediakan contoh alur pelanggan dari memilih brand dan outlet, mencari wilayah, menjelajahi katalog, memilih variasi produk, mengelola keranjang, hingga mengirim permintaan pesanan melalui WhatsApp. Developer dapat mengunduh source code, menjalankannya, lalu menyesuaikan identitas, data outlet, katalog, harga, dan aturan bisnis.

> **Demo independen.** Brand, outlet, menu, harga, gambar, dan bioskop dalam repository adalah data contoh. JasDor bukan aplikasi resmi dan tidak berafiliasi dengan brand pihak ketiga. Data contoh tidak dijamin selalu akurat atau tersedia.

## Source code JasDor dan kegunaannya

Jika kamu mencari **source code website jasa order**, **template website pemesanan online**, atau **starter React untuk katalog multi-outlet**, repository ini menyediakan fondasi frontend yang bisa dipelajari dan dikembangkan. Kode tersedia secara publik dengan lisensi MIT. Tidak diperlukan API berbayar untuk menjalankan demo dasar; data brand, outlet, dan produk dikelola dari file lokal.

## Fitur yang sudah ada

| Area | Kemampuan |
|---|---|
| UI | Mobile-first, responsif, tema terang/gelap, intro loader |
| Brand & outlet | Brand dengan outlet terdaftar dibaca otomatis dari dataset outlet; filter wilayah dinamis, pencarian, detail, peta, Google Maps |
| Lokasi | GPS setelah tindakan pengguna dan hitung jarak jika koordinat tersedia |
| Katalog | Kategori, pencarian, gambar, favorit, variasi produk |
| Keranjang | Tambah/kurangi item, LocalStorage |
| Checkout | Pickup/pengiriman, catatan, validasi dasar, ringkasan WhatsApp |
| Contoh layanan tambahan | Form permintaan tiket bioskop dengan konfirmasi manual |
| Pricing domain | Perhitungan modal, voucher, biaya, margin, dan validasi quote |

**Belum tersedia:** backend produksi, database, akun/admin dashboard, inventori real-time, sinkronisasi harga supplier, dan pemrosesan order otomatis. Pembayaran dilakukan di luar website setelah admin mengonfirmasi pesanan; template ini memang tidak membutuhkan payment gateway. Jangan memasarkan hal tersebut sebagai fitur aktif.

## Tech stack

React 18 · TypeScript · Vite 6 · Lucide React · CSS · Geolocation API · LocalStorage · WhatsApp Click to Chat.

## Mulai cepat

Persyaratan: Node.js 20 atau 22 dan npm. CI repository menjalankan typecheck/build pada kedua versi tersebut.

```bash
git clone https://github.com/Bagaas-ind/Jasdor-Template.git
cd Jasdor-Template
npm ci
npm run dev
```

Jalankan seluruh unit test pricing, WhatsApp, dan integritas data: `npm test`. Build production: `npm run build`; preview: `npm run preview`. Gunakan `npm ci` agar instalasi mengikuti lockfile.

## Kustomisasi bisnis

1. **Identitas & WhatsApp:** edit `src/data/config.ts`. Ganti nomor admin ke format internasional tanpa tanda plus. Jangan commit nomor pribadi jika repository akan dipakai publik.
2. **Wilayah, brand & outlet:** edit `src/data/outlets.ts`. Tambahkan nama brand, region, nama outlet, alamat, jam buka/tutup, map query, dan gambar. Tambahkan produk brand yang sama di `src/data/menus.ts`. Brand baru akan muncul otomatis setelah minimal satu outlet ditambahkan. Pastikan ada outlet dan menu yang cocok agar katalog dapat dipakai.
3. **Katalog & harga:** edit `src/data/menus.ts`. Ganti nama, kategori, deskripsi, harga, sumber, dan gambar.
4. **Alur UI:** edit `src/App.tsx`.
5. **Tampilan:** edit `src/style.css`.

Panduan lengkap: [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md) · [Workflow operasional](docs/WORKFLOW.md) · [Data outlet Indonesia](docs/INDONESIA-OUTLET-DATA.md).

## Mode data outlet tanpa API resmi

JasDor tetap dapat dipakai tanpa API brand. Tambahkan outlet yang sudah kamu verifikasi sendiri ke `src/data/outlets.ts`; filter wilayah akan mengikuti seluruh nama wilayah yang ada di dataset, jadi tidak terkunci ke Tangerang. Data nasional tidak otomatis tersedia: jangan menganggap outlet yang belum dimasukkan sebagai outlet aktif. Simpan sumber dan tanggal verifikasi pada `note`, dan minta admin mengecek jam buka, harga, serta ketersediaan sebelum menerima pembayaran.

## Alur pelanggan saat ini

1. Pilih layanan/brand.
2. Pilih wilayah yang tersedia pada dataset atau gunakan GPS untuk mengurutkan outlet berkoordinat terdekat.
3. Pilih outlet dari dataset lokal yang dikurasi manual (bukan direktori nasional live).
4. Pilih produk dan variasi.
5. Tambahkan produk ke keranjang.
6. Isi nama, metode pengambilan/pengiriman, dan catatan.
7. Kirim ringkasan melalui WhatsApp.
8. Admin memeriksa stok, harga akhir, dan ongkir, lalu menyepakati metode pembayaran dengan pelanggan (misalnya transfer, QRIS, e-wallet, atau tunai sesuai kebijakan bisnis).

WhatsApp checkout adalah pengiriman permintaan, bukan bukti pesanan diterima/dibayar atau order otomatis ke aplikasi brand. Pembayaran disepakati langsung dengan admin di luar website; tidak ada checkout pembayaran online atau payment gateway.

## Harga, voucher, dan provider

Rumus fondasi pricing:

```text
Modal bersih = harga modal - diskon voucher + biaya voucher + biaya layanan
Keuntungan   = harga jual - modal bersih
```

Dokumentasi:
- [Pricing Engine](docs/PRICING-ENGINE.md)
- [Supplier Provider Integration](docs/PROVIDER-INTEGRATION.md)
- [Provider API Access Request](docs/PROVIDER-ACCESS-REQUEST.md)

Sinkronisasi harga dan order otomatis hanya dapat dibuat dengan API/akses integrasi resmi dari supplier. Kredensial wajib berada di backend, bukan browser atau variabel `VITE_*`. Repository ini belum terhubung ke provider.

## Deployment

Dapat di-deploy ke Vercel, Netlify, atau static hosting Vite.

| Setting | Value |
|---|---|
| Install | `npm ci` |
| Test | `npm test` |
| Build | `npm run build` |
| Output | `dist` |

## Struktur inti

```text
src/data/config.ts       # Konfigurasi bisnis dan pilihan UI
src/data/outlets.ts      # Outlet demo
src/data/menus.ts        # Katalog demo
src/domain/pricing.ts    # Kalkulasi harga
src/domain/pricing-provider.ts # Kontrak provider
src/App.tsx              # UI dan alur
src/style.css            # Styling
docs/                    # Panduan teknis
```

## Release status

This repository is a reusable frontend starter, not a turnkey production ordering platform. CI checks unit tests, TypeScript, and the production Vite build on Node.js 20 and 22. A Playwright browser workflow also checks outlet selection, menu customization, cart quantity changes, empty-cart state, cart persistence after reload, delivery validation, WhatsApp destination validation, empty outlet search, cinema form, and dark mode. It captures mobile light/dark and desktop screenshots. [Open the latest successful browser run and download its screenshot artifact](https://github.com/Bagaas-ind/Jasdor-Template/actions/runs/47398527369). Before a customized deployment, follow [the release checklist](docs/RELEASE-CHECKLIST.md); real-device GPS and the business's actual WhatsApp destination still need to be tested after configuration.

## Status & roadmap

JasDor adalah **frontend starter/prototype yang dapat dikustomisasi**, bukan sistem order SaaS siap produksi.

- [x] Buat daftar brand dan wilayah dinamis dari dataset.
- [x] Pisahkan konfigurasi bisnis, opsi kategori, pickup, bioskop, dan storage key dari komponen UI.
- [ ] Tambahkan backend API, database, dan autentikasi admin.
- [ ] Tambahkan dashboard pengelolaan outlet, katalog, stok, dan pesanan.
- [ ] Integrasikan supplier melalui API resmi jika akses tersedia.
- [x] Tambahkan test otomatis untuk pricing domain.
- [x] Tambahkan test unit untuk pembentukan tautan WhatsApp dan validasi nomor admin.
- [x] Tambahkan browser smoke test untuk outlet, menu, keranjang, checkout, dan validasi WhatsApp.
- [x] Hasilkan dan tinjau screenshot mobile light/dark serta desktop melalui CI artifact.

Roadmap bukan klaim fitur sudah tersedia. Issue dan PR dipersilakan; baca [CONTRIBUTING.md](CONTRIBUTING.md).

## Pertanyaan umum

### Apakah source code JasDor gratis?

Ya. Source code tersedia secara publik di GitHub dan menggunakan lisensi MIT. Baca ketentuan lisensi pada file [LICENSE](LICENSE).

### JasDor dibuat dengan teknologi apa?

JasDor menggunakan React 18, TypeScript, dan Vite 6. Data demo disimpan di file lokal, sedangkan keranjang menggunakan LocalStorage.

### Apakah JasDor bisa dijadikan website pemesanan online?

Bisa dijadikan fondasi frontend. Kamu dapat mengganti brand, wilayah, outlet, katalog, harga, dan nomor WhatsApp. Untuk operasional produksi, siapkan backend, database, keamanan data pelanggan, serta proses admin sendiri.

### Apakah JasDor menyediakan source code backend atau payment gateway?

Belum. Repository ini berisi frontend starter. Pemesanan dikirim sebagai ringkasan melalui WhatsApp dan pembayaran dikonfirmasi secara manual oleh admin. Tidak ada backend produksi, dashboard admin, atau payment gateway bawaan.

### Bagaimana cara menjalankan source code JasDor?

Pasang Node.js 20 atau 22, clone repository, jalankan `npm ci`, lalu `npm run dev`. Panduan lengkap tersedia di bagian Mulai Cepat.

## Lisensi

Kode dirilis di bawah [MIT License](LICENSE). Nama, logo, gambar, dan merek pihak ketiga tetap milik pemiliknya dan tidak otomatis dilisensikan oleh lisensi kode.

Dibuat oleh [Bagaas-ind](https://github.com/Bagaas-ind). Jika bermanfaat, berikan ⭐ pada repository.

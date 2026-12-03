# AuraaStore

Mobile-first katalog jasa order kopi untuk Kopi Kenangan dan Fore Coffee. Pengunjung memilih wilayah/outlet, melihat menu, mengatur varian, memasukkan pesanan ke keranjang, lalu mengirim ringkasan ke WhatsApp admin.

## Jalankan lokal

```bash
npm install
npm run dev
```

Buka alamat yang muncul (umumnya `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Deploy
- **Vercel:** Import repository, Framework Preset `Vite`, Build Command `npm run build`, Output Directory `dist`.
- **Netlify:** Import repository; konfigurasi build sudah ada di `netlify.toml`.

## Konfigurasi sebelum live
Edit `src/data/config.ts`:
- `whatsappNumber`: isi nomor admin format internasional tanpa `+` (contoh `62812...`).
- `minimumOrder`: minimal jumlah cup.
- `businessName`: nama toko.

## Data outlet & harga
Data outlet berada di `src/data/outlets.ts`. Daftar awal memakai alamat dan jam operasional yang ditemukan pada direktori outlet publik; tetap konfirmasi ke admin/brand sebelum transaksi live. Koordinat outlet merupakan titik peta perkiraan yang dapat diperbaiki dari tautan Maps.

Menu Fore menggunakan harga yang dipublikasikan di halaman menu resmi Fore. Harga Kopi Kenangan memakai daftar harga publik sebagai referensi. Harga aplikasi/kanal delivery dan harga gerai dapat berbeda; harga ini bukan jaminan transaksi di kasir. Tidak ada diskon promo palsu yang ditambahkan.

Foto produk memakai foto ilustratif dari Unsplash Source URLs, bukan foto resmi atau foto yang diklaim diambil dari masing-masing cabang. Foto outlet memakai visual suasana coffee shop ilustratif. Ganti dengan foto cabang yang disetujui pemilik/brand sebelum dipublikasikan sebagai foto outlet asli.

## Catatan
- GPS hanya berjalan setelah izin browser diberikan dan situs dibuka melalui HTTPS atau localhost.
- Status jam buka dihitung dari jam operasional statis, bukan feed stok/status live dari brand.
- Pemesanan tetap manual melalui WhatsApp; tidak ada pembayaran online.
- AuraaStore bukan situs resmi Kopi Kenangan maupun Fore Coffee.

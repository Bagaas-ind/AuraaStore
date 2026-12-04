# AuraaStore

**Your Favorite Coffee, Just a Tap Away.**

AuraaStore adalah aplikasi web **mobile-first** untuk menjelajahi katalog minuman dan makanan, menemukan outlet, lalu mengirim permintaan pemesanan kepada admin melalui WhatsApp. Aplikasi ini juga menyediakan alur permintaan tiket bioskop.

> AuraaStore merupakan layanan pemesanan independen, bukan aplikasi resmi Kopi Kenangan, Fore Coffee, TOMORO Coffee, Cinema XXI, CGV, maupun Cinepolis.

---

## Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Layanan dan Brand](#layanan-dan-brand)
- [Fitur](#fitur)
- [Alur Pemesanan](#alur-pemesanan)
- [Wilayah Target](#wilayah-target)
- [Teknologi](#teknologi)
- [Menjalankan Secara Lokal](#menjalankan-secara-lokal)
- [Konfigurasi](#konfigurasi)
- [Data dan Batasan](#data-dan-batasan)
- [Build dan Deployment](#build-dan-deployment)
- [Status Proyek](#status-proyek)

## Tentang Proyek

AuraaStore menyederhanakan proses pencarian outlet dan pengiriman pesanan. Pengunjung dapat memilih brand, mencari outlet, melihat katalog, menyesuaikan produk, dan menyusun keranjang sebelum menghubungi admin.

Website berperan sebagai **katalog dan sarana pengajuan pesanan**. Admin tetap memeriksa ketersediaan produk, harga aktual, total pembayaran, serta proses pemesanan secara manual.

## Layanan dan Brand

### Pesan Minuman / Makanan
- Kopi Kenangan
- Fore Coffee
- TOMORO Coffee

### Tiket Bioskop
- Cinema XXI
- CGV
- Cinepolis

Ketersediaan menu, outlet, jadwal, kursi, dan layanan dapat berbeda. Permintaan tetap perlu dikonfirmasi oleh admin.

## Fitur

- **Intro screen** dengan animasi suasana langit.
- **Pilihan layanan** untuk katalog kopi/makanan dan permintaan tiket bioskop.
- **Pilihan brand dan outlet** berdasarkan data yang tersedia di aplikasi.
- **Pencarian outlet** berdasarkan nama atau alamat serta filter wilayah.
- **Deteksi lokasi GPS** melalui browser, dengan pilihan manual jika izin lokasi ditolak atau tidak tersedia.
- **Perhitungan jarak** outlet menggunakan koordinat yang tercantum pada data.
- **Detail outlet** dengan tautan pencarian lokasi pada peta.
- **Katalog per brand** dengan kategori, deskripsi, gambar, dan harga referensi.
- **Kustomisasi produk** seperti ukuran, suhu, tingkat gula, es, dan catatan.
- **Keranjang** dengan penyimpanan LocalStorage.
- **Validasi pesanan** termasuk batas minimum pesanan dan waktu pemesanan berdasarkan jam outlet yang dicatat.
- **Checkout WhatsApp** dengan ringkasan pesanan.
- **Form permintaan tiket bioskop** yang mengirim detail permintaan ke admin melalui WhatsApp.
- **Light mode dan dark mode** dengan preferensi tema tersimpan.
- **Layout responsif** untuk perangkat mobile dan desktop.

## Alur Pemesanan

### Minuman / Makanan

1. Pengunjung membuka AuraaStore.
2. Pengunjung memilih layanan minuman/makanan.
3. Pengunjung memilih Kopi Kenangan, Fore Coffee, atau TOMORO Coffee.
4. Pengunjung mengaktifkan GPS atau mencari outlet secara manual.
5. Pengunjung memilih outlet dan membuka katalognya.
6. Pengunjung memilih produk, variasi, dan jumlah.
7. Produk dimasukkan ke keranjang.
8. Pengunjung mengisi nama serta metode pengambilan (pickup atau ojol).
9. Website menyusun ringkasan pesanan.
10. Pengunjung mengirim permintaan melalui WhatsApp.
11. Admin memeriksa stok, harga, dan ketersediaan, kemudian mengonfirmasi total akhir serta pembayaran.

### Tiket Bioskop

1. Pengunjung memilih layanan tiket bioskop.
2. Pengunjung mengisi jaringan bioskop, lokasi, film, tanggal, jadwal, kursi, dan jumlah tiket.
3. Website menyusun detail permintaan.
4. Pengunjung mengirim permintaan kepada admin melalui WhatsApp.
5. Admin memeriksa jadwal, kursi, promo, dan harga akhir sebelum konfirmasi.

**Catatan:** Mengirim pesan WhatsApp tidak berarti pesanan atau tiket telah berhasil dipesan. Konfirmasi admin tetap diperlukan.

## Wilayah Target

Fokus pengembangan layanan outlet adalah **Tangerang Raya**, mencakup:

- **Kabupaten Tangerang:** Citra Raya, Cikupa, Pasar Kemis, Balaraja, Tigaraksa, Curug, Kelapa Dua, Rajeg, Cisauk, dan Pagedangan.
- **Kota Tangerang:** Karawaci, Ciledug, Cipondoh, Tangerang, dan wilayah lain sesuai ketersediaan data.
- **Kota Tangerang Selatan:** BSD City, Serpong, Pamulang, Ciputat, Pondok Aren, dan wilayah sekitarnya.

Daftar tersebut merupakan cakupan target pencarian, bukan jaminan bahwa setiap brand memiliki outlet di seluruh wilayah. Outlet yang tampil mengikuti data yang tersedia di aplikasi.

## Teknologi

- **React 18**
- **TypeScript**
- **Vite**
- **Lucide React**
- **CSS** untuk styling dan tema
- **Browser Geolocation API**
- **LocalStorage** untuk preferensi tema dan keranjang
- **WhatsApp Click to Chat** untuk pengiriman ringkasan pesanan
- **OpenStreetMap static map preview** untuk visual lokasi berbasis koordinat

## Menjalankan Secara Lokal

### Persyaratan

- Node.js
- npm

Periksa instalasi:

```bash
node -v
npm -v
```

### Instalasi

Clone repository:

```bash
git clone https://github.com/Bagaas-ind/AuraaStore.git
cd AuraaStore
```

Pasang dependency:

```bash
npm install
```

Jalankan development server:

```bash
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal (umumnya `http://localhost:5173`).

## Konfigurasi

Pengaturan bisnis berada di:

`src/data/config.ts`

Contoh:

```ts
export const STORE_CONFIG = {
  businessName: 'AuraaStore',
  whatsappNumber: '',
  whatsappChannelUrl: '',
  minimumOrder: 2,
  closingBufferMinutes: 30,
  timezone: 'Asia/Jakarta',
}
```

| Pengaturan | Keterangan |
| --- | --- |
| `businessName` | Nama layanan yang digunakan pada pesan WhatsApp. |
| `whatsappNumber` | Nomor WhatsApp admin dengan format internasional tanpa tanda `+`, misalnya `62812xxxxxxxx`. Biarkan kosong sampai nomor admin tersedia. |
| `whatsappChannelUrl` | Tautan saluran WhatsApp jika digunakan. |
| `minimumOrder` | Jumlah minimum item dalam satu pesanan. Nilai awal: 2. |
| `closingBufferMinutes` | Batas waktu pemesanan sebelum outlet tutup. Nilai awal: 30 menit. |
| `timezone` | Zona waktu operasional. |

Jika `whatsappNumber` masih kosong, checkout akan menampilkan pemberitahuan dan tidak membuka percakapan WhatsApp.

## Data dan Batasan

Data aplikasi dikelola di:

- `src/data/outlets.ts` — daftar outlet, alamat, koordinat, jam operasional, dan informasi peta.
- `src/data/menus.ts` — katalog produk, kategori, harga referensi, gambar, dan sumber menu.
- `src/data/config.ts` — konfigurasi layanan.

Hal-hal yang perlu diperhatikan sebelum penggunaan publik:

1. **Outlet:** data yang tersedia merupakan daftar awal. Periksa kembali nama, alamat, keberadaan gerai, koordinat, dan jam operasional kepada sumber resmi atau admin sebelum menerima pesanan.
2. **Cakupan wilayah:** wilayah target tidak berarti seluruh kecamatan sudah memiliki outlet terdaftar. Outlet yang belum tersedia atau belum diverifikasi tidak boleh dianggap tersedia.
3. **Koordinat dan jarak:** jarak hanya dapat dihitung untuk outlet yang memiliki koordinat. Hasil perhitungan bergantung pada ketepatan koordinat sumber.
4. **Jam operasional:** status buka/tutup dihitung dari jam statis dalam data aplikasi, bukan status operasional atau stok secara real-time.
5. **Harga dan menu:** harga dapat berbeda menurut outlet, kanal pemesanan, ukuran, dan periode promo. Harga di katalog adalah referensi dan wajib dikonfirmasi admin.
6. **Gambar:** sebagian gambar produk bersifat ilustratif dari Unsplash, bukan foto resmi produk. Visual peta bukan foto fasad outlet.
7. **Stok dan pembayaran:** aplikasi tidak terhubung ke inventori, kasir, atau payment gateway brand. Pengecekan stok, harga final, pembayaran, dan pemesanan dilakukan manual oleh admin.
8. **GPS:** akses lokasi memerlukan izin pengguna dan umumnya hanya tersedia pada HTTPS atau localhost.
9. **WhatsApp:** checkout membutuhkan nomor admin yang valid dan telah diatur di konfigurasi.

## Build dan Preview Production

Buat build:

```bash
npm run build
```

Jalankan preview hasil build:

```bash
npm run preview
```

Hasil build Vite berada di direktori `dist/`.

## Deployment

### Vercel

1. Import repository `Bagaas-ind/AuraaStore` ke Vercel.
2. Pilih framework preset **Vite**.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Deploy.

### Netlify

Import repository ke Netlify. Konfigurasi build dapat menggunakan:

- Build command: `npm run build`
- Publish directory: `dist`

Periksa juga konfigurasi yang tersedia pada `netlify.toml`.

## Status Proyek

AuraaStore merupakan proyek yang sedang dikembangkan. Fitur yang tercantum menjelaskan alur dan implementasi pada source code, tetapi bukan jaminan integrasi real-time dengan brand atau outlet.

Sebelum dipakai untuk transaksi nyata, lakukan pengujian menyeluruh dan verifikasi data outlet, menu, harga, gambar, jam operasional, serta nomor WhatsApp admin.

---

Dikembangkan oleh **[Bagaas-ind](https://github.com/Bagaas-ind)**.

# JasDor Template

**Open-source website template untuk bisnis jasa order di Indonesia.**

JasDor adalah fondasi website pemesanan yang dapat dikustomisasi untuk bisnis dengan katalog produk, banyak outlet, pemilihan lokasi, keranjang, dan pengajuan pesanan melalui WhatsApp.

> Proyek ini adalah template independen. Bukan platform resmi, bukan layanan transaksi otomatis, dan tidak berafiliasi dengan brand pihak ketiga yang mungkin digunakan sebagai data demonstrasi.

## Tujuan

Menyediakan source code awal agar developer dapat membangun website jasa order untuk kedai, toko, bisnis makanan-minuman, layanan lokal, dan usaha lain yang membutuhkan katalog serta alur pemesanan.

## Fitur yang tersedia pada basis kode saat ini

- Antarmuka mobile-first dan responsif.
- Pilihan layanan, brand, dan outlet.
- Pencarian outlet berdasarkan nama/alamat dan filter wilayah.
- Deteksi lokasi browser serta pengurutan jarak berdasarkan koordinat.
- Katalog produk, kategori, pencarian, dan detail variasi produk.
- Keranjang dengan penyimpanan LocalStorage.
- Form pemesanan pickup atau pengiriman.
- Ringkasan pesanan melalui WhatsApp.
- Alur permintaan tiket bioskop sebagai contoh layanan tambahan.
- Tema terang dan gelap.
- Peta dan tautan navigasi outlet.

**Catatan status:** basis kode ini berasal dari prototipe katalog kopi dan permintaan tiket. Tidak semua bagian sudah menjadi modul universal atau panel admin. Data demo dan alur bisnis perlu disesuaikan sebelum digunakan untuk bisnis lain.

## Tech Stack

- React 18
- TypeScript
- Vite
- Lucide React
- CSS
- Browser Geolocation API
- LocalStorage
- WhatsApp Click to Chat

## Menjalankan proyek

Persyaratan: Node.js dan npm.

```bash
git clone https://github.com/Bagaas-ind/Jasdor-Template.git
cd Jasdor-Template
npm install
npm run dev
```

Vite akan menampilkan alamat development server di terminal.

Build production:

```bash
npm run build
npm run preview
```

## Konfigurasi bisnis

Konfigurasi dasar tersedia di `src/data/config.ts`:

```ts
export const STORE_CONFIG = {
  businessName: 'Nama Bisnis',
  whatsappNumber: '62812xxxxxxxx',
  whatsappChannelUrl: '',
  minimumOrder: 2,
  closingBufferMinutes: 30,
  timezone: 'Asia/Jakarta',
}
```

Ganti nomor WhatsApp dengan nomor admin yang benar dalam format internasional tanpa tanda `+`. Jangan gunakan nomor contoh untuk menerima pesanan nyata.

## Mengubah data katalog dan outlet

- `src/data/config.ts` — identitas dan pengaturan dasar bisnis.
- `src/data/outlets.ts` — brand, outlet, alamat, koordinat, dan jam operasional.
- `src/data/menus.ts` — katalog, kategori, harga, deskripsi, dan gambar.
- `src/App.tsx` — alur antarmuka dan interaksi utama.
- `src/style.css` — tampilan, layout, dan tema.

Pastikan semua nama outlet, alamat, koordinat, harga, jam operasional, foto, dan ketersediaan telah diverifikasi sebelum dipublikasikan. Data statis bukan data real-time.

## Alur pemesanan

1. Pengunjung memilih layanan atau brand.
2. Pengunjung memilih wilayah dan outlet, atau mengizinkan akses lokasi.
3. Pengunjung memilih produk dan variasinya.
4. Produk dimasukkan ke keranjang.
5. Pengunjung mengisi identitas dan metode pengambilan/pengiriman.
6. Website menyusun ringkasan pesanan.
7. Pengunjung mengirim permintaan melalui WhatsApp.
8. Admin memeriksa ketersediaan, harga akhir, ongkir, dan pembayaran secara manual.

Mengirim pesan WhatsApp bukan bukti bahwa pesanan telah diterima atau dibayar. Template ini tidak menyediakan integrasi inventori atau payment gateway secara bawaan.

## Model harga, voucher, dan keuntungan

JasDor memisahkan **harga modal**, **diskon voucher**, **biaya voucher**, **biaya layanan**, **harga jual**, dan **keuntungan**. Perhitungan domain tersedia di `src/domain/pricing.ts`.

Rumus dasar:

```text
Modal bersih = harga modal - diskon voucher + biaya voucher + biaya layanan
Keuntungan   = harga jual - modal bersih
```

Harga dapat diatur per kombinasi outlet, produk, dan variasi. Margin dapat berupa nominal tetap atau persentase. Jika harga modal belum diketahui, sistem tidak boleh mengarang angka keuntungan.

Dokumentasi:
- [Pricing Engine](docs/PRICING-ENGINE.md)
- [Supplier Provider Integration](docs/PROVIDER-INTEGRATION.md)
- [Provider API Access Request (Flappyyu / provider lain)](docs/PROVIDER-ACCESS-REQUEST.md)

**Batasan saat ini:** repository masih berupa frontend Vite dengan katalog statis dan checkout WhatsApp. Modul pricing adalah fondasi perhitungan, belum terhubung ke database/backend, dashboard admin, atau API supplier. Belum ada sinkronisasi harga real-time. Harga katalog saat ini tetap harus dianggap estimasi sampai diverifikasi admin.

Untuk sinkronisasi otomatis diperlukan backend tepercaya, database, autentikasi admin, audit log, dan API supplier resmi/berizin. Jangan menyimpan API key di frontend atau variabel `VITE_*`.

## Deployment

Dapat di-deploy ke layanan hosting statis yang mendukung Vite, misalnya Vercel atau Netlify.

- Build command: `npm run build`
- Output directory: `dist`

## Roadmap pengembangan

- [ ] Memisahkan konfigurasi bisnis dari komponen UI.
- [ ] Menyediakan sistem kategori layanan dan brand yang benar-benar dinamis.
- [ ] Membuat panel admin untuk katalog, outlet, harga, dan pesanan.
- [ ] Menambahkan validasi data outlet dan status operasional.
- [ ] Menambahkan dokumentasi konfigurasi untuk berbagai jenis bisnis.
- [ ] Menyediakan contoh konfigurasi selain bisnis kopi.
- [ ] Menambahkan pengujian otomatis untuk alur keranjang dan checkout.

Roadmap bukan klaim bahwa fitur tersebut sudah tersedia.

## Kontribusi

Pull request dan issue dipersilakan. Jelaskan perubahan, langkah pengujian, dan sertakan screenshot jika mengubah tampilan.

## Lisensi

Lisensi proyek perlu ditetapkan sebelum penggunaan ulang atau distribusi. Sampai file lisensi tersedia, jangan menganggap repository ini telah memberikan izin penggunaan ulang tanpa batas.

---

Dikembangkan oleh [Bagaas-ind](https://github.com/Bagaas-ind).

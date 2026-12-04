# Panduan Kustomisasi JasDor

Panduan ini menjelaskan cara mengganti data demo menjadi data bisnis milikmu. JasDor saat ini memakai data statis di frontend.

## Checklist sebelum dipublikasikan

- [ ] Ganti nama bisnis dan nomor WhatsApp.
- [ ] Ganti daftar brand/layanan dan wilayah.
- [ ] Verifikasi alamat, koordinat, jam buka, dan status setiap outlet.
- [ ] Ganti katalog, varian, gambar, dan harga dengan data yang benar.
- [ ] Hapus konten demo yang tidak digunakan.
- [ ] Uji layout pada layar ponsel dan desktop.
- [ ] Uji pencarian outlet, pemilihan outlet, variasi produk, keranjang, dan checkout.
- [ ] Pastikan pesan WhatsApp terkirim ke nomor bisnis yang benar.
- [ ] Jelaskan kepada pelanggan bahwa harga/stok masih perlu konfirmasi jika belum memakai integrasi backend.

## File yang perlu diedit

| File | Tanggung jawab |
|---|---|
| `src/data/config.ts` | Nama bisnis, WhatsApp, minimum order, buffer tutup |
| `src/data/outlets.ts` | Tipe brand/wilayah dan daftar outlet |
| `src/data/menus.ts` | Produk, kategori, harga, gambar |
| `src/App.tsx` | Alur halaman dan interaksi |
| `src/style.css` | Desain visual, responsive, dark mode |

## Mengganti nomor WhatsApp

Gunakan format internasional tanpa tanda plus, spasi, atau strip. Contoh format: `62812...`. Jangan commit nomor pribadi jika repository akan dipakai sebagai template publik; gunakan placeholder sampai pemilik bisnis mengatur nomor sendiri.

## Data outlet

Setiap outlet menggunakan identitas unik (`id`), brand, region, nama, alamat, jam buka/tutup, map query, dan gambar. Koordinat diperlukan untuk perhitungan jarak. Data tanpa koordinat tetap dapat dicari secara manual, tetapi tidak dapat diberi jarak GPS.

Jangan menyalin titik koordinat dari outlet yang berbeda. Jangan mengklaim jam operasional atau status buka sebagai real-time karena data saat ini disimpan statis.

## Data produk dan harga

Harga katalog saat ini disimpan sebagai angka rupiah di `src/data/menus.ts`. Pastikan setiap harga diberi sumber dan tanggal verifikasi di proses pengelolaan data bisnismu. Harga satu brand dapat berbeda antar-outlet, ukuran, promosi, dan waktu. Model katalog statis belum cukup untuk menjamin harga final.

## Integrasi WhatsApp

Checkout membangun pesan teks dari keranjang dan membuka WhatsApp melalui Click to Chat. Admin masih harus memeriksa ketersediaan, total akhir, dan pembayaran. Website tidak mengetahui apakah pesan benar-benar dikirim atau dibaca.

## Batasan keamanan

Jangan menaruh API key, token provider, secret payment gateway, atau kredensial admin di source frontend. Integrasi produksi memerlukan backend, validasi server-side, autentikasi, dan penyimpanan secret di environment server.

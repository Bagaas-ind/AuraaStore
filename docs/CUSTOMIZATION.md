# Panduan Kustomisasi JasDor

JasDor memakai data statis di frontend. Ikuti checklist sebelum memakai template untuk bisnis sungguhan.

## Checklist publikasi
- [ ] Ganti nama bisnis dan nomor WhatsApp.
- [ ] Ganti layanan/brand dan wilayah.
- [ ] Verifikasi alamat, koordinat, jam operasional, dan status outlet.
- [ ] Ganti katalog, varian, gambar, dan harga.
- [ ] Hapus konten demo yang tidak digunakan.
- [ ] Uji mobile dan desktop, outlet, variasi produk, keranjang, dan checkout.
- [ ] Pastikan WhatsApp menuju nomor bisnis yang benar.
- [ ] Beri tahu pelanggan harga/stok perlu konfirmasi jika belum memakai backend/provider.

## File utama

| File | Fungsi |
|---|---|
| `src/data/config.ts` | Nama bisnis, WhatsApp, minimum order, kategori menu, metode pickup, jaringan bioskop, dan storage keys |
| `src/data/outlets.ts` | Tipe brand/wilayah dan daftar outlet; brand dapat ditambahkan tanpa mengedit daftar pilihan di UI |
| `src/data/menus.ts` | Produk, kategori, harga, gambar |
| `src/App.tsx` | Halaman dan interaksi |
| `src/style.css` | Tampilan dan responsive |
| `src/domain/pricing.ts` | Perhitungan harga |

## Brand, outlet, dan lokasi

Tambahkan brand dengan menambahkan outlet di `src/data/outlets.ts` dan produk terkait di `src/data/menus.ts`. UI membaca daftar brand dari dua dataset tersebut; tidak perlu mengubah daftar brand hard-coded. Untuk brand yang tidak memiliki `sourceUrl`, tautan sumber katalog tidak ditampilkan.


Setiap outlet memerlukan ID unik, brand, region, nama, alamat, jam buka/tutup, map query, dan gambar. Koordinat diperlukan untuk hitung jarak GPS. Outlet tanpa koordinat tetap bisa dipilih manual tetapi tidak memperoleh jarak GPS. Jam pada dataset adalah informasi referensi. UI tidak mengklaim outlet sedang buka secara real-time; admin wajib mengonfirmasi jam dan ketersediaan saat menerima pesanan.

## Katalog dan harga
Harga disimpan sebagai angka rupiah di `src/data/menus.ts`. Verifikasi harga, varian, dan ketersediaan untuk outlet terkait. Harga dapat berubah antar-outlet, promosi, ukuran, dan waktu.

## WhatsApp checkout
Website menyusun pesan dari keranjang dan membuka WhatsApp Click to Chat. Admin memeriksa stok, harga akhir, dan ongkir, lalu mengirim instruksi pembayaran melalui chat. Pelanggan dapat membayar dengan metode yang disepakati langsung dengan admin (transfer bank, QRIS, e-wallet, atau tunai jika tersedia). Website tidak memproses pembayaran dan tidak mengetahui apakah pesan dibaca atau order diproses.

## Keamanan
Jangan menaruh API key, token provider, atau kredensial admin di frontend. Jika kelak menambah akun, database, atau sinkronisasi supplier, gunakan backend, validasi server-side, autentikasi, dan penyimpanan secret di environment server. Pembayaran manual via WhatsApp tidak memerlukan payment gateway.

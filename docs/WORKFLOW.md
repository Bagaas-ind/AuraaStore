# Workflow Operasional JasDor

Dokumen ini menjelaskan alur yang benar-benar didukung oleh starter saat ini. Mode default adalah **manual-assisted ordering**: pelanggan mengirim permintaan melalui WhatsApp, lalu admin memverifikasi dan menyelesaikan transaksi di luar aplikasi.

## 1. Alur pelanggan

1. Buka halaman JasDor dan pilih layanan minuman/makanan atau tiket bioskop.
2. Pilih brand, lalu pilih wilayah atau cari nama outlet.
3. Jika mengizinkan GPS, outlet yang memiliki koordinat dapat diurutkan berdasarkan jarak. GPS bukan syarat untuk memakai katalog.
4. Buka detail outlet dan periksa alamat serta tautan peta.
5. Pilih menu, opsi ukuran/suhu/gula/es, jumlah, dan catatan.
6. Buka keranjang; periksa outlet, item, jumlah, dan estimasi subtotal.
7. Isi nama dan metode pickup/delivery. Untuk delivery, isi alamat lengkap.
8. Kirim ringkasan ke WhatsApp admin. Pengiriman pesan belum berarti order diterima.

## 2. Alur admin setelah menerima WhatsApp

1. Balas pelanggan dan pastikan outlet masih melayani pesanan.
2. Konfirmasi ulang harga aktual, variasi, stok, jam operasional, dan biaya delivery.
3. Sampaikan total final dan metode pembayaran yang disepakati (transfer bank, QRIS, e-wallet, atau tunai sesuai kebijakan usaha).
4. Tunggu bukti pembayaran jika pembayaran dilakukan di muka. Jangan mengandalkan subtotal demo.
5. Teruskan pesanan ke outlet/provider melalui kanal resmi yang memang tersedia bagi admin.
6. Beri kabar kepada pelanggan saat pesanan diterima, diproses, siap diambil, atau selesai.
7. Jika outlet menolak atau stok habis, tawarkan alternatif dan minta persetujuan pelanggan sebelum mengubah pesanan.

## 3. Mengoperasikan tanpa API outlet

Tidak perlu API resmi untuk menjalankan demo/manual workflow ini.

- Tambahkan data outlet yang sudah diverifikasi ke `src/data/outlets.ts`.
- `region` boleh berupa nama provinsi, kota/kabupaten, kecamatan, atau label wilayah yang kamu pilih. Filter dibuat dari nilai `region` yang benar-benar ada di dataset.
- Isi `lat` dan `lng` hanya jika koordinat sudah diperiksa. Tanpa koordinat, outlet tetap bisa dicari secara manual.
- Isi `mapQuery` dengan nama outlet dan alamat yang cukup spesifik.
- Jangan menebak jam operasional. Jika belum diverifikasi, jangan menjanjikan outlet sedang buka.
- Gunakan `note` untuk mencatat sumber data dan tanggal pengecekan.
- Perbarui harga menu hanya setelah mengecek sumber yang relevan. Harga katalog starter adalah simulasi sampai dikonfirmasi.

## 4. Batasan yang harus disampaikan ke pelanggan

- Dataset outlet yang disertakan adalah contoh terbatas, bukan seluruh outlet Indonesia.
- Katalog dan harga adalah data contoh/estimasi, bukan feed resmi real-time.
- GPS menghitung jarak dari koordinat yang tersedia; GPS tidak mencari outlet brand di luar dataset.
- Peta dan tautan eksternal membantu navigasi, bukan bukti outlet masih beroperasi.
- WhatsApp hanya mengirim permintaan; belum ada sinkronisasi POS, pembayaran, stok, status order, atau pemrosesan otomatis.
- Data bioskop, jadwal, kursi, dan harga tiket harus dikonfirmasi admin.

## 5. Checklist sebelum dipublikasikan untuk bisnis nyata

- [ ] Ganti nama bisnis dan nomor WhatsApp di `src/data/config.ts`.
- [ ] Hapus atau verifikasi ulang seluruh outlet contoh.
- [ ] Verifikasi harga, gambar, deskripsi, variasi, dan kategori menu.
- [ ] Periksa alamat, koordinat, jam buka, dan tautan peta.
- [ ] Uji alur pickup dan delivery dari ponsel.
- [ ] Uji pesan WhatsApp ke nomor admin yang benar.
- [ ] Siapkan kebijakan privasi, syarat layanan, refund, dan penanganan data pelanggan.
- [ ] Jangan meminta pelanggan membayar sebelum admin mengonfirmasi ketersediaan, total final, dan instruksi pembayaran.

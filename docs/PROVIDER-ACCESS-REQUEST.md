# Permintaan Akses Integrasi Provider JasDor

Dokumen ini dipakai untuk meminta informasi teknis dari penyedia jasa order (misalnya Flappyyu) atau developer yang mengelola integrasi pada website referensi.

> Status: belum ada bukti bahwa Flappyyu menyediakan API publik atau akses partner untuk integrasi ke aplikasi eksternal. Dokumen publik yang tersedia menjelaskan alur penggunaan platform, bukan spesifikasi API. Jangan menganggap integrasi tersedia sebelum pihak provider mengonfirmasi secara tertulis.

## Pesan yang bisa dikirim

Halo, saya sedang mengembangkan website JasDor sendiri dan ingin menghubungkan sistem pemesanan kami dengan layanan provider yang Anda gunakan.

Apakah tersedia API resmi, dokumentasi integrasi partner, atau mekanisme integrasi yang diizinkan untuk website eksternal?

Kebutuhan integrasi kami:
1. Mengambil daftar brand, outlet, menu, varian, add-on, dan harga terkini.
2. Mendapatkan harga modal aktual untuk kombinasi outlet + produk + varian.
3. Mendapatkan rincian voucher: diskon aktual, biaya voucher, syarat pemakaian, dan masa berlaku penawaran.
4. Mengecek ketersediaan produk/outlet sebelum checkout.
5. Membuat pesanan secara otomatis setelah pelanggan menyetujui harga dan pembayaran berhasil.
6. Mendapatkan status pesanan, nomor pickup/kode booking, invoice, serta informasi pembatalan/refund.
7. Menerima webhook perubahan status pesanan dan pembayaran.

Mohon informasikan:
- Link dokumentasi API resmi dan versi API.
- Apakah integrasi pihak ketiga diperbolehkan untuk akun kami.
- Cara memperoleh akun partner/sandbox dan kredensial uji.
- Endpoint untuk katalog, outlet, quote harga, voucher, create order, status order, cancel/refund.
- Format autentikasi, rate limit, signature webhook, dan IP allowlist (jika ada).
- Biaya integrasi, biaya transaksi, batas penggunaan, serta ketentuan komersial.
- Apakah harga/quote memiliki masa berlaku dan apakah order dapat dibuat atas nama toko kami.
- Apakah ada contoh request/response atau SDK.

Kami tidak meminta akses tidak resmi ke aplikasi internal maupun endpoint privat. Kami hanya akan menggunakan integrasi yang didokumentasikan dan diizinkan provider.

Terima kasih.

## Bukti minimum sebelum implementasi

Jangan mulai menghubungkan sistem produksi sebelum tersedia:

- [ ] Konfirmasi tertulis bahwa integrasi eksternal diizinkan.
- [ ] Dokumentasi endpoint dan skema request/response.
- [ ] Kredensial sandbox/test.
- [ ] Contoh quote harga lengkap dengan voucher dan biaya.
- [ ] Contoh create-order dan response nomor pesanan.
- [ ] Dokumentasi status order, webhook, signature, dan retry.
- [ ] Aturan pembatalan, refund, timeout, dan idempotency.
- [ ] Kontak support teknis provider.

## Pemetaan data yang dibutuhkan JasDor

| Data provider | Penyimpanan/field JasDor |
|---|---|
| Brand identifier | `brandId` |
| Outlet identifier | `outletId` |
| Product identifier | `productId` |
| Variant/add-on identifiers | `variantIds` |
| Harga modal aktual | `costPrice` |
| Diskon voucher aktual | `voucherDiscount` |
| Biaya voucher | `voucherFee` |
| Biaya layanan provider | `serviceFee` |
| Ketersediaan | `available` |
| ID quote provider | `providerReference` |
| Waktu quote dan kedaluwarsa | `quotedAt`, `expiresAt` |
| ID pesanan provider | `providerOrderId` |
| Status dan nomor pickup | `status`, `pickupCode` |

Nama field di atas adalah model internal JasDor, bukan klaim nama field API provider.

## Keputusan implementasi

- Jika provider memberi API resmi: implementasikan adapter di backend, simpan kredensial sebagai secret server, verifikasi webhook, dan buat order idempotent.
- Jika provider hanya menyediakan dashboard/website tanpa API eksternal: jangan mengotomatisasi akun melalui endpoint privat. Gunakan platform provider secara langsung atau minta jalur integrasi resmi.
- Jika provider tidak menyediakan integrasi otomatis: website JasDor hanya dapat mengirim permintaan order dan meminta admin memprosesnya. Jangan menyebutnya sinkronisasi otomatis.

export const STORE_CONFIG = {
  businessName: 'JasDor Demo',
  whatsappNumber: '', // Nomor admin format internasional tanpa +, contoh 62812xxxxxxxx.
  whatsappChannelUrl: '', // Opsional: tautan kanal WhatsApp bisnis.
  minimumOrder: 1,
} as const

/** Pilihan UI yang dapat dikustomisasi tanpa mengedit komponen React. */
export const APP_OPTIONS = {
  menuCategories: ['Semua', 'Best Seller', 'Kopi', 'Non-Kopi', 'Makanan'],
  pickupMethods: ['Ambil sendiri di kasir', 'Dikirim ojol'],
  cinemaNetworks: ['Cinema XXI', 'CGV', 'Cinepolis'],
  cartStorageKey: 'jasdor-cart',
  selectedOutletStorageKey: 'jasdor-selected-outlet',
  themeStorageKey: 'jasdor-theme',
  introDurationMs: 2000,
} as const

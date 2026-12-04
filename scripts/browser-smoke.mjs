import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:4173'
const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 })
const errors = []
page.on('pageerror', error => errors.push(error.message))
try {
  let ready = false
  for (let i = 0; i < 30; i++) {
    try { const response = await fetch(baseURL); if (response.ok) { ready = true; break } } catch {}
    await new Promise(resolve => setTimeout(resolve, 1000))
  }
  assert.ok(ready, 'Vite preview did not become available')
  await page.goto(baseURL, { waitUntil: 'domcontentloaded' })
  await page.getByRole('heading', { name: /Selamat datang di/ }).waitFor({ timeout: 15000 })
  await page.waitForTimeout(2100)
  await mkdir('artifacts', { recursive: true })
  await page.screenshot({ path: 'artifacts/jasdor-mobile.png', fullPage: true })

  await page.locator('.outlet-card .select-outlet').first().click()
  await page.screenshot({ path: 'artifacts/jasdor-after-outlet-selection.png', fullPage: true })
  await page.locator('.selected-outlet-banner').waitFor({ state: 'visible', timeout: 15000 })
  await page.waitForTimeout(2700)
  await page.getByRole('heading', { name: /Menu di outlet pilihanmu/ }).waitFor({ timeout: 15000 })
  await page.getByRole('button', { name: /Tambah .* ke keranjang/ }).first().click()
  await page.getByRole('button', { name: /Tambah ke keranjang/ }).click()
  await page.reload()
  await page.getByRole('heading', { name: /Selamat datang di/ }).waitFor()
  await page.waitForTimeout(2100)
  await page.getByRole('button', { name: /Keranjang/ }).click()
  await page.getByRole('heading', { name: 'Keranjang' }).waitFor()
  const quantity = page.locator('.qty-control b')
  assert.equal(await quantity.textContent(), '1')
  await page.getByRole('button', { name: /Tambah jumlah/ }).click()
  assert.equal(await quantity.textContent(), '2')
  await page.getByRole('button', { name: /Kurangi/ }).click()
  assert.equal(await quantity.textContent(), '1')
  await page.getByPlaceholder('Masukkan nama kamu').fill('Pengujian Browser')
  await page.locator('select').selectOption('Dikirim ojol')
  await page.getByRole('button', { name: /Kirim pesanan ke WhatsApp/ }).click()
  await page.getByText(/Isi alamat pengiriman/).waitFor()
  await page.getByPlaceholder('Nama jalan, nomor rumah, patokan').fill('Alamat simulasi browser test')
  await page.getByRole('button', { name: /Kirim pesanan ke WhatsApp/ }).click()
  await page.getByText(/Atur nomor WhatsApp Admin yang valid/).waitFor()

  await page.locator('.bottom-nav').getByRole('button', { name: 'Outlet' }).click()
  await page.getByPlaceholder('Cari nama outlet, mall, SPBU, atau wilayah...').fill('Outlet-tidak-ada-12345')
  await page.getByRole('link', { name: /Cari outlet di Google Maps/ }).waitFor()

  await page.locator('.bottom-nav').getByRole('button', { name: 'Bioskop' }).click()
  await page.getByRole('heading', { name: /Mau nonton apa hari ini/ }).waitFor()
  await page.getByRole('button', { name: /Ganti tema/ }).click()
  assert.ok(await page.locator('.dark-mode').count(), 'dark theme toggle did not apply')
  await page.waitForTimeout(2700)
  await page.screenshot({ path: 'artifacts/jasdor-mobile-dark.png', fullPage: true })

  await page.locator('.bottom-nav').getByRole('button', { name: /Keranjang/ }).click()
  await page.getByRole('button', { name: /Kurangi/ }).click()
  await page.getByText('Keranjang masih kosong').waitFor()

  await page.evaluate(() => localStorage.setItem('jasdor-theme', 'light'))
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto(baseURL, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(2200)
  await page.screenshot({ path: 'artifacts/jasdor-desktop.png', fullPage: true })
  assert.deepEqual(errors, [], 'browser page errors detected')
  console.log('Browser smoke: home, outlet selection, menu customization, cart, WhatsApp validation, empty search, cinema, dark mode, and mobile/desktop screenshots passed.')
} finally {
  await browser.close()
}

# ChainlyMarketplace

Marketplace ekosistem Chainly — folder terpisah `chainlymarketplace/`, repo `chainlymarketplace-platform`.

**Demo live:** https://zmsg.my.id/chainlymarketplace/

## Fitur
- Katalog 24 produk, cari/filter kategori, detail produk, keranjang
- Checkout dua metode:
  - **Virtual Account ChainlyBank** — VA `8808…` khusus per pesanan, nominal + kode unik, kedaluwarsa 2 jam, tombol "Bayar di ChainlyBank" (deep link VA terisi), status berubah realtime (storage event + MQTT retained lintas perangkat)
  - **Saldo ChainlyPay** — tampil saldo, PIN, debit langsung; saldo kurang diarahkan isi dari ChainlyBank
- Lacak pesanan (Menunggu Pembayaran → Diproses → Dikirim → Selesai), batalkan pesanan melepas VA, VA kedaluwarsa otomatis
- Mode penjual: tayangkan produk, saldo penjual terkredit saat terbayar
- Dashboard grafik garis penjualan 7 hari + kategori
- **Satu akun ChainlySSO** dengan ChainlyBank & ChainlyPay (login sekali, nama/foto sinkron, logout di mana pun logout semua)
- ID/EN, responsif HP/desktop

## Arsitektur trio Chainly
- `chainlybank/` — bank: VA marketplace dibayar di sini, saldo bisa ditransfer ke ChainlyPay
- `chainlypay/` — dompet: saldo untuk bayar marketplace, bisa kembali ke bank
- `chainlymarketplace/` — belanja: checkout VA Bank / saldo Pay

Registry VA bersama: `chainly_va_registry_v1` (same-origin) + MQTT retained `chainlyva/v1/<hash>`.

## Jalankan lokal
```bash
npm test   # backend store tests
npm start  # http://localhost:4181
```

Demo: data contoh di localStorage browser, bukan transaksi nyata.

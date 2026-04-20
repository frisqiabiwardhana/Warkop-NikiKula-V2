# Warkop NikiKula (Warnik) - Official Website

Website statis premium untuk **Warkop NikiKula**, sebuah warung kopi tradisional bernuansa bambu yang cozy di Purwokerto.

## Tech Stack
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion (via `motion/react`)
- **Icons**: Lucide React
- **State Management**: React Context API + LocalStorage persistence

## Fitur Utama
- 📱 **Fully Responsive**: Nyaman dibuka di HP, Tablet, maupun Desktop.
- 🛍️ **Katalog Menu**: Filter kategori (Kopi, Non-Kopi, Cemilan, Makanan, Toping).
- 🛒 **Shopping Cart**: Kelola pesanan secara lokal dengan penyimpanan otomatis.
- 💬 **WhatsApp Integration**: Pesanan dikirim langsung ke admin via pesan WA yang rapi.
- 📍 **Maps & Sosmed**: Terhubung langsung dengan Google Maps dan Instagram resmi.

## Panduan Pengembang

### Mengganti Nomor WhatsApp
Buka file `src/components/CartModal.tsx` dan `src/components/Footer.tsx`, cari variabel `waNumber` atau link `wa.me`, lalu ganti dengan nomor admin:
```ts
const waNumber = '6289XXXXXXXXXX'; // Format internasional tanpa simbol +
```

### Menambah/Mengubah Menu
Semua data menu ada di `src/data/menuData.ts`. Anda bisa menambah object baru ke dalam array `menuData`:
```ts
{
  id: 'm1',
  name: 'Nama Menu',
  price: 15000,
  category: 'Niki Kopi',
  image: 'URL_FOTO_ANDA',
  description: 'Opsional deskripsi singkat.'
}
```

### Mengganti Foto Produk
Ganti property `image` pada file `menuData.ts` dengan URL gambar hasil upload (misal di Imgur, Cloudinary, atau simpan di folder `public/`).

## Cara Build & Deploy
1. Install dependensi: `npm install`
2. Jalankan development: `npm run dev`
3. Build website: `npm run build`
4. Hasil build ada di folder `dist/`.

### Deploy ke Vercel
1. Upload folder project ke GitHub.
2. Login ke Vercel dan pilih "Add New Project".
3. Import repo dari GitHub.
4. Vercel akan otomatis mendeteksi konfigurasi Vite. Klik **Deploy**.

---
*“Karena hidup penuh dengan warna — WARNIK ❤️”*

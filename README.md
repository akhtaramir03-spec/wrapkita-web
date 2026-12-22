# WRAPKITA — Website Kedai Wrap (HTML, CSS, JS + GitHub + Cloudflare + Neon)

Website rasmi **WRAPKITA**, kedai makanan berkonsepkan wrap bakar panas dengan menu:
- **Menu Wrap**: Wrap Ayam Panggang, Wrap Daging Perap, Wrap Ayam Campur Daging (pilihan saiz Regular/Jumbo & 4 jenis sos).
- **Add-On**: Kentang French Fries, Curly French Fries, Coleslaw Segar, Mashed Potato (Potato Smash).
- **Minuman Pelbagai Jenis**: Coca-Cola (Coke), Fanta, Sprite, 100Plus, Teh O Ais Limau, Milo Ais Kaw, Ice Lemon Tea & Air Mineral.
- **Ruang Pembayaran**: Touch 'n Go eWallet (TnG) & FPX Online Banking.

## Panduan Deployment (GitHub + Neon + Cloudflare Pages)

### 1. Sediakan Pangkalan Data Neon (PostgreSQL)
1. Daftar atau log masuk di [Neon](https://neon.tech) dan cipta projek baru.
2. Buka **SQL Editor** dalam Neon dan jalankan kandungan fail `schema.sql`.
3. Salin **Connection String** (`DATABASE_URL`).

### 2. Muat Naik ke GitHub
```bash
git init
git add .
git commit -m "Initial commit: WRAPKITA wrap shop website"
git branch -M main
git remote add origin https://github.com/USERNAME/wrapkita-web.git
git push -u origin main
```

### 3. Deploy ke Cloudflare Pages
1. Log masuk ke **Cloudflare Dashboard** -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
2. Pilih repositori GitHub `wrapkita-web`.
3. Tetapkan **Build command**: *(kosong)* dan **Build output directory**: `/`.
4. Di bahagian **Settings -> Environment Variables**, tambah `DATABASE_URL` dengan nilai dari Neon.
5. Klik **Save and Deploy**. Endpoint `/api/orders` dalam `functions/api/orders.js` akan terus menyimpan setiap pesanan ke Neon!

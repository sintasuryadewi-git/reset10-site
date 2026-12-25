# Reset 10 Hari — Pasar Anak Buah

Landing page untuk program 10 Days Detox (smoothie buah beku siap blender).

Vite + React + TypeScript, GSAP ScrollTrigger dan Lenis. Struktur dan gerak
diambil dari template **deep-end** (uberdesigner); warna, huruf dan tombolnya
milik Pasar Anak Buah — lihat `brand/style.json`.

```bash
npm install
npm run dev      # http://localhost:5629
npm run build    # tsc --noEmit && vite build  -> dist/
```

- `src/content.ts` — semua teks, angka dan slot gambar ada di sini
- `brand/style.json` — warna, huruf, skala tipografi dan catatan kontras
- `legacy/` — situs statis versi sebelumnya, tidak ikut ter-deploy

Ganti sebelum iklan jalan: `order.wa`, `order.price`, dan gambar QRIS.

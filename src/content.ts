// All site content lives here. Swap texts, numbers and images without touching components.
// Images: set `src` to a path in public/ (e.g. 'img/hero.webp') or a URL. Set it to null to render a flat colour block.
// Placeholder tones: 'green' | 'tea' | 'forest' | 'clay' | 'sand' | 'mint'

export type Tone = 'green' | 'tea' | 'forest' | 'clay' | 'sand' | 'mint';
export interface MediaItem {
  src: string | null;
  tone: Tone;
  alt: string;
  /** Optional muted loop played over `src` (the poster). */
  video?: string | null;
}
export interface Link { label: string; href: string }
export interface SessionRow {
  date: string;
  name: string;
  temp: string;
  /** How full the session is, 0–1 (1 = waitlist). */
  fill: number;
  action?: string;
  /** Water log only: swimmers that morning (replaces the button). */
  count?: number;
}
export interface SessionTab { id: string; label: string; rows: SessionRow[] }
export interface Person { name: string; quote: string; media: MediaItem }

/* ======================= GANTI SEBELUM IKLAN JALAN =======================
   1) order.wa — nomor admin, format 62...
   2) order.price — harga paket
   3) public/img/qris.png — ganti dengan gambar QRIS asli
   ====================================================================== */
export const order = {
  wa: '6285231954540',
  price: 300000,
  produk: 'Reset 10 Hari',
};

export const site: {
  name: string; wordmark: [string, string]; place: string; water: number; cta: Link; nav: Link[]; socials: string[];
} = {
  name: 'Pasar Anak Buah',
  wordmark: ['Pasar', 'Anak Buah'],
  place: 'Smoothie buah beku · real food',
  water: 10, // hari, shown in the rail and hero
  cta: { label: 'Pesan', href: '#contact' },
  nav: [
    { label: 'Sepuluh hari', href: '#sessions' },
    { label: 'Resepnya', href: '#regulars' },
    { label: 'Kenapa 10 hari', href: '#club' },
    { label: 'Semua bahannya', href: '#fifty' },
    { label: 'Pesan sekarang', href: '#contact' },
  ],
  socials: ['Instagram', 'WhatsApp', 'Panduan 10 hari'],
};

export const hero: { lines: string[]; scribble: string; media: MediaItem; next: { label: string; when: string } } = {
  lines: ['Sepuluh hari', 'satu reset'],
  scribble: 'tiga puluh detik tiap pagi',
  media: {
    src: 'video/03_tuang-gelas.jpg',
    video: 'video/03_tuang-gelas.mp4',
    tone: 'forest',
    alt: 'Smoothie dituang dari blender ke dalam gelas',
  },
  next: { label: 'Dikirim beku', when: 'ke seluruh Indonesia' },
};

export const manifesto: { text: string; pileTitle: string[]; photos: MediaItem[] } = {
  // Wrap words in *stars* to paint them in the accent colour.
  text:
    'Program sehat jarang gagal karena programnya. Gagalnya karena *ribet*, lalu berhenti di hari ketiga. Sepuluh pack buah beku, satu untuk tiap pagi: *gunting*, tuang, blender *tiga puluh detik*. Tidak ada mengupas, menimbang, atau *belanja* tiap hari.',
  pileTitle: ['Setiap.', 'Pagi.', 'Sepuluh hari.'],
  // Cards land on top of each other while the section is pinned — the ritual, in order.
  photos: [
    { src: 'video/04_freezer.jpg', tone: 'forest', alt: 'Tangan mengambil pack beku dari freezer' },
    { src: 'img/scene/02_pegang-pack.webp', tone: 'tea', alt: 'Pack berisi irisan buah beku' },
    { src: 'img/scene/03_gunting-pack.webp', tone: 'sand', alt: 'Pack digunting di atas blender' },
    { src: 'video/01_tuang.jpg', tone: 'green', alt: 'Buah beku dituang ke blender' },
    { src: 'img/scene/05_tambah-air.webp', tone: 'mint', alt: 'Air dituang ke dalam blender' },
    { src: 'img/scene/08_gelas-di-tangan.webp', tone: 'clay', alt: 'Gelas smoothie di tangan' },
  ],
};

export const mosaic: { lines: (string | MediaItem)[][]; caption: string } = {
  // Each line is a list of words and image slots. Image slots expand into the line on scroll.
  lines: [
    ['Dua', { src: 'img/02_ingredients/core/nanas-utuh.webp', tone: 'sand', alt: 'Nanas utuh' }, 'puluh', 'lima'],
    ['bahan', { src: 'img/02_ingredients/green/mentimun.webp', tone: 'green', alt: 'Mentimun' }, 'utuh'],
    ['bukan', 'bubuk', { src: 'img/02_ingredients/berry/stroberi.webp', tone: 'clay', alt: 'Stroberi' }],
    [{ src: 'img/02_ingredients/berry/buah-naga.webp', tone: 'tea', alt: 'Buah naga' }, 'bukan', 'sirup'],
  ],
  caption: 'Buah dan sayur utuh yang ditakar jadi sepuluh resep berbeda. Tanpa gula tambahan, tanpa pengawet, tanpa perisa. Rasa manisnya dari buah dan kurma.',
};

export const sessions: { title: string; scribble: string; tabs: SessionTab[]; more: Link } = {
  title: 'Sepuluh hari',
  scribble: 'satu pack tiap pagi',
  tabs: [
    {
      id: 'hari',
      label: 'Hari demi hari',
      // temp = kalori per gelas; fill = kalori relatif terhadap hari tertinggi (263 kkal)
      rows: [
        { date: 'Hari 1', name: 'Green Detox', temp: '131 kkal', fill: 0.50, action: 'Lihat' },
        { date: 'Hari 2', name: 'Green Alkaline', temp: '77 kkal', fill: 0.29, action: 'Lihat' },
        { date: 'Hari 3', name: 'Green Mojito', temp: '135 kkal', fill: 0.51, action: 'Lihat' },
        { date: 'Hari 4', name: 'Rise and Sun', temp: '87 kkal', fill: 0.33, action: 'Lihat' },
        { date: 'Hari 5', name: 'YOLO Yellow', temp: '263 kkal', fill: 1, action: 'Lihat' },
        { date: 'Hari 6', name: 'Summer Breeze', temp: '97 kkal', fill: 0.37, action: 'Lihat' },
        { date: 'Hari 7', name: 'Triple Berry', temp: '125 kkal', fill: 0.48, action: 'Lihat' },
        { date: 'Hari 8', name: 'Pink Blush', temp: '217 kkal', fill: 0.83, action: 'Lihat' },
        { date: 'Hari 9', name: 'Berry Glow', temp: '149 kkal', fill: 0.57, action: 'Lihat' },
        { date: 'Hari 10', name: 'Choco Lush', temp: '213 kkal', fill: 0.81, action: 'Lihat' },
      ],
    },
    {
      id: 'babak',
      label: 'Empat babak',
      // `count` menggantikan tombol: jumlah resep di babak itu.
      rows: [
        { date: 'Hari 1–3', name: 'Hijau — paling ringan', temp: '114 kkal', fill: 0.43, count: 3 },
        { date: 'Hari 4–6', name: 'Matahari — manis segar', temp: '149 kkal', fill: 0.57, count: 3 },
        { date: 'Hari 7–9', name: 'Berry — paling pekat', temp: '164 kkal', fill: 0.62, count: 3 },
        { date: 'Hari 10', name: 'Cokelat — penutup', temp: '213 kkal', fill: 0.81, count: 1 },
      ],
    },
    {
      id: 'cara',
      label: 'Cara minum',
      // temp = waktu yang dibutuhkan, bukan kalori
      rows: [
        { date: 'Langkah 1', name: 'Gunting pack-nya', temp: '5 detik', fill: 0.1, action: 'Mulai' },
        { date: 'Langkah 2', name: 'Tuang semua, langsung dari beku', temp: '5 detik', fill: 0.2, action: 'Lanjut' },
        { date: 'Langkah 3', name: 'Tambah 100 ml air, es, atau susu', temp: '10 detik', fill: 0.4, action: 'Lanjut' },
        { date: 'Langkah 4', name: 'Blender sampai halus', temp: '30 detik', fill: 1, action: 'Minum' },
      ],
    },
  ],
  more: { label: 'Lihat semua resep', href: '#regulars' },
};

export const regulars: { title: string; scribble: string; intro: string; people: Person[] } = {
  title: 'Sepuluh resep',
  scribble: 'tak satu pun sama',
  intro: 'Tidak ada resep yang terulang selama sepuluh hari. Tiap pagi buah dan sayur yang berbeda, jadi gizinya bervariasi — bukan itu-itu saja. Angka kalori di bawah dari data produk, bukan perkiraan.',
  people: [
    { name: 'Green Detox', quote: 'Seledri, pakcoy, apel, nanas, mentimun, jahe, kurma — 131 kkal.', media: { src: 'img/05_glasses/gelas-hijau.webp', tone: 'green', alt: 'Segelas Green Detox' } },
    { name: 'Green Alkaline', quote: 'Pakcoy, bayam, moringa, mentimun, lemon, apel, peterseli, pisang, kurma — 77 kkal.', media: { src: 'img/05_glasses/gelas-hijau.webp', tone: 'tea', alt: 'Segelas Green Alkaline' } },
    { name: 'Green Mojito', quote: 'Bayam, nanas, pisang, mentimun, daun mint, kurma — 135 kkal.', media: { src: 'img/05_glasses/gelas-hijau.webp', tone: 'mint', alt: 'Segelas Green Mojito' } },
    { name: 'Rise and Sun', quote: 'Nanas, melon, mint, kurma — 87 kkal.', media: { src: 'img/05_glasses/gelas-matahari.webp', tone: 'sand', alt: 'Segelas Rise and Sun' } },
    { name: 'YOLO Yellow', quote: 'Sirsak, yogurt, nanas, labu, kurma — 263 kkal.', media: { src: 'img/05_glasses/gelas-matahari.webp', tone: 'sand', alt: 'Segelas YOLO Yellow' } },
    { name: 'Summer Breeze', quote: 'Wortel, apel, nanas, buah naga, kurma, lemon, peterseli — 97 kkal.', media: { src: 'img/05_glasses/gelas-matahari.webp', tone: 'green', alt: 'Segelas Summer Breeze' } },
    { name: 'Triple Berry', quote: 'Blackberry, raspberry, stroberi, pisang, nanas, biji chia, kurma — 125 kkal.', media: { src: 'img/05_glasses/gelas-berry.webp', tone: 'clay', alt: 'Segelas Triple Berry' } },
    { name: 'Pink Blush', quote: 'Buah naga, nanas, markisa, bit, yogurt, kurma — 217 kkal.', media: { src: 'img/05_glasses/gelas-berry.webp', tone: 'clay', alt: 'Segelas Pink Blush' } },
    { name: 'Berry Glow', quote: 'Stroberi, nanas, buah naga, kolagen, maqui berry, kulit lemon, kurma — 149 kkal.', media: { src: 'img/05_glasses/gelas-berry.webp', tone: 'tea', alt: 'Segelas Berry Glow' } },
    { name: 'Choco Lush', quote: 'Cokelat, kakao, pisang, selai kacang, flaxseed, garam laut — 213 kkal.', media: { src: 'img/05_glasses/gelas-cokelat.webp', tone: 'forest', alt: 'Segelas Choco Lush' } },
  ],
};

export const club: {
  headline: string[];
  aside: { media: MediaItem; text: string };
  lists: { label: string; items: string[]; more?: string }[];
} = {
  headline: ['Sepuluh hari cukup', 'untuk jadi kebiasaan.'],
  aside: {
    media: { src: 'img/scene/10_sepuluh-pack.webp', tone: 'tea', alt: 'Sepuluh pack smoothie beku' },
    text: 'Sepuluh pack datang sekaligus dan masuk freezer. Tidak ada yang perlu dibeli lagi di tengah jalan, tidak ada yang perlu diputuskan tiap pagi. Itu sebabnya sepuluh hari jadi masuk akal.',
  },
  lists: [
    { label: 'Yang kamu dapat', items: ['10 pack frozen smoothie', 'Satu resep untuk tiap hari', 'Panduan konsumsi 10 hari', 'Awet 6 bulan di freezer'] },
    { label: 'Yang tidak ada di dalamnya', items: ['Gula tambahan', 'Pengawet', 'Perisa buatan', 'Pewarna'] },
    { label: 'Pengiriman', items: ['Dikirim beku, cold chain', 'Ke seluruh Indonesia', 'Ongkir dihitung terpisah'], more: 'Dikonfirmasi admin saat pesan' },
  ],
};

export const fifty: { title: string; intro: string; names: string[]; photos: MediaItem[] } = {
  title: 'Semua bahannya',
  intro: 'Tiga puluh buah, sayur dan biji-bijian utuh yang ditakar jadi sepuluh resep. Semuanya asli — arahkan kursor untuk melihatnya.',
  names: [
    'Nanas', 'Pisang', 'Kurma', 'Apel hijau', 'Mentimun', 'Seledri', 'Pakcoy', 'Bayam',
    'Moringa', 'Daun mint', 'Peterseli', 'Jahe', 'Lemon', 'Kulit lemon', 'Melon', 'Sirsak',
    'Labu', 'Wortel', 'Buah naga', 'Stroberi', 'Blackberry', 'Raspberry', 'Markisa', 'Bit',
    'Maqui berry', 'Cokelat', 'Kakao', 'Selai kacang', 'Biji chia', 'Flaxseed', 'Yogurt',
    'Kolagen', 'Garam laut', 'Air kelapa', 'Oat milk', 'Susu', 'Es batu',
  ],
  // Photos cycle under the cursor while hovering names.
  photos: [
    { src: 'img/02_ingredients/core/nanas-potong.webp', tone: 'sand', alt: 'Potongan nanas' },
    { src: 'img/02_ingredients/green/pakcoy.webp', tone: 'green', alt: 'Pakcoy' },
    { src: 'img/02_ingredients/berry/markisa.webp', tone: 'clay', alt: 'Markisa' },
    { src: 'img/02_ingredients/sun/wortel.webp', tone: 'mint', alt: 'Wortel' },
    { src: 'img/02_ingredients/cocoa/kakao.webp', tone: 'tea', alt: 'Biji kakao' },
  ],
};

export const contact: {
  quote: string[]; quoteBy: string; email: string; blocks: { label: string; lines: string[] }[]; marquee: string; legal: string;
} = {
  quote: ['“Hari ke-10.', 'Tidak sekali pun', 'kelewat.”'],
  quoteBy: 'Itu satu-satunya janji yang kami buat',
  email: 'Pesan via WhatsApp',
  blocks: [
    { label: 'Pembayaran', lines: ['QRIS — scan, bayar, kirim bukti', 'Pesanan diproses setelah bukti masuk'] },
    { label: 'Pengiriman', lines: ['Dikirim beku, ekspedisi cold chain', 'Ke seluruh Indonesia', 'Ongkir ditanggung pembeli'] },
  ],
  marquee: 'Dikirim beku · Tanpa gula tambahan · Bersertifikat halal · Awet 6 bulan · ',
  legal: '© 2026 Pasar Anak Buah · Frozen smoothie real food',
};

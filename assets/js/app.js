/* =======================  GANTI SEBELUM LIVE  =======================
   1) brand  2) wa (format 62..., tanpa + atau 0 depan)  3) price
   Gambar QRIS: ganti <div class="qris">…</div> di index.html dengan
   <img src="assets/img/qris.png" alt="QRIS">
   =================================================================== */
const CFG = {
  brand: "Pasar Anak Buah",
  wa:    "6285231954540",     // GANTI: nomor admin, format 62...
  price: 300000,              // maks HET Rp300.000
  produk:"Reset 10 Hari"
};

/* ---------- data 10 hari (isi paket 10 Days Detox, sesuai brosur) ---------- */
const DAYS = [
  {d:1, w:"green", n:"Green Detox",   k:131, i:"Seledri, pakcoy, apel, nanas, mentimun, jahe, kurma"},
  {d:2, w:"green", n:"Green Alkaline",k:77,  i:"Pakcoy, bayam, moringa, mentimun, lemon, apel, peterseli, pisang, kurma"},
  {d:3, w:"green", n:"Green Mojito",  k:135, i:"Bayam, nanas, pisang, mentimun, daun mint, kurma"},
  {d:4, w:"sun",   n:"Rise and Sun",  k:87,  i:"Nanas, melon, mint, kurma"},
  {d:5, w:"sun",   n:"YOLO Yellow",   k:263, i:"Sirsak, yogurt, nanas, labu, kurma"},
  {d:6, w:"sun",   n:"Summer Breeze", k:97,  i:"Wortel, apel, nanas, buah naga, kurma, lemon, peterseli"},
  {d:7, w:"berry", n:"Triple Berry",  k:125, i:"Blackberry, raspberry, stroberi, pisang, nanas, biji chia, kurma"},
  {d:8, w:"berry", n:"Pink Blush",    k:217, i:"Buah naga, nanas, markisa, bit, yogurt, kurma"},
  {d:9, w:"berry", n:"Berry Glow",    k:149, i:"Stroberi, nanas, buah naga, kolagen, maqui berry, kulit lemon, kurma"},
  {d:10,w:"cocoa", n:"Choco Lush",    k:213, i:"Cokelat, kakao, pisang, selai kacang, flaxseed, garam laut"}
];
const GLASS = {green:"gelas-hijau", sun:"gelas-matahari", berry:"gelas-berry", cocoa:"gelas-cokelat"};

/* ---------- bahan yang berterbangan di Bab 01 ---------- */
const ING = [
 ["core/nanas-utuh",8,10,13],["core/nanas-potong",20,72,10],["core/kurma",76,18,9],["core/pisang",88,64,10],
 ["green/mentimun",33,22,11],["green/bayam",62,80,11],["green/pakcoy",13,44,10],["green/seledri",70,46,10],
 ["green/apel-hijau",46,12,9],["green/jahe",26,86,9],["green/mint",54,30,8],["green/lemon",82,40,8],
 ["green/moringa",6,70,10],["sun/melon",40,88,10],["sun/sirsak",90,8,10],["sun/labu",58,58,10],
 ["sun/wortel",17,60,10],["berry/stroberi",72,66,9],["berry/buah-naga",48,74,10],["berry/raspberry-blackberry",30,38,9],
 ["berry/bit",94,54,9],["berry/markisa",64,8,9],["cocoa/kakao",38,52,10],["cocoa/cokelat",84,84,9],["cocoa/flaxseed",52,94,9]
];

/* two lines each: roman, then italic in the accent — the reference pattern */
const RITUAL = [
  ["Ambil",   "satu pack."],
  ["Buah beku", "utuh."],
  ["Satu",    "gunting."],
  ["Tuang",   "semuanya."],
  ["Tambah",  "seratus mililiter."],
  ["Blender", "tiga puluh detik."],
  ["Tuang",   "ke gelas."],
  ["Teguk",   "pertama."]
];

const $ = id => document.getElementById(id);
const rupiah = n => "Rp" + n.toLocaleString("id-ID");
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.documentElement.classList.add("js");

/* ---------- apply config ---------- */
$("waText").textContent = "+" + CFG.wa;
$("priceMain").textContent = rupiah(CFG.price);
$("pricePer").textContent = "≈ " + rupiah(Math.round(CFG.price / 10)) + " per hari";

/* ---------- build: bahan ---------- */
const field = $("ingField");
// On a phone the headline fills the middle of the screen, so anything landing
// there sits on top of the words. Push those out to the edge of a safe ellipse
// and enlarge what is left, the way the reference sites stage one big object.
const narrow = innerWidth < 880;
const SAFE = [0.56, 0.46];                       // half-extents, as a fraction of the scene
const place = (x, y) => {
  if (!narrow) return [x, y];
  const nx = (x - 50) / (SAFE[0] * 100), ny = (y - 50) / (SAFE[1] * 100);
  const d = Math.hypot(nx, ny);
  if (d >= 1) return [x, y];
  const f = d < 1e-3 ? 1 / 1e-3 : 1 / d;         // ride it out to the boundary
  return [
    Math.max(2, Math.min(90, 50 + (x - 50) * f)),
    Math.max(2, Math.min(90, 50 + (y - 50) * f))
  ];
};
ING.forEach(([p, x0, y0, s0], i) => {
  const [x, y] = place(x0, y0);
  const s = narrow ? s0 * 1.55 : s0;
  const im = document.createElement("img");
  im.src = `assets/img/02_ingredients/${p}.webp`;
  im.alt = "";
  // each one drifts in from the nearest edge, so Bab 01 feels like a scatter
  const fx = (x < 50 ? -1 : 1) * (70 + (i % 5) * 26);
  const fy = (y < 50 ? -1 : 1) * (50 + (i % 4) * 22);
  const fr = (i % 2 ? 1 : -1) * (18 + (i % 6) * 6);
  im.style.cssText = `left:${x}%;top:${y}%;--s:${s}%;--fx:${fx}px;--fy:${fy}px;--fr:${fr}deg`;
  field.appendChild(im);
});
const ingImgs = [...field.children];

/* ---------- build: 10 hari ---------- */
const track = $("jTrack");
track.innerHTML = DAYS.map(v => `
  <article class="day" data-w="${v.w}">
    <span class="n">Hari ${v.d}</span>
    <img src="assets/img/05_glasses/${GLASS[v.w]}.webp" alt="Smoothie ${v.n}">
    <h3>${v.n}</h3>
    <span class="kcal">${v.k} kcal</span>
    <p class="ing">${v.i}</p>
  </article>`).join("");
const cards = [...track.children];

/* ---------- kalori per hari (angka asli dari data produk) ---------- */
const kcalMax = Math.max(...DAYS.map(d => d.k));
$("kcalChart").innerHTML = DAYS.map(v => `
  <span class="kbar ${v.w}" style="--h:${Math.round(v.k / kcalMax * 100)}%">
    <b>${v.k}</b><i>H${v.d}</i>
  </span>`).join("");
$("nAvg").textContent = Math.round(DAYS.reduce((s, v) => s + v.k, 0) / DAYS.length);

/* ---------- ritual step dots ---------- */
$("ritualDots").innerHTML = RITUAL.map((_, i) => `<span data-i="${i}"></span>`).join("");
const ritualImgs = [...document.querySelectorAll("#ritualStage img, #ritualStage video")];

/* Videos are fetched only when the chapter is close, then scrubbed by scroll.
   Seeking is throttled to roughly one frame so dragging stays smooth. */
const ritualVids = ritualImgs.filter(el => el.tagName === "VIDEO");
let vidsArmed = false;
function armVideos(){
  if (vidsArmed) return;
  vidsArmed = true;
  for (const v of ritualVids){
    v.src = v.dataset.src;
    v.load();
  }
}
new IntersectionObserver(es => { if (es[0].isIntersecting) armVideos(); },
  {rootMargin:"120% 0px"}).observe(document.querySelector(".ritual"));

function scrub(v, k){
  if (!v.duration || !isFinite(v.duration)) return;
  const want = Math.max(0, Math.min(v.duration - 0.05, k * v.duration));
  if (Math.abs(v.currentTime - want) > 0.05 && v.readyState >= 2 && !v.seeking){
    v.currentTime = want;
  }
}
const ritualDots = [...$("ritualDots").children];

/* ---------- order form ---------- */
function recalc(){
  const q = Math.max(1, parseInt($("qty").value || "1", 10));
  $("sumQty").textContent = q;
  $("sumTotal").textContent = rupiah(CFG.price * q);
  return q;
}
function buildWa(){
  const q = recalc();
  const msg =
    `Halo ${CFG.brand}! Saya mau pesan ${CFG.produk}.%0A%0A` +
    `Nama: ${encodeURIComponent($("nama").value.trim() || "-")}%0A` +
    `WA: ${encodeURIComponent($("hp").value.trim() || "-")}%0A` +
    `Jumlah: ${q} paket%0A` +
    `Subtotal: ${encodeURIComponent(rupiah(CFG.price * q))} (belum ongkir)%0A` +
    `Alamat: ${encodeURIComponent($("alamat").value.trim() || "-")}`;
  $("waBtn").href = `https://wa.me/${CFG.wa}?text=${msg}`;
}
["nama","hp","alamat","qty"].forEach(id => $(id).addEventListener("input", buildWa));
buildWa();

/* ---------- chapter index, pinned to the right edge ---------- */
const chapters = [...document.querySelectorAll("[data-chapter]")]
  .sort((a, b) => +a.dataset.chapter - +b.dataset.chapter);
const idxEl = $("idx"), idxNum = $("idxNum"), idxOf = $("idxOf"), navEl = $("nav"), hdrEl = $("hdr");
$("idxTicks").innerHTML = chapters.map(() => "<i></i>").join("");
const idxTicks = [...$("idxTicks").children];
const pad2 = n => String(n).padStart(2, "0");
let idxAt = -1;

/* Which field is under a given height of the viewport? Both the index and the
   header have to flip between light and dark as the chapters pass under them. */
const toneAt = y => {
  let tone = "dark";
  for (const el of document.querySelectorAll("[data-tone]")){
    const r = el.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) tone = el.dataset.tone;
  }
  return tone;
};

function updateChrome(){
  const mid = innerHeight / 2;
  // the last chapter whose top has passed the middle of the screen — this also
  // holds the final number through the sections that carry no chapter of their own
  let at = 0;
  for (let i = 0; i < chapters.length; i++){
    if (chapters[i].getBoundingClientRect().top <= mid) at = i;
  }
  if (at !== idxAt){
    idxAt = at;
    idxNum.textContent = "00" + (at + 1);
    idxOf.textContent  = pad2(at + 1) + "/" + pad2(chapters.length);
    idxTicks.forEach((t, i) => t.classList.toggle("on", i === at));
  }
  idxEl.classList.toggle("on-light", toneAt(mid) === "light");
  hdrEl.classList.toggle("solid", scrollY > 80);
}

/* ---------- scroll engine ---------- */
const scenes = [...document.querySelectorAll("[data-scene]")];
const journey = document.querySelector(".journey");
const blendImgs = [...document.querySelectorAll("#blendStack img")];
const hasBlend = blendImgs.length > 0;
const BLEND_TEXT = [
  ["Tuang",   "Satu pack langsung ke blender"],
  ["Tambah",  "Sekitar 150 ml air, atau susu"],
  ["Blender", "Tiga puluh detik saja"],
  ["Minum",   "Selesai. Tanpa kupas, tanpa cuci-cuci"]
];
let ingShown = 0;

function frame(){
  const vh = innerHeight;
  for (const el of scenes){
    const r = el.getBoundingClientRect();
    // sticky scenes: progress spans exactly the pinned travel, so the last
    // frame of the story lands while it is still on screen.
    const sticky = el.classList.contains("ing-scene")
                || el.classList.contains("ritual")
                || el.classList.contains("blend-scene")
                || el.classList.contains("journey");
    const p = sticky
      ? clamp01(-r.top / Math.max(1, r.height - vh))
      : clamp01((vh - r.top) / (r.height + vh));
    el.style.setProperty("--p", p.toFixed(4));

    if (el.classList.contains("ing-scene")){
      const want = Math.round(clamp01((p - .06) / .62) * ING.length);
      if (want !== ingShown){
        ingImgs.forEach((im, i) => im.classList.toggle("on", i < want));
        $("ingNum").textContent = want;
        ingShown = want;
      }
    }
    if (el.classList.contains("ritual")){
      // one continuous value across the whole chapter, not eight discrete slides
      const f     = clamp01((p - .04) / .92) * RITUAL.length;
      const step  = Math.min(RITUAL.length - 1, Math.floor(f));
      const local = Math.min(1, f - step);          // 0..1 inside the current shot
      const FADE  = .82;                            // last stretch blends into the next
      for (let i = 0; i < ritualImgs.length; i++){
        const im = ritualImgs[i];
        let op = 0, k = 0;
        if (i === step){
          // the final shot has nothing to hand over to, so it must not fade out
          const handsOver = i < ritualImgs.length - 1;
          op = (handsOver && local > FADE) ? 1 - (local - FADE) / (1 - FADE) : 1;
          k  = local;
        } else if (i === step + 1 && local > FADE){
          op = (local - FADE) / (1 - FADE);
          k  = 0;
        }
        im.style.opacity = op;
        if (op > 0 && im.tagName === "VIDEO") scrub(im, i === step ? local : 0);
        if (op > 0){
          // the shot keeps pushing in and drifting the whole time it is on screen
          const dir = (i % 2) ? -1 : 1;
          const sx  = (1.5 - 3.0 * k) * dir;
          const sy  = ((i % 3) - 1) * (1.0 - 2.0 * k);
          im.style.transform = `scale(${(1.09 - 0.09 * k).toFixed(4)}) translate3d(${sx.toFixed(2)}%,${sy.toFixed(2)}%,0)`;
        }
      }
      ritualDots.forEach((d, i) => d.classList.toggle("on", i <= step));
      $("ritualNo").innerHTML = `<s></s>Bab 01 · langkah ${step + 1}`;
      $("ritualTitle").textContent = RITUAL[step][0];
      $("ritualEm").textContent    = RITUAL[step][1];
    }
    if (el.classList.contains("hero") && window.__hero3d){
      window.__hero3d.setScroll(p);
    }
    if (hasBlend && el.classList.contains("blend-scene")){
      const step = Math.min(3, Math.floor(clamp01((p - .05) / .9) * 4));
      blendImgs.forEach(im => im.style.opacity = (+im.dataset.step === step) ? 1 : 0);
      $("blendTitle").textContent = BLEND_TEXT[step][0];
      $("blendSub").textContent   = BLEND_TEXT[step][1];
    }
    if (el.classList.contains("journey")){
      // travel exactly far enough to reveal the last card, measured in px
      // end with the final card centred, so Hari 10 closes the journey
      const last = cards[cards.length - 1];
      const maxShift = Math.max(0, last.offsetLeft - (innerWidth / 2 - last.offsetWidth / 2));
      track.style.transform = `translate3d(${-(p * maxShift).toFixed(1)}px,0,0)`;
      // colour world follows whichever card sits nearest the middle of the screen
      const cx = innerWidth / 2;
      let best = 0, bd = Infinity;
      for (let i = 0; i < cards.length; i++){
        const r = cards[i].getBoundingClientRect();
        const d = Math.abs((r.left + r.right) / 2 - cx);
        if (d < bd){ bd = d; best = i; }
      }
      for (let i = 0; i < cards.length; i++) cards[i].classList.toggle("mid", i === best);
      const w = cards[best].dataset.w;
      journey.classList.toggle("sun",   w === "sun");
      journey.classList.toggle("berry", w === "berry");
      journey.classList.toggle("cocoa", w === "cocoa");
    }
  }
  updateChrome();
  ticking = false;
}
let ticking = false;
function onScroll(){ if(!ticking){ ticking = true; requestAnimationFrame(frame); } }

if (reduced){
  ingImgs.forEach(im => im.classList.add("on"));
  $("ingNum").textContent = ING.length;
  blendImgs.forEach(im => im.style.opacity = (+im.dataset.step === 0) ? 1 : 0);
  ritualImgs[0].style.opacity = 1; ritualDots[0].classList.add("on");
  vidsArmed = true;   // posters stand in; no video is downloaded
  updateChrome();
} else {
  addEventListener("scroll", onScroll, {passive:true});
  addEventListener("resize", onScroll);
  frame();
}

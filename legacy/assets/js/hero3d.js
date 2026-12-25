/* Hero in real 3D — photo-textured planes in true perspective space.
   Depth, parallax and orbit are genuine 3D; the textures are the real product
   photos, so it stays photoreal instead of looking like plastic render.
   Loads only after the hero text is on screen, and falls back silently. */
import * as THREE from "three";

export function initHero3D(mount, opts = {}){
  const TEX = opts.tex;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ORBIT = [
    {src:TEX.nanas,    r:2.35, a:0.00, y: 0.75, s:1.00},
    {src:TEX.stroberi, r:2.10, a:0.80, y:-0.55, s:0.80},
    {src:TEX.mentimun, r:2.50, a:1.70, y: 0.25, s:0.95},
    {src:TEX.kurma,    r:2.05, a:2.55, y:-0.80, s:0.72},
    {src:TEX.mint,     r:2.40, a:3.35, y: 0.95, s:0.68},
    {src:TEX.naga,     r:2.25, a:4.20, y:-0.20, s:0.92},
    {src:TEX.melon,    r:2.45, a:5.05, y: 0.55, s:0.88},
    {src:TEX.pisang,   r:2.15, a:5.75, y:-0.95, s:0.85}
  ];

  const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  mount.appendChild(renderer.domElement);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 6.4);

  const loader = new THREE.TextureLoader();
  const tex = src => new Promise((res, rej) => loader.load(src, t => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    res(t);
  }, undefined, rej));

  const plane = (t, h) => {
    const ar = t.image.width / t.image.height;
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(h * ar, h),
      new THREE.MeshBasicMaterial({map:t, transparent:true, depthWrite:false})
    );
    return m;
  };

  const ring  = new THREE.Group();   // the orbiting fruit
  const stage = new THREE.Group();   // everything, so it can tilt as one
  stage.add(ring);
  scene.add(stage);

  let glass = null;
  const items = [];

  const ready = (async () => {
    // soft contact shadow, drawn once into a canvas texture
    const cv = document.createElement("canvas"); cv.width = cv.height = 256;
    const g = cv.getContext("2d");
    const grd = g.createRadialGradient(128,128,4,128,128,124);
    grd.addColorStop(0,"rgba(90,60,40,.38)"); grd.addColorStop(1,"rgba(90,60,40,0)");
    g.fillStyle = grd; g.fillRect(0,0,256,256);
    const shTex = new THREE.CanvasTexture(cv);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.4),
      new THREE.MeshBasicMaterial({map:shTex, transparent:true, depthWrite:false}));
    shadow.rotation.x = -Math.PI/2; shadow.position.y = -1.95;
    stage.add(shadow);

    const gt = await tex(TEX.glass);
    glass = plane(gt, 3.5);
    glass.position.set(0, 0, 0);
    stage.add(glass);

    for (const o of ORBIT){
      try{
        const t = await tex(o.src);
        const m = plane(t, 1.0 * o.s);
        m.userData = o;
        ring.add(m); items.push(m);
      }catch(e){ /* a missing image just means one fewer fruit */ }
    }
  })();

  function size(){
    const w = mount.clientWidth, h = mount.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // pull the camera back on narrow screens so nothing gets cropped
    camera.position.z = w < 620 ? 7.1 : 6.4;
    camera.updateProjectionMatrix();
  }

  let px = 0, py = 0, tx = 0, ty = 0, scroll = 0, t0 = performance.now(), visible = true, raf = 0;

  addEventListener("pointermove", e => {
    tx = (e.clientX / innerWidth  - .5) * 2;
    ty = (e.clientY / innerHeight - .5) * 2;
  }, {passive:true});

  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) loop(); },
                                      {threshold:0.01});
  io.observe(mount);

  function draw(now){
    const time = (now - t0) / 1000;
    px += (tx - px) * .05;
    py += (ty - py) * .05;

    // idle orbit keeps turning on its own; scroll adds to it
    const spin = reduced ? 0.6 : time * 0.16 + scroll * 2.2;
    ring.rotation.y = spin;
    stage.rotation.x = -0.12 + py * 0.10;
    stage.rotation.y = px * 0.18;

    for (const m of items){
      const o = m.userData;
      const a = o.a + spin;
      m.position.set(Math.cos(a) * o.r, o.y + (reduced ? 0 : Math.sin(time * .7 + o.a) * .12), Math.sin(a) * o.r);
      m.rotation.y = -ring.rotation.y - stage.rotation.y;   // keep facing the camera
      m.rotation.z = Math.sin(time * .5 + o.a) * .06;
      // fade the ones travelling behind the glass so depth reads clearly
      m.material.opacity = 0.55 + 0.45 * ((Math.sin(a) + 1) / 2);
    }
    if (glass){
      glass.position.y = reduced ? 0 : Math.sin(time * .55) * .07;
      glass.rotation.y = -stage.rotation.y;
    }
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }

  function loop(){
    cancelAnimationFrame(raf);
    const step = now => { draw(now); if (visible && !reduced) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  }

  addEventListener("resize", size);

  return ready.then(() => {
    size();
    mount.classList.add("on");
    if (reduced) draw(performance.now()); else loop();
    return { setScroll: v => { scroll = v; if (reduced) draw(performance.now()); } };
  });
}

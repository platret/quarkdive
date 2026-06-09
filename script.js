/* QUARKDIVE — the reverse cosmic zoom
 * One continuous scroll-driven dive from a human down to a quark.
 * Technique: every level is rendered at scale = ZOOM^(depth - index).
 * As `depth` rises with scroll, each level blooms from a seed in the
 * centre of the one above it, then balloons past you and fades out.
 */

const ZOOM = 9;            // visual magnification between adjacent levels
const PER_LEVEL_VH = 1.35; // scroll distance (in viewport heights) per level

/* ---- the dive: human → quark ---------------------------------------- */
const LEVELS = [
  {
    scale: "1.7 m", name: "human scale", power: "10⁰ m", accent: "#6ad7ff",
    title: "You.",
    body: "A human being. ~1.7 metres of water, carbon and stubbornness. Keep scrolling — we're going inward, not outward.",
  },
  {
    scale: "1 cm", name: "skin", power: "10⁻² m", accent: "#6ad7ff",
    title: "Your skin.",
    body: "Zoom past the surface. A landscape of ridges and pores — the largest organ you own, and the door we slip through.",
  },
  {
    scale: "30 µm", name: "cells", power: "10⁻⁵ m", accent: "#7fd1ff",
    title: "Cells.",
    body: "~37 trillion of them build you. Each is a wet little city, busy and self-repairing. We aim for one nucleus.",
  },
  {
    scale: "10 nm", name: "DNA", power: "10⁻⁸ m", accent: "#9ab8ff",
    title: "DNA.",
    body: "Inside the nucleus: 2 metres of double helix coiled into a space you can't see. Your whole blueprint, twisted.",
  },
  {
    scale: "1 nm", name: "molecule", power: "10⁻⁹ m", accent: "#b06bff",
    title: "A molecule.",
    body: "Down to the rungs — atoms bonded together. Here's water: one oxygen holding hands with two hydrogens.",
  },
  {
    scale: "100 pm", name: "atom", power: "10⁻¹⁰ m", accent: "#c46bff",
    title: "An atom.",
    body: "A fuzzy cloud of electrons around a tiny, dense core. And it's almost entirely empty space. Mostly nothing.",
  },
  {
    scale: "10 fm", name: "nucleus", power: "10⁻¹⁴ m", accent: "#ff7ad0",
    title: "The nucleus.",
    body: "100,000× smaller than the atom, yet nearly all its mass. A clenched fist of protons and neutrons. Pick a proton.",
  },
  {
    scale: "1 fm", name: "proton", power: "10⁻¹⁵ m", accent: "#ff6a8a",
    title: "A proton.",
    body: "Not solid — a roiling storm of three quarks lashed together by gluons. The strong force, refusing to let go.",
  },
  {
    scale: "<10⁻¹⁸ m", name: "quark", power: "10⁻¹⁸ m", accent: "#ff5d73",
    title: "A quark.",
    body: "An up quark. As far as anyone can measure, a point with no size at all. This is the floor of reality.",
  },
];

/* ---- scene artwork (inline SVG per level) ---------------------------- */
function scene(i, c) {
  // `c` = accent colour for the level
  switch (i) {
    case 0: return `
      <defs><radialGradient id="g0" cx="50%" cy="38%" r="70%">
        <stop offset="0%" stop-color="${c}" stop-opacity=".9"/>
        <stop offset="100%" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
      <circle cx="380" cy="300" r="300" fill="url(#g0)"/>
      <g fill="#0b0f1d" stroke="${c}" stroke-width="3">
        <circle cx="380" cy="210" r="58"/>
        <path d="M310 300 q70 -60 140 0 v150 q-70 40 -140 0 z"/>
        <path d="M315 320 l-55 110 M445 320 l55 110" stroke-linecap="round"/>
        <path d="M345 450 l-18 150 M415 450 l18 150" stroke-linecap="round"/>
      </g>`;
    case 1: return `
      <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c}" stop-opacity=".55"/>
        <stop offset="100%" stop-color="#1a0f14" stop-opacity=".9"/></linearGradient></defs>
      <g fill="url(#g1)" stroke="${c}" stroke-opacity=".5" stroke-width="2">
        ${Array.from({length:6},(_,k)=>`<path d="M-40 ${120+k*100} q190 -70 400 0 t400 0 v200 h-840 z" opacity="${0.9-k*0.1}"/>`).join("")}
      </g>
      <circle cx="380" cy="380" r="46" fill="#05070f" stroke="${c}" stroke-width="3"/>`;
    case 2: return `
      <defs><radialGradient id="g2" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stop-color="${c}" stop-opacity=".25"/><stop offset="100%" stop-color="${c}" stop-opacity=".02"/></radialGradient></defs>
      <rect x="40" y="40" width="680" height="680" rx="40" fill="url(#g2)"/>
      <g>
        ${[[230,250,120],[520,230,140],[300,520,150],[540,520,120],[380,380,150]].map(([x,y,r],k)=>`
          <circle cx="${x}" cy="${y}" r="${r}" fill="#0c1426" stroke="${c}" stroke-width="3" stroke-opacity=".7"/>
          <circle cx="${x}" cy="${y}" r="${r*0.34}" fill="${c}" fill-opacity="${k===4?'.0':'.35'}"/>`).join("")}
        <circle cx="380" cy="380" r="34" fill="#05070f" stroke="${c}" stroke-width="2"/>
      </g>`;
    case 3: { // DNA helix
      let rungs = "";
      for (let k=0;k<14;k++){const t=k/13,y=70+t*620,ph=t*Math.PI*4,x1=380+Math.sin(ph)*150,x2=380-Math.sin(ph)*150,o=0.4+0.6*((Math.cos(ph)+1)/2);
        rungs+=`<line x1="${x1.toFixed(0)}" y1="${y.toFixed(0)}" x2="${x2.toFixed(0)}" y2="${y.toFixed(0)}" stroke="${c}" stroke-width="6" stroke-opacity="${o.toFixed(2)}" stroke-linecap="round"/>`;}
      let s1="",s2="";
      for (let k=0;k<=60;k++){const t=k/60,y=70+t*620,ph=t*Math.PI*4;s1+=`${k?'L':'M'}${(380+Math.sin(ph)*150).toFixed(0)} ${y.toFixed(0)}`;s2+=`${k?'L':'M'}${(380-Math.sin(ph)*150).toFixed(0)} ${y.toFixed(0)}`;}
      return `${rungs}<path d="${s1}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/>
        <path d="${s2}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="9" stroke-linecap="round"/>`;
    }
    case 4: { // water molecule
      return `
      <defs><radialGradient id="gO" cx="40%" cy="35%" r="70%"><stop offset="0%" stop-color="#ff9bb0"/><stop offset="100%" stop-color="${c}"/></radialGradient></defs>
      <line x1="380" y1="380" x2="200" y2="230" stroke="#fff" stroke-width="22" stroke-opacity=".25" stroke-linecap="round"/>
      <line x1="380" y1="380" x2="560" y2="230" stroke="#fff" stroke-width="22" stroke-opacity=".25" stroke-linecap="round"/>
      <circle cx="380" cy="380" r="150" fill="url(#gO)"/>
      <text x="380" y="398" text-anchor="middle" font-size="90" fill="#fff" font-family="Space Grotesk" font-weight="700">O</text>
      <circle cx="200" cy="230" r="78" fill="#dfe8ff"/><text x="200" y="255" text-anchor="middle" font-size="58" fill="#0b0f1d" font-weight="700">H</text>
      <circle cx="560" cy="230" r="78" fill="#dfe8ff"/><text x="560" y="255" text-anchor="middle" font-size="58" fill="#0b0f1d" font-weight="700">H</text>`;
    }
    case 5: { // atom
      let orbits="",electrons="";
      const rings=[[300,140,18],[270,110,-40],[330,150,75]];
      rings.forEach(([rx,ry,rot],k)=>{orbits+=`<ellipse cx="380" cy="380" rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-opacity=".45" stroke-width="2.5" transform="rotate(${rot} 380 380)"/>`;
        const a=k*2.1;electrons+=`<circle cx="${(380+Math.cos(a)*rx*0.0+rx*Math.cos(rot*Math.PI/180)).toFixed(0)}" cy="${(380+rx*Math.sin(rot*Math.PI/180)).toFixed(0)}" r="13" fill="#fff"/>`;});
      // place electrons on rings simply
      electrons = rings.map(([rx,ry,rot],k)=>{const a=k*2.3;const ex=Math.cos(a)*rx,ey=Math.sin(a)*ry,rr=rot*Math.PI/180;const x=380+ex*Math.cos(rr)-ey*Math.sin(rr),y=380+ex*Math.sin(rr)+ey*Math.cos(rr);return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="14" fill="#fff" stroke="${c}" stroke-width="4"/>`;}).join("");
      return `<defs><radialGradient id="g5" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${c}"/><stop offset="100%" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
        ${orbits}
        <circle cx="380" cy="380" r="120" fill="url(#g5)" opacity=".5"/>
        <circle cx="380" cy="380" r="40" fill="#fff"/>
        ${electrons}`;
    }
    case 6: { // nucleus — packed nucleons
      const nuc=[[380,360,60,c],[330,330,58,'#9ab8ff'],[430,330,58,'#9ab8ff'],[330,420,58,c],[430,420,58,'#9ab8ff'],[380,300,55,c],[380,440,55,'#9ab8ff'],[290,375,52,c],[470,375,52,'#9ab8ff']];
      return nuc.map(([x,y,r,col])=>`
        <radialGradient id="n${x}${y}" cx="38%" cy="35%" r="70%"><stop offset="0%" stop-color="#fff" stop-opacity=".8"/><stop offset="60%" stop-color="${col}"/><stop offset="100%" stop-color="${col}" stop-opacity=".6"/></radialGradient>
        <circle cx="${x}" cy="${y}" r="${r}" fill="url(#n${x}${y})" stroke="#05070f" stroke-width="3"/>`).join("");
    }
    case 7: { // proton — three quarks + gluon bonds
      const q=[[380,300,'#ff5d73','u'],[300,440,'#6ad7ff','u'],[460,440,'#b06bff','d']];
      let bonds="";
      for(let a=0;a<3;a++){const b=(a+1)%3;bonds+=`<path d="M${q[a][0]} ${q[a][1]} Q380 393 ${q[b][0]} ${q[b][1]}" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="6" stroke-dasharray="2 16" stroke-linecap="round"/>`;}
      return `<defs><radialGradient id="g7" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="${c}" stop-opacity=".3"/><stop offset="100%" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
        <circle cx="380" cy="380" r="280" fill="url(#g7)"/>
        ${bonds}
        ${q.map(([x,y,col,l])=>`<circle cx="${x}" cy="${y}" r="60" fill="${col}"/><text x="${x}" y="${y+18}" text-anchor="middle" font-size="48" font-weight="700" fill="#05070f" font-family="Space Grotesk">${l}</text>`).join("")}`;
    }
    case 8: { // quark — a point
      return `<defs><radialGradient id="g8" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff"/><stop offset="18%" stop-color="${c}"/><stop offset="100%" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
        <circle cx="380" cy="380" r="300" fill="url(#g8)"/>
        ${Array.from({length:9},(_,k)=>{const a=k/9*Math.PI*2;return `<line x1="${380+Math.cos(a)*80}" y1="${380+Math.sin(a)*80}" x2="${380+Math.cos(a)*330}" y2="${380+Math.sin(a)*330}" stroke="${c}" stroke-opacity=".3" stroke-width="2"/>`;}).join("")}
        <circle cx="380" cy="380" r="16" fill="#fff"/>`;
    }
  }
  return "";
}

/* ---- build the DOM -------------------------------------------------- */
const universe = document.getElementById("universe");
const layerEls = LEVELS.map((lv, i) => {
  const layer = document.createElement("div");
  layer.className = "layer";
  layer.innerHTML = `<div class="scene"><svg viewBox="0 0 760 760">${scene(i, lv.accent)}</svg></div>`;
  universe.appendChild(layer);
  return layer;
});

const track = document.getElementById("track");
function sizeTrack() {
  track.style.height = (LEVELS.length * PER_LEVEL_VH * window.innerHeight) + "px";
}
sizeTrack();
window.addEventListener("resize", sizeTrack);

/* ---- HUD refs ------------------------------------------------------- */
const elScaleVal = document.getElementById("scaleval");
const elScaleName = document.getElementById("scalename");
const elPowers = document.getElementById("powers");
const elFill = document.getElementById("depthfill");
const capTitle = document.getElementById("cap-title");
const capBody = document.getElementById("cap-body");
const hint = document.getElementById("hint");
const finale = document.getElementById("finale");
const root = document.documentElement;
let lastCap = -1;

function smooth(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

/* ---- the render loop ------------------------------------------------ */
function render() {
  const max = track.scrollHeight - window.innerHeight;
  const p = Math.min(1, Math.max(0, window.scrollY / max));
  const depth = p * (LEVELS.length - 1);

  for (let i = 0; i < LEVELS.length; i++) {
    const d = depth - i;                  // >0 = we've passed it (blown up), <0 = still a seed ahead
    const scale = Math.pow(ZOOM, d);
    let op;
    if (d >= 0) op = 1 - smooth(0.15, 1.0, d);     // passing layer balloons out & fades
    else op = smooth(-1.7, -0.25, d);              // approaching layer blooms in from the centre
    const el = layerEls[i];
    if (op < 0.002 || scale > 60 || scale < 1 / 900) {
      el.style.display = "none";
      continue;
    }
    el.style.display = "grid";
    el.style.opacity = op.toFixed(3);
    el.style.transform = `scale(${scale.toFixed(4)})`;
    el.style.filter = `blur(${(Math.max(0, Math.abs(d) - 0.55) * 3).toFixed(1)}px)`;
    el.style.zIndex = String(100 - i);
  }

  // readout
  elFill.style.height = (p * 100).toFixed(1) + "%";

  // nearest level drives the caption + palette
  const near = Math.round(depth);
  const lv = LEVELS[near];
  elScaleVal.textContent = lv.scale;
  elScaleName.textContent = lv.name;
  elPowers.textContent = lv.power;
  root.style.setProperty("--accent", lv.accent);

  if (near !== lastCap) {
    lastCap = near;
    capTitle.style.opacity = 0; capBody.style.opacity = 0;
    setTimeout(() => {
      capTitle.textContent = lv.title;
      capBody.innerHTML = lv.body;
      capTitle.style.opacity = 1; capBody.style.opacity = 1;
    }, 180);
  }

  hint.style.opacity = p > 0.04 ? 0 : 1;
  finale.classList.toggle("show", p > 0.985);

  ticking = false;
}

let ticking = false;
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(render); } }
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", () => requestAnimationFrame(render));
capBody.style.transition = capTitle.style.transition = "opacity .25s";

document.getElementById("restart").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---- dust: particles streaming past you as you dive ----------------- */
const dust = document.getElementById("dust");
const dx = dust.getContext("2d");
let W, H, parts = [];
function resizeDust() {
  W = dust.width = window.innerWidth * devicePixelRatio;
  H = dust.height = window.innerHeight * devicePixelRatio;
}
resizeDust();
window.addEventListener("resize", resizeDust);
let seed = 1;
function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
for (let i = 0; i < 140; i++) parts.push({ a: rnd() * Math.PI * 2, r: rnd(), z: rnd(), s: 0.4 + rnd() });

let prevY = 0, vel = 0;
function dustLoop() {
  vel += ((window.scrollY - prevY) - vel) * 0.1;
  prevY = window.scrollY;
  const speed = 0.0009 + Math.min(0.02, Math.abs(vel) * 0.00008);
  dx.clearRect(0, 0, W, H);
  const cx = W / 2, cy = H / 2;
  const accent = getComputedStyle(root).getPropertyValue("--accent").trim() || "#6ad7ff";
  for (const p of parts) {
    p.z -= speed * (vel < 0 ? -1 : 1) * p.s + 0.0011 * p.s;
    if (p.z <= 0.02) { p.z += 1; p.a = rnd() * Math.PI * 2; }
    if (p.z > 1) p.z -= 1;
    const rad = (1 - p.z) * Math.max(W, H) * 0.75;
    const x = cx + Math.cos(p.a) * rad * (0.6 + p.r);
    const y = cy + Math.sin(p.a) * rad * (0.6 + p.r);
    const size = (1 - p.z) * 3.4 * devicePixelRatio + 0.4;
    dx.globalAlpha = Math.min(0.8, (1 - p.z) * 0.9);
    dx.fillStyle = p.r > 0.7 ? accent : "#aab6d8";
    dx.beginPath(); dx.arc(x, y, size, 0, Math.PI * 2); dx.fill();
  }
  requestAnimationFrame(dustLoop);
}
dustLoop();
render();

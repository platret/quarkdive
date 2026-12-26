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
    scale: "1 cm", name: "skin", power: "10⁻² m", accent: "#ff9e6a",
    title: "Your skin.",
    body: "Zoom past the surface. A landscape of ridges and pores — the largest organ you own, and the door we slip through.",
  },
  {
    scale: "30 µm", name: "cells", power: "10⁻⁵ m", accent: "#e57ad0",
    title: "Cells.",
    body: "~37 trillion of them build you. Each is a wet little city, busy and self-repairing. We aim for one nucleus.",
  },
  {
    scale: "10 nm", name: "DNA", power: "10⁻⁸ m", accent: "#ffac3f",
    title: "DNA.",
    body: "Inside the nucleus: 2 metres of double helix coiled into a space you can't see. Your whole blueprint, twisted.",
  },
  {
    scale: "1 nm", name: "molecule", power: "10⁻⁹ m", accent: "#ff6b6b",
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

/* ---- helper: glossy shaded sphere (gives the "realistic" 3D look) ---- */
let _id = 0;
function orb(x, y, r, c1, c2, hi = "#ffffff") {
  const id = "orb" + _id++;
  return `
    <radialGradient id="${id}" cx="36%" cy="30%" r="78%">
      <stop offset="0%" stop-color="${hi}"/>
      <stop offset="14%" stop-color="${c1}"/>
      <stop offset="72%" stop-color="${c2}"/>
      <stop offset="100%" stop-color="${c2}" stop-opacity=".82"/>
    </radialGradient>
    <circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>
    <ellipse cx="${(x - r * 0.34).toFixed(0)}" cy="${(y - r * 0.4).toFixed(0)}" rx="${(r * 0.32).toFixed(0)}" ry="${(r * 0.2).toFixed(0)}" fill="#fff" opacity=".6"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="2"/>`;
}

/* ---- scene artwork (inline SVG per level) ---------------------------- */
function scene(i, c) {
  switch (i) {
    case 0: return `
      <defs>
        <radialGradient id="h-bg" cx="50%" cy="36%" r="80%">
          <stop offset="0%" stop-color="#33508f"/><stop offset="45%" stop-color="#16213f"/><stop offset="100%" stop-color="#05070f"/>
        </radialGradient>
        <linearGradient id="h-skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffe0bd"/><stop offset="45%" stop-color="#e7a373"/><stop offset="100%" stop-color="#8f4d36"/>
        </linearGradient>
        <radialGradient id="h-glow" cx="50%" cy="32%" r="60%">
          <stop offset="0%" stop-color="${c}" stop-opacity=".55"/><stop offset="100%" stop-color="${c}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="-200" y="-200" width="1160" height="1160" fill="url(#h-bg)"/>
      <ellipse cx="380" cy="300" rx="250" ry="290" fill="url(#h-glow)"/>
      <g fill="url(#h-skin)" stroke="#5c3220" stroke-width="2" stroke-opacity=".5">
        <circle cx="380" cy="205" r="60"/>
        <path d="M306 300 q74 -64 148 0 q14 90 4 168 q-78 44 -156 0 q-10 -78 4 -168 z"/>
        <path d="M312 312 q-46 56 -70 168 q22 14 40 4 q26 -86 54 -150 z"/>
        <path d="M448 312 q46 56 70 168 q-22 14 -40 4 q-26 -86 -54 -150 z"/>
        <path d="M342 470 q-14 92 -22 168 q22 12 40 2 q10 -86 16 -158 z"/>
        <path d="M418 470 q14 92 22 168 q-22 12 -40 2 q-10 -86 -16 -158 z"/>
      </g>
      <path d="M320 200 q60 -52 120 0" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>`;

    case 1: return `
      <defs>
        <radialGradient id="sk-base" cx="48%" cy="42%" r="75%">
          <stop offset="0%" stop-color="#f6c79c"/><stop offset="55%" stop-color="#dd9a6c"/><stop offset="100%" stop-color="#9c5a3a"/>
        </radialGradient>
        <filter id="sk-tex" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.026" numOctaves="5" seed="11" result="n"/>
          <feDiffuseLighting in="n" surfaceScale="5.5" diffuseConstant="1.05" lighting-color="#ffd9b3" result="light">
            <feDistantLight azimuth="235" elevation="58"/>
          </feDiffuseLighting>
          <feComposite in="light" in2="SourceGraphic" operator="in" result="lit"/>
          <feBlend in="lit" in2="SourceGraphic" mode="multiply"/>
        </filter>
        <radialGradient id="sk-pore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#3a1c12"/><stop offset="70%" stop-color="#7c4226" stop-opacity=".5"/><stop offset="100%" stop-color="#7c4226" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="-60" y="-60" width="880" height="880" fill="url(#sk-base)" filter="url(#sk-tex)"/>
      ${[[200,180,26],[560,150,30],[170,520,34],[600,540,24],[300,620,28],[520,300,22]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#sk-pore)"/>`).join("")}
      <circle cx="380" cy="380" r="70" fill="url(#sk-pore)"/>
      <circle cx="380" cy="380" r="30" fill="#2a130b"/>`;

    case 2: { // cells — H&E histology stain look
      const cells = [[235,250,128,'#d98ec8','#7c2f7a'],[525,225,150,'#e69ad0','#8a2f78'],[300,535,158,'#cf7fc0','#6f2a6e'],[560,525,128,'#e29bd6','#83307c'],[380,380,160,'#c374b8','#5e2466']];
      return `
      <defs>
        <radialGradient id="cl-bg" cx="50%" cy="50%" r="60%"><stop offset="0%" stop-color="#2a0f2e"/><stop offset="100%" stop-color="#0c0411"/></radialGradient>
        <filter id="cl-soft"><feGaussianBlur stdDeviation="1.4"/></filter>
      </defs>
      <rect x="-40" y="-40" width="840" height="840" fill="url(#cl-bg)"/>
      <g filter="url(#cl-soft)">
      ${cells.map(([x,y,r,cyto,nuc],k)=>{
        const speck=Array.from({length:7},(_,j)=>{const a=j*1.6+k,d=r*0.18*(0.4+(j%3)/3);return `<circle cx="${(x+Math.cos(a)*d).toFixed(0)}" cy="${(y+Math.sin(a)*d).toFixed(0)}" r="${(r*0.05).toFixed(0)}" fill="#3a1140"/>`;}).join("");
        const isCenter=k===4;
        return `
          <circle cx="${x}" cy="${y}" r="${r}" fill="${cyto}" fill-opacity=".5"/>
          <circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#f2a8df" stroke-opacity=".6" stroke-width="4"/>
          <ellipse cx="${(x-r*0.3).toFixed(0)}" cy="${(y-r*0.35).toFixed(0)}" rx="${(r*0.3).toFixed(0)}" ry="${(r*0.22).toFixed(0)}" fill="#fff" opacity=".1"/>
          ${isCenter?'':`<circle cx="${x}" cy="${y}" r="${(r*0.36).toFixed(0)}" fill="${nuc}"/>${speck}`}`;
      }).join("")}
      </g>
      <circle cx="380" cy="380" r="44" fill="#160a1c"/>`;
    }

    case 3: { // DNA — colourful base pairs
      const pairs=[['#ff5d5d','#ffd23f'],['#3fd2ff','#3fff8e'],['#ff8a3f','#ffd23f'],['#b06bff','#3fd2ff']];
      let rungs="", balls="";
      for (let k=0;k<15;k++){const t=k/14,y=64+t*632,ph=t*Math.PI*4.2,sx=Math.sin(ph),x1=380+sx*155,x2=380-sx*155,z=(Math.cos(ph)+1)/2,w=4+z*7,op=(0.35+0.65*z).toFixed(2),col=pairs[k%4];
        rungs+=`<line x1="${x1.toFixed(0)}" y1="${y.toFixed(0)}" x2="380" y2="${y.toFixed(0)}" stroke="${col[0]}" stroke-width="${w.toFixed(1)}" stroke-opacity="${op}" stroke-linecap="round"/>
        <line x1="380" y1="${y.toFixed(0)}" x2="${x2.toFixed(0)}" y2="${y.toFixed(0)}" stroke="${col[1]}" stroke-width="${w.toFixed(1)}" stroke-opacity="${op}" stroke-linecap="round"/>`;
        const br=7+z*5;
        balls+=orb(x1,y,br,'#ffe9a8','#e0902a')+orb(x2,y,br,'#bfe0ff','#2f78c8');}
      let s1="",s2="";
      for (let k=0;k<=70;k++){const t=k/70,y=64+t*632,ph=t*Math.PI*4.2;s1+=`${k?'L':'M'}${(380+Math.sin(ph)*155).toFixed(0)} ${y.toFixed(0)}`;s2+=`${k?'L':'M'}${(380-Math.sin(ph)*155).toFixed(0)} ${y.toFixed(0)}`;}
      return `
        <defs><radialGradient id="dna-bg" cx="50%" cy="50%" r="60%"><stop offset="0%" stop-color="#0c1b33"/><stop offset="100%" stop-color="#05070f"/></radialGradient></defs>
        <rect x="-40" y="-40" width="840" height="840" fill="url(#dna-bg)"/>
        ${rungs}
        <path d="${s1}" fill="none" stroke="#ffac3f" stroke-width="11" stroke-linecap="round" stroke-opacity=".9"/>
        <path d="${s2}" fill="none" stroke="#3fb6ff" stroke-width="11" stroke-linecap="round" stroke-opacity=".9"/>
        ${balls}`;
    }

    case 4: { // water — glossy CPK ball-and-stick
      return `
      <defs>
        <radialGradient id="w-bg" cx="50%" cy="45%" r="65%"><stop offset="0%" stop-color="#102a4a"/><stop offset="100%" stop-color="#05070f"/></radialGradient>
        <linearGradient id="bond" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e6eefc"/><stop offset="50%" stop-color="#9fb0cf"/><stop offset="100%" stop-color="#5a6a87"/></linearGradient>
      </defs>
      <rect x="-40" y="-40" width="840" height="840" fill="url(#w-bg)"/>
      <g stroke="url(#bond)" stroke-width="38" stroke-linecap="round">
        <line x1="380" y1="380" x2="205" y2="235"/>
        <line x1="380" y1="380" x2="555" y2="235"/>
      </g>
      ${orb(205,235,82,'#f4f8ff','#aebcd6')}
      ${orb(555,235,82,'#f4f8ff','#aebcd6')}
      ${orb(380,380,158,'#ff8a7a','#c1121f')}
      <text x="380" y="402" text-anchor="middle" font-size="86" fill="#fff" font-family="Space Grotesk" font-weight="700" opacity=".92">O</text>
      <text x="205" y="252" text-anchor="middle" font-size="46" fill="#33405c" font-weight="700">H</text>
      <text x="555" y="252" text-anchor="middle" font-size="46" fill="#33405c" font-weight="700">H</text>`;
    }

    case 5: { // atom — glowing nucleus + electron cloud + orbits
      const rings=[[300,132,15],[268,108,-48],[330,150,78]];
      let orbits="", electrons="";
      rings.forEach(([rx,ry,rot],k)=>{
        orbits+=`<ellipse cx="380" cy="380" rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-opacity=".5" stroke-width="2.5" transform="rotate(${rot} 380 380)"/>`;
        const a=k*2.3,ex=Math.cos(a)*rx,ey=Math.sin(a)*ry,rr=rot*Math.PI/180,x=380+ex*Math.cos(rr)-ey*Math.sin(rr),y=380+ex*Math.sin(rr)+ey*Math.cos(rr);
        electrons+=orb(x,y,15,'#bff0ff','#1f9fd8');
      });
      return `
      <defs>
        <radialGradient id="at-bg" cx="50%" cy="50%" r="60%"><stop offset="0%" stop-color="#1a1140"/><stop offset="100%" stop-color="#05070f"/></radialGradient>
        <radialGradient id="at-cloud" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${c}" stop-opacity=".55"/><stop offset="60%" stop-color="#7b3fff" stop-opacity=".15"/><stop offset="100%" stop-color="#7b3fff" stop-opacity="0"/></radialGradient>
        <filter id="at-cf"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="40"/></filter>
        <radialGradient id="at-nuc" cx="42%" cy="38%" r="70%"><stop offset="0%" stop-color="#ffffff"/><stop offset="40%" stop-color="#ffe7a0"/><stop offset="100%" stop-color="#ff9d2f"/></radialGradient>
      </defs>
      <rect x="-40" y="-40" width="840" height="840" fill="url(#at-bg)"/>
      <circle cx="380" cy="380" r="170" fill="url(#at-cloud)" filter="url(#at-cf)"/>
      ${orbits}
      <circle cx="380" cy="380" r="58" fill="url(#at-nuc)"/>
      <circle cx="380" cy="380" r="58" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>
      ${electrons}`;
    }

    case 6: { // nucleus — packed glossy protons (red) + neutrons (steel)
      const nuc=[[380,358,62,'p'],[326,330,60,'n'],[434,330,60,'p'],[322,424,60,'n'],[438,424,60,'p'],[380,296,56,'n'],[380,452,56,'p'],[282,376,54,'p'],[478,376,54,'n'],[380,378,58,'n']];
      return `
        <defs><radialGradient id="nu-bg" cx="50%" cy="50%" r="60%"><stop offset="0%" stop-color="#2a0d1a"/><stop offset="100%" stop-color="#05070f"/></radialGradient>
        <radialGradient id="nu-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${c}" stop-opacity=".4"/><stop offset="100%" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
        <rect x="-40" y="-40" width="840" height="840" fill="url(#nu-bg)"/>
        <circle cx="380" cy="380" r="200" fill="url(#nu-glow)"/>
        ${nuc.map(([x,y,r,t])=> t==='p' ? orb(x,y,r,'#ff8a8a','#c01933','#ffd0d0') : orb(x,y,r,'#cdd9ec','#5a6f93','#ffffff')).join("")}`;
    }

    case 7: { // proton — three colour-charge quarks + glowing gluon flux tubes
      const q=[[380,288,'#ff5d5d','#b01020','u'],[296,452,'#5dff9b','#13a050','u'],[464,452,'#5d9bff','#1838c0','d']];
      let bonds="";
      for(let a=0;a<3;a++){const b=(a+1)%3;
        bonds+=`<path d="M${q[a][0]} ${q[a][1]} Q380 400 ${q[b][0]} ${q[b][1]}" fill="none" stroke="#fff8c4" stroke-opacity=".5" stroke-width="10" stroke-linecap="round"/>
        <path d="M${q[a][0]} ${q[a][1]} Q380 400 ${q[b][0]} ${q[b][1]}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 20" stroke-linecap="round"/>`;}
      return `
        <defs>
          <radialGradient id="pr-bg" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#241046"/><stop offset="100%" stop-color="#05070f"/></radialGradient>
          <radialGradient id="pr-glow" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="${c}" stop-opacity=".45"/><stop offset="70%" stop-color="#7b3fff" stop-opacity=".12"/><stop offset="100%" stop-color="#7b3fff" stop-opacity="0"/></radialGradient>
          <filter id="pr-warp"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="22"/></filter>
        </defs>
        <rect x="-40" y="-40" width="840" height="840" fill="url(#pr-bg)"/>
        <circle cx="380" cy="380" r="290" fill="url(#pr-glow)" filter="url(#pr-warp)"/>
        ${bonds}
        ${q.map(([x,y,c1,c2,l])=>orb(x,y,62,c1,c2)+`<text x="${x}" y="${y+18}" text-anchor="middle" font-size="46" font-weight="700" fill="#fff" opacity=".85" font-family="Space Grotesk">${l}</text>`).join("")}`;
    }

    case 8: { // quark — point with colour-charge halo + energy filaments
      const fil=Array.from({length:14},(_,k)=>{const a=k/14*Math.PI*2,r1=70+(k%3)*14,r2=300+(k%4)*30;return `<line x1="${(380+Math.cos(a)*r1).toFixed(0)}" y1="${(380+Math.sin(a)*r1).toFixed(0)}" x2="${(380+Math.cos(a)*r2).toFixed(0)}" y2="${(380+Math.sin(a)*r2).toFixed(0)}" stroke="${['#ff5d5d','#5dff9b','#5d9bff'][k%3]}" stroke-opacity=".4" stroke-width="2.5"/>`;}).join("");
      return `
        <defs>
          <radialGradient id="qk-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff"/><stop offset="12%" stop-color="#ffe9a8"/><stop offset="34%" stop-color="${c}"/><stop offset="64%" stop-color="#7b1fff" stop-opacity=".5"/><stop offset="100%" stop-color="#7b1fff" stop-opacity="0"/>
          </radialGradient>
          <filter id="qk-warp"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="6" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="30"/></filter>
        </defs>
        <rect x="-40" y="-40" width="840" height="840" fill="#05070f"/>
        ${fil}
        <circle cx="380" cy="380" r="320" fill="url(#qk-halo)" filter="url(#qk-warp)"/>
        <circle cx="380" cy="380" r="14" fill="#fff"/>`;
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

// Visitors who ask their system for less motion get no drifting particles and no
// long smooth scroll through every level.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let ticking = false;
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(render); } }
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", () => requestAnimationFrame(render));
capBody.style.transition = capTitle.style.transition = "opacity .25s";

document.getElementById("restart").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
});

/* ---- dust: colourful particles streaming past you as you dive ------- */
const dust = document.getElementById("dust");
const dx = dust.getContext("2d");
const HUES = ["#6ad7ff", "#ff8a5d", "#e57ad0", "#ffd23f", "#9b7bff", "#5dff9b"];
let W, H, parts = [];
function resizeDust() {
  W = dust.width = window.innerWidth * devicePixelRatio;
  H = dust.height = window.innerHeight * devicePixelRatio;
}
resizeDust();
window.addEventListener("resize", resizeDust);
let seed = 1;
function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
for (let i = 0; i < 150; i++) parts.push({ a: rnd() * Math.PI * 2, r: rnd(), z: rnd(), s: 0.4 + rnd(), hue: HUES[Math.floor(rnd() * HUES.length)] });

let prevY = 0, vel = 0;
function dustLoop() {
  if (reducedMotion.matches) { dx.clearRect(0, 0, W, H); return; }
  vel += ((window.scrollY - prevY) - vel) * 0.1;
  prevY = window.scrollY;
  const speed = 0.0009 + Math.min(0.02, Math.abs(vel) * 0.00008);
  dx.clearRect(0, 0, W, H);
  const cx = W / 2, cy = H / 2;
  for (const p of parts) {
    p.z -= speed * (vel < 0 ? -1 : 1) * p.s + 0.0011 * p.s;
    if (p.z <= 0.02) { p.z += 1; p.a = rnd() * Math.PI * 2; }
    if (p.z > 1) p.z -= 1;
    const rad = (1 - p.z) * Math.max(W, H) * 0.75;
    const x = cx + Math.cos(p.a) * rad * (0.6 + p.r);
    const y = cy + Math.sin(p.a) * rad * (0.6 + p.r);
    const size = (1 - p.z) * 3.6 * devicePixelRatio + 0.4;
    dx.globalAlpha = Math.min(0.85, (1 - p.z) * 0.95);
    dx.fillStyle = p.r > 0.45 ? p.hue : "#cdd6ee";
    dx.beginPath(); dx.arc(x, y, size, 0, Math.PI * 2); dx.fill();
  }
  requestAnimationFrame(dustLoop);
}
dustLoop();
reducedMotion.addEventListener("change", () => { if (!reducedMotion.matches) { prevY = window.scrollY; vel = 0; dustLoop(); } });
render();

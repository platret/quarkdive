# 🌀 QUARKDIVE

**The reverse cosmic zoom.** Scroll all the way down — from a human, through skin, cells, DNA, a molecule, an atom, its nucleus, a proton, and into a single **quark**, the floor of reality.

Where the famous *Powers of Ten* zoomed **out** to the edge of the universe, QUARKDIVE falls the other way: **inward**, ten orders of magnitude into inner space.

[**▶ Live site**](https://quarkdive.vercel.app)

## How it works

It's one continuous, scroll-driven zoom — no page jumps. Every level is rendered at:

```
scale = ZOOM ^ (depth − levelIndex)
```

As you scroll, `depth` rises. Each level blooms from a seed in the centre of the one above it, balloons past you, and fades — so cells emerge from skin, DNA from a nucleus, quarks from a proton, in a single unbroken dive. A particle field streams past to sell the descent, and a live readout tracks the scale from `10⁰ m` down to `10⁻¹⁸ m`.

## Stack

Zero dependencies. Vanilla HTML + CSS + JS, hand-drawn inline SVG, one `<canvas>`. Deployed as a static site on Vercel.

```
index.html   — structure + HUD
style.css    — layout, palette, HUD
script.js    — the dive: levels, SVG scenes, zoom math, particle field
```

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## The dive

| # | Scale | What |
|---|-------|------|
| 0 | 10⁰ m | You |
| 1 | 10⁻² m | Skin |
| 2 | 10⁻⁵ m | Cells |
| 3 | 10⁻⁸ m | DNA |
| 4 | 10⁻⁹ m | Molecule (water) |
| 5 | 10⁻¹⁰ m | Atom |
| 6 | 10⁻¹⁴ m | Nucleus |
| 7 | 10⁻¹⁵ m | Proton |
| 8 | <10⁻¹⁸ m | Quark |

---

🤖 Built with [Claude Code](https://claude.com/claude-code)

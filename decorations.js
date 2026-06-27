import { animate } from "https://cdn.jsdelivr.net/npm/motion@11.15.0/+esm";

const COCKTAILS = [
  {
    top: "14%",
    left: "5%",
    size: 52,
    delay: 0,
    drift: 16,
    tilt: -14,
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 8h28l-8 28H26L18 8z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <path d="M32 36v14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M24 50h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <circle cx="32" cy="22" r="4" fill="currentColor" opacity=".35"/>
    </svg>`,
  },
  {
    top: "22%",
    right: "6%",
    size: 46,
    delay: 0.8,
    drift: 12,
    tilt: 10,
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 14c0-4 3-6 6-6h12c3 0 6 2 6 6v6c0 8-6 14-12 14S20 28 20 22v-8z" stroke="currentColor" stroke-width="2"/>
      <path d="M32 34v12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="32" cy="48" rx="10" ry="3" stroke="currentColor" stroke-width="2"/>
      <path d="M38 18l6-8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    top: "58%",
    left: "3%",
    size: 40,
    delay: 1.4,
    drift: 10,
    tilt: -8,
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 24h32l-6 22H22L16 24z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <path d="M32 46v6" stroke="currentColor" stroke-width="2"/>
      <circle cx="26" cy="30" r="2" fill="currentColor"/>
      <circle cx="34" cy="34" r="2" fill="currentColor"/>
    </svg>`,
  },
  {
    top: "72%",
    right: "4%",
    size: 44,
    delay: 0.4,
    drift: 14,
    tilt: 12,
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 12h20l-4 26H26L22 12z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <path d="M32 38v10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M26 48h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M40 16l8-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <circle cx="30" cy="24" r="3" fill="currentColor" opacity=".3"/>
    </svg>`,
  },
  {
    bottom: "18%",
    left: "8%",
    size: 36,
    delay: 1.1,
    drift: 11,
    tilt: 6,
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="44" rx="14" ry="5" stroke="currentColor" stroke-width="2"/>
      <path d="M32 44V28" stroke="currentColor" stroke-width="2"/>
      <path d="M20 28h24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M24 28c0-8 4-14 8-14s8 6 8 14" stroke="currentColor" stroke-width="2"/>
    </svg>`,
  },
  {
    bottom: "28%",
    right: "9%",
    size: 38,
    delay: 1.8,
    drift: 9,
    tilt: -10,
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 20h28v4c0 10-7 18-14 18S18 34 18 24v-4z" stroke="currentColor" stroke-width="2"/>
      <path d="M32 42v8" stroke="currentColor" stroke-width="2"/>
      <path d="M24 50h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M36 14l4-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  },
];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function createDecorLayer() {
  if (prefersReducedMotion() || window.innerWidth < 768) return null;

  const layer = document.createElement("div");
  layer.className = "cocktail-decor";
  layer.setAttribute("aria-hidden", "true");

  const items = COCKTAILS.map((item, index) => {
    const el = document.createElement("div");
    el.className = "cocktail-decor__item";
    el.style.width = `${item.size}px`;
    el.style.height = `${item.size}px`;
    if (item.top) el.style.top = item.top;
    if (item.left) el.style.left = item.left;
    if (item.right) el.style.right = item.right;
    if (item.bottom) el.style.bottom = item.bottom;
    el.style.setProperty("--tilt", `${item.tilt}deg`);
    el.innerHTML = item.svg;
    el.dataset.index = String(index);
    layer.appendChild(el);
    return el;
  });

  document.body.appendChild(layer);
  return items;
}

function floatItems(items) {
  items.forEach((el, i) => {
    const config = COCKTAILS[i];
    animate(
      el,
      {
        y: [0, -config.drift, 0],
        rotate: [config.tilt, config.tilt + 6, config.tilt],
      },
      {
        duration: 3.8 + i * 0.35,
        delay: config.delay,
        repeat: Infinity,
        ease: "easeInOut",
      }
    );
  });
}

const items = createDecorLayer();
if (items) floatItems(items);

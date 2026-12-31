/*
 * Draws every stamp on the site and saves it to src/assets/images/stamps.
 *
 * The ink wear is saved into the artwork, because drawing it live in the browser
 * slows phones down. Run this only when a stamp changes or a new one is needed:
 *
 *   npm i --no-save playwright && npx playwright install chromium
 *   node scripts/build-stamps.cjs
 *
 * To add a small stamp, add a line to SMALL with any Phosphor icon name
 * (https://phosphoricons.com), then list it in src/data/stamps.ts.
 */
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");
const { chromium } = require("playwright");

const OUT = path.join(__dirname, "../src/assets/images/stamps");
const ICONS = path.join(__dirname, "../node_modules/@phosphor-icons/core/assets");

// Same values as --color-brand-base and --color-sun-base in global.css.
const NAVY = "#002676";
const GOLD = "#fdb515";

const SHAPES = {
  circle: { h: 300, d: "M150 20a130 130 0 1 1 0 260a130 130 0 1 1 0-260Z" },
  arch: { h: 330, d: "M24 146a126 126 0 0 1 252 0V270a38 38 0 0 1-38 38H62a38 38 0 0 1-38-38Z" },
  square: { h: 300, d: "M72 22H228a50 50 0 0 1 50 50V228a50 50 0 0 1-50 50H72a50 50 0 0 1-50-50V72a50 50 0 0 1 50-50Z" },
};

/** Circles are time with people, the arch is planning, squares are things made. */
const SMALL = [
  { name: "workshop", shape: "circle", icon: "fill/chalkboard-teacher-fill" },
  { name: "talk", shape: "circle", icon: "fill/microphone-stage-fill" },
  { name: "event", shape: "circle", icon: "fill/calendar-dots-fill" },
  { name: "strategy", shape: "arch", icon: "fill/compass-fill" },
  { name: "build", shape: "square", icon: "bold/code-bold" },
  { name: "writing", shape: "square", icon: "fill/pencil-simple-fill" },
];

const person = (x,y,f)=>`<path d="M${x-34} ${y+62}v-14c0-20 14-30 34-30s34 10 34 30v14Z" fill="#fff"/><path d="M${x-34} ${y+62}v-14c0-20 14-30 34-30s34 10 34 30v14Z" fill="${f}"/><circle cx="${x}" cy="${y}" r="17" fill="${f === NAVY ? NAVY :"#fff"}"/>`;

const ILLUSTRATIONS = {
  teach: { shape: "circle", label: "TEACH 01", art: `<g transform="translate(15 6) scale(.9)"><path d="M150 150V222M112 222l18-70M188 222l-18-70"/><rect x="76" y="58" width="148" height="96" rx="5" fill="#fff"/><path d="M94 80h58M94 96h42"/><rect x="164" y="76" width="42" height="58" fill="${GOLD}"/><path d="M94 134l18-18 14 10 22-22" stroke-width="5"/><path d="M10 226H290"/><path d="M213 190l14-44" stroke-width="13"/><circle cx="229" cy="139" r="8" fill="${NAVY}"/>${person(92,164,'url(#ht)')}${person(202,164,NAVY)}${person(147,164,'#fff')}</g>` },
  plan: { shape: "arch", label: "PLAN 02", art: `<path d="M58 116l58-24v116l-58 24Z" fill="#fff"/><path d="M116 92l62 24v116l-62-24Z" fill="url(#ht)"/><path d="M178 116l58-24v116l-58 24Z" fill="#fff"/><path d="M74 204c14-44 34-8 50-36s28-34 72-28" stroke="#fff" stroke-width="12"/><path d="M74 204c14-44 34-8 50-36s28-34 72-28" stroke-dasharray="9 8" stroke-width="5"/><path d="M200 142V70"/><path d="M200 70l42 15-42 16Z" fill="${GOLD}"/><circle cx="196" cy="212" r="42" fill="#fff"/><circle cx="196" cy="212" r="33"/><path d="M214 188l-10 32-16-14Z" fill="${NAVY}"/><path d="M178 236l10-30 16 14Z" fill="${GOLD}"/><path d="M24 264H276"/>` },
  build: { shape: "square", label: "BUILD 03", art: `<rect x="58" y="60" width="150" height="112" rx="8" fill="#fff"/><path d="M58 84h150V68a8 8 0 0 0-8-8H66a8 8 0 0 0-8 8Z" fill="url(#ht)"/><path d="M74 104h46M86 120h50M86 136h28M74 152h20" stroke-width="5"/><rect x="118" y="112" width="128" height="88" rx="8" fill="${NAVY}"/><path d="M160 140l-17 16 17 16M204 140l17 16-17 16M189 134l-14 44" stroke="${GOLD}" stroke-width="6"/><path d="M98 200H266l-10 18H108Z" fill="#fff"/><path d="M24 228H276"/>` },
};

const DEFS = `<defs>
<filter id="ink" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4" result="a"/>
<feDisplacementMap in="SourceGraphic" in2="a" scale="2.16" xChannelSelector="R" yChannelSelector="G" result="s"/>
<feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="9" result="f"/>
<feColorMatrix in="f" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -9 0 0 0 6.644" result="m"/>
<feComposite in="s" in2="m" operator="in" result="p"/>
<feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="21" result="w"/>
<feColorMatrix in="w" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.152 0 0 1.522" result="n"/>
<feComposite in="p" in2="n" operator="in"/></filter>
<filter id="gink" x="-5%" y="-8%" width="110%" height="116%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="7" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="5" xChannelSelector="R" yChannelSelector="G" result="s"/><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2" seed="3" result="f"/><feColorMatrix in="f" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -9 0 0 0 6.75" result="m"/><feComposite in="s" in2="m" operator="in"/></filter>
<pattern id="ht" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 2.5H5" stroke="${NAVY}" stroke-width="1.5"/></pattern>
</defs>`;

const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${DEFS}${body}</svg>`;

function label(shape, h, text) {
  const type = `font-family="Nanum Gothic" font-weight="800" letter-spacing="1.5" fill="${NAVY}" stroke="none" text-anchor="middle"`;
  return shape === "circle"
    ? `<path id="arc" d="M37 150A113 113 0 0 0 263 150" stroke="none"/><text ${type} font-size="17"><textPath href="#arc" startOffset="50%">${text}</textPath></text>`
    : `<text ${type} font-size="19" x="150" y="${h - 43}">${text}</text>`;
}

/** Offset colour, white paper, then everything printed in ink on top. */
function stamp({ shape, art, text, layer = GOLD, small = false }) {
  const { h, d } = SHAPES[shape];
  const inner = `translate(150 ${h / 2}) scale(.925 ${1 - (0.075 * 300) / h}) translate(-150 ${-h / 2})`;
  return svg(300, h, `<clipPath id="clip"><path d="${d}"/></clipPath>
<path d="${d}" fill="${layer}" transform="translate(${small ? "-14 12" : "-17 13"})"/><path d="${d}" fill="#fff"/>
<g filter="url(#ink)" color="${NAVY}" fill="none" stroke="${NAVY}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
<g clip-path="url(#clip)">${art}</g>${text ? label(shape, h, text) : ""}
<path d="${d}" stroke-width="${small ? 14 : 10}"/>${small ? "" : `<path d="${d}" stroke-width="3" transform="${inner}"/>`}</g>`);
}

function icon(file, shape) {
  const body = fs.readFileSync(path.join(ICONS, `${file}.svg`), "utf8").match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1];
  const y = (shape === "arch" ? 165 : 150) - 92;
  return `<g transform="translate(58 ${y}) scale(.72)" fill="currentColor" stroke="none">${body}</g>`;
}

const seal = `<path d="${SHAPES.circle.d}" fill="${GOLD}" transform="translate(-17 13)"/><path d="${SHAPES.circle.d}" fill="#fff"/>
<g filter="url(#ink)"><circle cx="150" cy="150" r="124" fill="${NAVY}"/>
<circle cx="150" cy="150" r="115" fill="none" stroke="#fff" stroke-width="3"/>
<g fill="#fff" font-family="Nanum Gothic" font-weight="800" text-anchor="middle"><text x="150" y="146" font-size="44">NOW</text><text x="150" y="190" font-size="36">BOOKING</text></g></g>`;

const record = `<g filter="url(#ink)" fill="none" stroke="${GOLD}"><circle cx="150" cy="150" r="138" stroke-width="9"/><g stroke-width="2.5"><circle cx="150" cy="150" r="122"/><circle cx="150" cy="150" r="108"/><circle cx="150" cy="150" r="94"/><circle cx="150" cy="150" r="80"/><circle cx="150" cy="150" r="66"/></g><circle cx="150" cy="150" r="48" fill="${GOLD}"/><path d="M150 112v14M150 174v14" stroke="${NAVY}" stroke-width="7"/></g><circle cx="150" cy="150" r="9" fill="${NAVY}"/>`;

const jobs = [
  ...SMALL.map(({ name, shape, icon: file }) => ({ name, width: 240, art: stamp({ shape, art: icon(file, shape), small: true }) })),
  ...Object.entries(ILLUSTRATIONS).map(([name, { shape, label: text, art }]) => ({
    name: `illustrated-${name}`,
    width: 640,
    art: stamp({ shape, art, text, layer: "#fff" }),
  })),
  { name: "now-booking", width: 480, art: svg(300, 300, seal) },
  { name: "record", width: 560, art: svg(300, 300, record) },
  {
    name: "ink-highlight",
    width: 900,
    art: svg(400, 90, `<path d="M5 9L396 4 392 84 8 87Z" fill="${GOLD}" filter="url(#gink)"/>`),
  },
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  // Drawn at half size on a 2x screen, so the wear keeps its grain.
  const page = await browser.newPage({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 2 });
  for (const { name, width, art } of jobs) {
    await page.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nanum+Gothic:wght@800&display=block">
<style>body{margin:0;background:transparent;font-family:"Nanum Gothic";font-weight:800}svg{display:block;width:${width / 2}px}</style>${art}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const png = await page.locator("svg").first().screenshot({ omitBackground: true });
    await sharp(png).webp({ quality: 84, alphaQuality: 90 }).toFile(path.join(OUT, `${name}.webp`));
    console.log(name);
  }
  await browser.close();
})();

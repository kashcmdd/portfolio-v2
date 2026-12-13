/**
 * Renders public/images/og-image.jpg, the 1200x630 card that social feeds show
 * for this site.
 *
 * The card is drawn from the same ingredients as the page — the signature path
 * from Signature.tsx, Newsreader, the paper palette and the flowers — so the
 * preview is not a picture of some other site. Run with `npm run og`.
 */
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const read = (path) => readFileSync(path);
const base64 = (path) => read(path).toString('base64');

const signature = readFileSync('src/components/Signature.tsx', 'utf8').match(/d="([^"]+)"/)?.[1];
if (!signature) throw new Error('could not read the signature path');

const font = (family, style, weight, file) => `
  @font-face {
    font-family: '${family}';
    font-style: ${style};
    font-weight: ${weight};
    src: url(data:font/woff2;base64,${base64(`public/fonts/${file}`)}) format('woff2');
  }`;

const flower = (x, y, size, opacity, blur) => `
  <svg class="flower" viewBox="0 0 100 100" style="left:${x}px;top:${y}px;width:${size}px;height:${size}px;opacity:${opacity};filter:blur(${blur}px)">
    ${[0, 72, 144, 216, 288]
      .map((angle) => `<ellipse cx="50" cy="27" rx="15.5" ry="22" fill="#ff8a2a" transform="rotate(${angle} 50 50)"/>`)
      .join('')}
  </svg>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  ${font('Newsreader', 'normal', 400, 'newsreader-regular.woff2')}
  ${font('Newsreader', 'italic', 400, 'newsreader-italic.woff2')}
  ${font('Inter', 'normal', '100 900', 'inter-variable.woff2')}
  ${font('JetBrains Mono', 'normal', 400, 'jetbrains-mono-regular.woff2')}

  * { box-sizing: border-box; }
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
  body {
    background: #fcfcfc;
    color: #202020;
    font-family: 'Inter', sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  .flower { position: absolute; }

  .inner {
    position: relative;
    z-index: 1;
    height: 100%;
    padding: 92px 80px 0;
    display: flex;
    flex-direction: column;
  }

  .sig {
    width: 464px;
    height: auto;
    color: #202020;
  }

  .line {
    margin: 48px 0 0;
    max-width: 680px;
    font-family: 'Newsreader', Georgia, serif;
    font-size: 49px;
    line-height: 1.22;
    letter-spacing: -0.01em;
  }

  .line em { font-style: italic; }

  .projects {
    margin: 26px 0 0;
    display: flex;
    gap: 26px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #737373;
  }

  .footer {
    position: absolute;
    left: 80px;
    right: 80px;
    bottom: 56px;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding-top: 18px;
    border-top: 1px solid rgba(32, 32, 32, 0.13);
    font-size: 15px;
    color: #737373;
    z-index: 1;
  }

  .footer .url { font-family: 'JetBrains Mono', monospace; font-size: 13px; }
</style>
</head>
<body>
  ${flower(940, -70, 340, 0.3, 26)}
  ${flower(1030, 300, 280, 0.24, 24)}
  ${flower(-70, 380, 240, 0.26, 22)}
  ${flower(760, 470, 120, 0.22, 6)}
  ${flower(120, -60, 90, 0.22, 5)}

  <div class="inner">
    <svg class="sig" viewBox="-59.1 -536.1 3437.2 580.2" role="presentation">
      <path fill="currentColor" d="${signature}"/>
    </svg>

    <p class="line">Bots, dashboards and static sites,<br />built end to end.</p>

    <p class="projects">
      <span>Nebula</span><span>Rainbow Leaderboard</span><span>ScriptForge</span>
    </p>
  </div>

  <div class="footer">
    <span class="url">kashcmdd.github.io/portfolio-v2</span>
    <span>Web designer &amp; Discord bot developer</span>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({
  path: 'public/images/og-image.jpg',
  type: 'jpeg',
  quality: 88,
  clip: { x: 0, y: 0, width: 1200, height: 630 },
});
await browser.close();

console.log('✓ public/images/og-image.jpg');

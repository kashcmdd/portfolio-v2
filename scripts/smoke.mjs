/**
 * Browser smoke test for the built site.
 *
 * Runs against `vite preview`, so it exercises what Pages actually serves:
 * accessibility (axe), the intro's skip rules, reduced motion, the no-JS
 * page, the responsive images, keyboard order and console noise.
 *
 * Run by `npm run check`, which builds first.
 */
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { setTimeout as sleep } from 'node:timers/promises';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);
const AXE = require.resolve('axe-core');

const PORT = 4178;
const URL = `http://localhost:${PORT}/portfolio-v2/`;

const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const server = spawn('node_modules/.bin/vite', ['preview', '--port', String(PORT), '--strictPort'], {
  stdio: 'ignore',
});

const axe = async (page) => {
  await page.addScriptTag({ path: AXE });
  return page.evaluate(() =>
    axe.run(document, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'],
      },
    })
  );
};

const scan = async (browser, label, options) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...options });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  page.on('pageerror', (error) => errors.push(String(error)));

  await page.goto(URL, { waitUntil: 'load' });
  await page.waitForSelector('.shell[data-phase="done"]', { timeout: 20000 });

  const result = await axe(page);
  check(`${label}: axe clean`, result.violations.length === 0,
    result.violations.map((v) => `${v.id}×${v.nodes.length}`).join(', '));

  check(`${label}: no console errors`, errors.length === 0, errors.join(' | '));
  await context.close();
};

let browser;
try {
  for (let attempt = 0; ; attempt += 1) {
    try {
      const response = await fetch(URL);
      if (response.ok) break;
    } catch {
      /* preview is still starting */
    }
    if (attempt > 60) throw new Error('vite preview did not start');
    await sleep(250);
  }

  browser = await chromium.launch();

  await scan(browser, 'light', { colorScheme: 'light' });
  await scan(browser, 'dark', { colorScheme: 'dark' });
  await scan(browser, 'mobile', { colorScheme: 'light', viewport: { width: 390, height: 844 } });

  // The intro plays once, then stays out of the way.
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(URL);
    const first = await page.getAttribute('.shell', 'data-phase');
    await page.waitForSelector('.shell[data-phase="done"]', { timeout: 20000 });
    await page.reload();
    const second = await page.getAttribute('.shell', 'data-phase');
    check('intro: plays on first load', first === 'intro', first);
    check('intro: skipped on reload', second === 'done', second);
    await context.close();
  }

  // A deep link should not start with the sequence.
  {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(`${URL}#writing`);
    const phase = await page.getAttribute('.shell', 'data-phase');
    check('intro: skipped for a deep link', phase === 'done', phase);
    await context.close();
  }

  // Reduced motion: nothing animates, everything readable.
  {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(URL);
    await sleep(300);
    const state = await page.evaluate(() => ({
      petals: document.querySelector('.petals').getAnimations().length,
      hiddenWords: [...document.querySelectorAll('.word')].filter(
        (word) => getComputedStyle(word).visibility !== 'visible'
      ).length,
      hiddenSections: [...document.querySelectorAll('.section')].filter(
        (section) => getComputedStyle(section).visibility !== 'visible'
      ).length,
    }));
    check('reduced motion: no flower animation', state.petals === 0, String(state.petals));
    check('reduced motion: all copy visible', state.hiddenWords === 0 && state.hiddenSections === 0);
    await context.close();
  }

  // Without JavaScript the page still has its content and a heading.
  {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(URL);
    const state = await page.evaluate(() => ({
      h1: document.querySelector('.noscript h1')?.textContent?.trim() ?? '',
      entries: document.querySelectorAll('.noscript a[href*="/projects/"], .noscript a[href*="/journal/"]').length,
    }));
    check('no-JS: has an h1', state.h1 === 'kashhcmd', state.h1);
    check('no-JS: lists every entry', state.entries >= 12, String(state.entries));
    await context.close();
  }

  // Responsive images: the browser should choose the small variant for rows.
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(URL);
    await page.waitForSelector('.shell[data-phase="done"]', { timeout: 20000 });
    const picked = await page.$$eval('.work-frame img', (images) =>
      images.map((image) => image.currentSrc.split('/').pop())
    );
    check('images: lead uses the 592 variant', picked[0]?.includes('-592.'), picked[0]);
    check('images: rows use the 208 variant', picked.slice(1).every((src) => src.includes('-208.')), picked.slice(1).join(', '));
    await context.close();
  }

  // During the intro, nothing invisible should take focus.
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(URL);
    // React has to mount before there is anything to focus.
    await page.waitForSelector('.shell[data-phase="intro"]', { timeout: 10000 });
    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => document.activeElement.className);
    await page.keyboard.press('Tab');
    const second = await page.evaluate(() => document.activeElement.className);
    check('intro: tab order skips hidden content', first === 'skip-link' && second === 'intro-button', `${first} → ${second}`);
    await context.close();
  }

  // No horizontal scroll on the narrowest screen worth supporting.
  {
    const context = await browser.newContext({ viewport: { width: 320, height: 800 } });
    const page = await context.newPage();
    await page.goto(URL);
    await page.waitForSelector('.shell[data-phase="done"]', { timeout: 20000 });
    const width = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    check('320px: no horizontal overflow', width.scroll === width.client, `${width.scroll}/${width.client}`);
    await context.close();
  }
} catch (error) {
  console.error(`✗ ${error.message}`);
  failures.push('run');
} finally {
  await browser?.close();
  server.kill();
}

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed.`);
  process.exit(1);
}
console.log('\nAll smoke checks passed.');

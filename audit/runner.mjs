import { chromium } from 'playwright';
import axe from 'axe-core';
import { createHash } from 'node:crypto';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const output = process.env.AUDIT_OUTPUT || 'evidence';
const startedAt = new Date().toISOString();
const states = [
  { name: 'cover-like', width: 430, height: 932 },
  { name: 'intermediate-width', width: 657, height: 932 },
  { name: 'open-like', width: 884, height: 932 }
];
const manifest = {
  schemaVersion: 1,
  evidenceClass: 'chromium-emulation',
  runStatus: 'running',
  target: { origin: '', paths: [] },
  environment: { browser: 'Chromium', version: '', runner: 'GitHub Actions ubuntu-latest', hardware: false },
  startedAt,
  finishedAt: null,
  captures: [],
  findings: [],
  axe: []
};
let failed = false;
let browser;
function withTimeout(promise, ms, label) { let timer; return Promise.race([promise, new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(label + ' timed out')), ms); })]).finally(() => clearTimeout(timer)); }
function assertTarget(response, page, expected) { assert(response && response.status() >= 200 && response.status() < 300, 'Page returned a non-success HTTP status'); const final = new URL(page.url()); assert(final.href === expected, 'Page redirected away from the requested path'); return { status: response.status(), finalUrl: final.href }; }

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
function issue(path, state, rule, severity, details) {
  manifest.findings.push({ path, state, rule, severity, details: String(details).slice(0, 600) });
}
function validateInputs() {
  const url = new URL(process.env.AUDIT_TARGET_URL || '');
  assert(url.protocol === 'https:', 'Target must use HTTPS');
  assert(url.hostname.endsWith('.vercel.app') && url.hostname.length > '.vercel.app'.length, 'Target must be a Vercel deployment host');
  assert(!url.username && !url.password && !url.port, 'Credentials and custom ports are forbidden');
  assert(url.pathname === '/' && !url.search && !url.hash, 'Provide an origin only; use paths_json for pages');
  const raw = JSON.parse(process.env.AUDIT_PATHS_JSON || '["/"]');
  assert(Array.isArray(raw) && raw.length > 0 && raw.length <= 6, 'Supply 1 to 6 paths');
  const paths = raw.map((path) => {
    assert(typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') && path.length <= 200, 'Each path must be a short absolute path');
    const resolved = new URL(path, url);
    assert(resolved.origin === url.origin && !resolved.search && !resolved.hash, 'Paths must stay on origin without query or fragment');
    assert(resolved.pathname === path, 'Paths must be normalized');
    return path;
  });
  assert(new Set(paths).size === paths.length, 'Duplicate paths are forbidden');
  manifest.target = { origin: url.origin, paths };
  return { origin: url.origin, paths };
}
async function saveManifest(final = false) {
  await mkdir(output, { recursive: true });
  manifest.finishedAt = new Date().toISOString();
  manifest.runStatus = final && !failed ? 'complete' : (manifest.captures.length ? 'partial' : 'blocked');
  await writeFile(join(output, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
}
async function audit() {
  const { origin, paths } = validateInputs();
  browser = await chromium.launch({ headless: true });
  manifest.environment.version = browser.version();
  const context = await browser.newContext({
    serviceWorkers: 'block',
    bypassCSP: true,
    acceptDownloads: false,
    reducedMotion: 'reduce',
    locale: 'en-US',
    colorScheme: 'light'
  });
  await context.route('**/*', async (route) => {
    let allowed = false;
    try {
      const requestUrl = new URL(route.request().url());
      allowed = requestUrl.origin === origin && requestUrl.protocol === 'https:';
    } catch {}
    if (allowed) await route.continue();
    else await route.abort('blockedbyclient');
  });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  const consoleErrors = [];
  page.on('pageerror', (error) => consoleErrors.push(String(error)));
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  context.on('page', (candidate) => { if (candidate !== page) candidate.close().catch(() => {}); });
  for (let pathIndex = 0; pathIndex < paths.length; pathIndex++) {
    const path = paths[pathIndex];
    for (const state of states) {
      consoleErrors.length = 0;
      await page.setViewportSize({ width: state.width, height: state.height });
      try {
        const response = await page.goto(origin + path, { waitUntil: 'domcontentloaded', timeout: 15000 });
        await withTimeout(page.evaluate(() => document.fonts.ready), 5000, 'Fonts');
        await page.waitForTimeout(350);
        const navigation = assertTarget(response, page, origin + path);
        const checks = await page.evaluate(() => {
          const doc = document.documentElement;
          const controls = [...document.querySelectorAll('button, a, input, select, textarea')];
          const tinyTargets = controls.filter((element) => {
            const rect = element.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0 && (rect.width < 24 || rect.height < 24);
          }).length;
          return {
            title: document.title,
            horizontalOverflow: doc.scrollWidth > window.innerWidth + 1,
            scrollWidth: doc.scrollWidth,
            viewportWidth: window.innerWidth,
            tinyTargets,
            controls: controls.length,
            headings: document.querySelectorAll('h1').length
          };
        });
        if (checks.horizontalOverflow) issue(path, state.name, 'horizontal-overflow', 'warning', 'Document width ' + checks.scrollWidth + 'px exceeds viewport ' + checks.viewportWidth + 'px');
        if (checks.tinyTargets) issue(path, state.name, 'small-targets', 'warning', checks.tinyTargets + ' controls have a dimension below 24px');
        if (checks.headings === 0) issue(path, state.name, 'missing-h1', 'warning', 'No h1 element found');
        for (const error of consoleErrors.slice(0, 10)) issue(path, state.name, 'browser-console', 'warning', error);
        try {
          await page.addScriptTag({ content: axe.source });
          const results = await withTimeout(page.evaluate(async () => window.axe.run(document, { resultTypes: ['violations'] })), 15000, 'Axe');
          manifest.axe.push({
            path,
            state: state.name,
            violations: results.violations.map((violation) => ({
              id: violation.id,
              impact: violation.impact,
              description: violation.description,
              nodes: violation.nodes.length
            }))
          });
          for (const violation of results.violations) issue(path, state.name, 'axe:' + violation.id, violation.impact === 'critical' ? 'critical' : 'warning', violation.description + ' (' + violation.nodes.length + ' nodes)');
        } catch (error) {
          issue(path, state.name, 'axe-runner', 'error', error);
          failed = true;
        }
        const screenshot = 'screenshots/capture-' + String(pathIndex).padStart(2, '0') + '-' + state.name + '.png';
        const full = join(output, screenshot);
        await mkdir(join(output, 'screenshots'), { recursive: true });
        await page.screenshot({ path: full, fullPage: false, animations: 'disabled', timeout: 10000 });
        const sha256 = createHash('sha256').update(await readFile(full)).digest('hex');
        manifest.captures.push({
          path,
          state: state.name,
          status: navigation.status,
          finalUrl: navigation.finalUrl,
          viewport: { width: state.width, height: state.height },
          screenshot,
          sha256,
          title: checks.title
        });
        await saveManifest();
      } catch (error) {
        issue(path, state.name, 'audit-error', 'error', error);
        failed = true;
      }
    }
  }
  for (let pathIndex = 0; pathIndex < paths.length; pathIndex++) {
    const path = paths[pathIndex];
    try {
      await page.setViewportSize({ width: states[0].width, height: states[0].height });
      const response = await page.goto(origin + path, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await page.waitForTimeout(350);
      const navigation = assertTarget(response, page, origin + path);
      const editable = page.locator('input[type="text"]:not([readonly]):not([disabled]):visible, input[type="search"]:not([readonly]):not([disabled]):visible, input:not([type]):not([readonly]):not([disabled]):visible, textarea:not([readonly]):not([disabled]):visible').first();
      const hasEditable = await editable.count() > 0;
      const marker = 'audit-state-' + String(pathIndex);
      let originalValue = '';
      if (hasEditable) {
        originalValue = await editable.inputValue();
        await editable.fill(marker);
      }
      const initialScroll = await page.evaluate(() => {
        window.scrollTo(0, Math.floor((document.documentElement.scrollHeight - innerHeight) * 0.3));
        return window.scrollY;
      });
      for (const state of [states[2], states[0]]) {
        await page.setViewportSize({ width: state.width, height: state.height });
        await page.waitForTimeout(350);
        const transitionState = state.name === 'open-like' ? 'cover-to-open-transition' : 'open-to-cover-transition';
        if (hasEditable && await editable.inputValue() !== marker) issue(path, transitionState, 'input-state-lost', 'critical', 'Text input value did not survive viewport resize');
        const scroll = await page.evaluate(() => window.scrollY);
        const scrollable = await page.evaluate(() => document.documentElement.scrollHeight > innerHeight + 50);
        if (initialScroll > 50 && scrollable && scroll < 1) issue(path, transitionState, 'scroll-state-lost', 'warning', 'Scroll position returned to top during viewport resize');
        const screenshot = 'screenshots/capture-' + String(pathIndex).padStart(2, '0') + '-' + transitionState + '.png';
        const full = join(output, screenshot);
        await page.screenshot({ path: full, fullPage: false, animations: 'disabled', timeout: 10000 });
        manifest.captures.push({
          path,
          state: transitionState,
          status: navigation.status,
          finalUrl: navigation.finalUrl,
          viewport: { width: state.width, height: state.height },
          screenshot,
          sha256: createHash('sha256').update(await readFile(full)).digest('hex'),
          title: await page.title()
        });
        await saveManifest();
      }
      if (hasEditable) await editable.fill(originalValue);
      else issue(path, 'cover-to-open-transition', 'no-editable-input', 'info', 'No editable text input was available for state preservation check');
    } catch (error) {
      issue(path, 'viewport-transition', 'transition-error', 'error', error);
      failed = true;
    }
  }
  await context.close();
}
try {
  await audit();
} catch (error) {
  issue('', '', 'runner-error', 'error', error);
  failed = true;
} finally {
  if (browser) await browser.close().catch(() => {});
  await saveManifest(true);
}
if (failed) process.exitCode = 1;

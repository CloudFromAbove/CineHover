// Run with node --test tests/hover.cjs after installing Playwright and Chromium.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const asset = file => path.join(__dirname, '../Jellyfin.Plugin.CinemaHover', file);
const panel = '.jf-hoverTrailer.jf-hover-visible';
let browser;

before(async () => {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
});
after(async () => browser?.close());

async function fixture(t, options = {}, admin = false) {
    const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
    page.setDefaultTimeout(3500);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    t.after(async () => {
        await page.close();
        assert.deepEqual(errors, []);
    });
    let config = { Enabled: true, OpenDelay: 40, CloseDelay: 40,
        EnableLocalTrailers: true, HoverZIndex: 9000, ...options };
    const html = admin
        ? fs.readFileSync(asset('Pages/cinemahover.html'), 'utf8').replace(/<script[^>]*><\/script>/g, '')
        : `<style>
            body { display:flex; gap:10px; margin:150px; }
            .card { position:relative; width:160px; height:275px; }
            .cardImageContainer, .cardOverlayContainer { position:absolute; inset:0; }
           </style>
           <div class="card" data-id="film" data-type="Movie">
              <a class="cardImageContainer" href="#/details?id=film">Film</a>
           </div>
           <div class="card" data-id="series" data-type="Series">
              <a class="cardImageContainer" href="#/details?id=series">Series</a>
              <div class="cardOverlayContainer"></div>
           </div>
           <div class="card" data-id="episode" data-type="Episode">
              <a class="cardImageContainer" href="#/details?id=episode">Episode</a>
           </div>`;
    await page.route('**/*', route => {
        const req = route.request();
        const url = new URL(req.url());
        if (url.pathname === '/') return route.fulfill({ contentType: 'text/html', body: html });
        if (url.pathname === '/CinemaHover/config') {
            if (req.method() === 'POST') config = req.postDataJSON();
            return route.fulfill({ json: config });
        }
        return route.abort();
    });
    await page.goto('http://cinehover.test/');
    await page.evaluate(() => {
        window.ApiClient = {
            getUrl: path => new URL('/' + path, location.origin).href,
            getJSON: url => fetch(url).then(r => r.json()),
            ajax: async opts => {
                const response = await fetch(opts.url, {
                    method: opts.type, body: opts.data, headers: { 'Content-Type': opts.contentType }
                });
                if (!response.ok) throw new Error('Unable to save');
            }
        };
    });
    if (admin) {
        await page.addScriptTag({ path: asset('Pages/cinemahover.js') });
        await page.waitForFunction(() => document.getElementById('Enabled').checked);
        return { page, config: () => config };
    }
    await page.evaluate(() => {
        const items = {
            film: { Name: 'Film', Type: 'Movie' },
            series: { Name: 'Series', Type: 'Series', Overview: 'Synopsis', ProductionYear: 2020 },
            episode: { Name: 'Pilot', Type: 'Episode', SeriesName: 'Series <X>', SeriesId: 'series',
                ParentIndexNumber: 0, IndexNumber: 2, ImageTags: { Primary: 'still' } }
        };
        window.ApiClient = {
            ...window.ApiClient,
            getCurrentUserId: () => 'user',
            getItem: async (_, id) => ({ Id: id, ...items[id] }),
            getLocalTrailers: async (_, id) => id === 'film' ? [{ Id: 'clip' }] : [],
            getImageUrl: (id, opts) => '/Items/' + id + '/Images/' + opts.type
        };
        window.cardClicks = 0;
        document.querySelectorAll('.card').forEach(el => {
            el.addEventListener('click', () => window.cardClicks++);
        });
    });
    await page.addStyleTag({ path: asset('Web/cinema-hover.css') });
    await page.addScriptTag({ path: asset('Web/cinema-hover.client.js') });
    await page.waitForSelector('[data-hover-bound]', { state: 'attached' });
    return page;
}

async function open(page, x) {
    await page.mouse.move(x, 210);
    await page.waitForSelector(panel);
    await page.waitForFunction(sel => getComputedStyle(document.querySelector(sel))?.opacity === '1', panel);
    await page.locator(panel).evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
}

async function leave(page) {
    await page.mouse.move(1100, 710);
    await page.waitForSelector(panel, { state: 'detached' });
    await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished)));
}

test('#1 closed panels release the pointer', async t => {
    const page = await fixture(t);
    await open(page, 220);
    await leave(page);
    assert.equal(await page.evaluate(() => !!document.elementFromPoint(220, 210).closest('.card')), true);
});

test('#1 sound and right edge stay on the original card after reopening', async t => {
    const page = await fixture(t);
    await open(page, 220);
    await leave(page);
    await page.locator('[data-id=series]').evaluate(el => { el.style.zIndex = '1200'; });
    await open(page, 220);
    const box = await page.locator(panel + ' .jf-hover-sound').boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    assert.equal(await page.evaluate(() => window.cardClicks), 0);
    assert.equal(await page.locator(panel + ' video').evaluate(el => el.muted), false);
    await page.mouse.click(410, 195);
    await page.waitForURL('**/#/details?id=film');
    assert.equal(await page.evaluate(() => window.cardClicks), 0);
});

test('#6 mixed library with ordinary card overlays and episode stills', async t => {
    const page = await fixture(t);
    await open(page, 390);
    assert.match(await page.locator(panel).textContent(), /Synopsis/);
    await leave(page);
    await open(page, 570);
    const text = await page.locator(panel).textContent();
    assert.match(text, /Series <X>/);
    assert.match(text, /S00E02/);
    assert.match(text, /Pilot/);
    assert.match(await page.locator(panel + ' .jf-hover-backdrop').evaluate(el => el.style.backgroundImage),
        /episode\/Images\/Primary/);
    await page.mouse.click(570, 210);
    await page.waitForURL('**/#/details?id=episode');
});

test('#7 light by default, dark when enabled', async t => {
    for (const [options, expected] of [[{}, 'rgb(255, 255, 255)'], [{ DarkMode: true }, 'rgb(25, 26, 30)']]) {
        const page = await fixture(t, options);
        await open(page, 220);
        assert.equal(await page.locator(panel + ' .jf-hover-inner').evaluate(el =>
            getComputedStyle(el).backgroundColor), expected);
        assert.equal(await page.locator(panel + ' .jf-hover-media .jf-hover-title').count(),
            options.DarkMode ? 1 : 0);
        await page.locator(panel + ' .jf-hover-sound').click();
        assert.equal(await page.locator(panel + ' video').evaluate(el => el.muted), false);
    }
});

test('#7 dark preference survives the settings form', async t => {
    const { page, config } = await fixture(t, { InterfaceLanguage: 'en', DarkMode: true }, true);
    assert.equal(await page.isChecked('#DarkMode'), true);
    await page.uncheck('#DarkMode');
    const saved = page.waitForResponse(r => r.request().method() === 'POST');
    await page.locator('form').evaluate(form => form.requestSubmit());
    await saved;
    assert.equal(config().DarkMode, false);
});

test('#6 reused card loads its new item and preserves the details link', async t => {
    const page = await fixture(t);
    await open(page, 220);
    await leave(page);
    await page.locator('[data-id=film]').evaluate(card => {
        card.dataset.id = 'episode';
        card.dataset.type = 'Episode';
        card.innerHTML = '<div class="cardImageContainer"></div><a href="#/details?id=episode">Details</a>';
    });
    await open(page, 220);
    assert.match(await page.locator(panel).textContent(), /Pilot/);
    await page.mouse.click(220, 210);
    await page.waitForURL('**/#/details?id=episode');
});

test('modal and mobile layouts suppress previews', async t => {
    const page = await fixture(t);
    await page.locator('[data-id=series]').evaluate(el => el.setAttribute('role', 'dialog'));
    await page.mouse.move(390, 210);
    await page.waitForTimeout(250);
    assert.equal(await page.locator(panel).count(), 0);
    await page.setViewportSize({ width: 650, height: 800 });
    await page.mouse.move(220, 210);
    await page.waitForTimeout(250);
    assert.equal(await page.locator('.jf-hoverTrailer').count(), 0);
});

test('all translations cover the form and persist the loader setting', async t => {
    const { page, config } = await fixture(t, { AutoRegisterWithJavaScriptInjector: true }, true);
    const locales = ['fr', 'en', 'es', 'de', 'it', 'pt', 'nl', 'pl', 'ru', 'ar', 'zh', 'ja', 'ko'];
    const translations = new Set();
    for (const code of locales) {
        await page.locator('#InterfaceLanguage').selectOption(code, { force: true });
        await page.locator('#NativeLanguage').selectOption(code, { force: true });
        assert.equal(await page.locator('#cinemaHoverConfigPage').getAttribute('lang'), code);
        assert.equal(await page.locator('#cinemaHoverConfigPage').getAttribute('dir'), code === 'ar' ? 'rtl' : 'ltr');
        assert.equal(await page.locator('[data-i18n]').evaluateAll(nodes => nodes.every(n => n.textContent.trim())), true);
        translations.add((await page.locator('[data-i18n]').allTextContents()).join('|'));
    }
    assert.equal(translations.size, locales.length);
    await page.evaluate(() => {
        document.querySelector('#AutoRegisterWithJavaScriptInjector').checked = false;
        document.querySelector('form').requestSubmit();
    });
    await page.waitForFunction(() => document.querySelector('#cinemaHoverStatus').textContent);
    assert.equal(config().AutoRegisterWithJavaScriptInjector, false);
    assert.equal(config().NativeLanguage, 'ko');
    assert.equal(config().InterfaceLanguage, 'ko');
});

test('new cards, regional locales and track badges work without a page reload', async t => {
    const page = await fixture(t, { InterfaceLanguage: 'auto', NativeLanguage: 'auto' });
    await page.evaluate(() => {
        document.documentElement.lang = 'es-MX';
        window.ApiClient.getItem = async () => ({ Id: 'film', Type: 'Movie', Name: 'Sol', OriginalLanguage: 'eng',
            MediaStreams: [{ Type: 'Audio', Language: 'eng' }, { Type: 'Subtitle', Language: 'spa' }] });
        document.querySelector('[data-id=film]').replaceWith(document.querySelector('[data-id=film]').cloneNode(true));
        document.querySelector('[data-id=film]').removeAttribute('data-hover-bound');
    });
    await page.addScriptTag({ path: asset('Web/cinema-hover.client.js') });
    await page.waitForSelector('[data-id=film][data-hover-bound]');
    await page.evaluate(() => {
        const card = document.querySelector('[data-id=film]');
        const late = card.cloneNode(true);
        late.removeAttribute('data-hover-bound');
        card.replaceWith(late);
    });
    await page.waitForSelector('[data-id=film][data-hover-bound]');
    await open(page, 220);
    assert.equal(await page.locator(panel).getAttribute('lang'), 'es');
    assert.match(await page.locator(panel).textContent(), /Subtítulos/);
});

test('account changes discard cached previews and off-site artwork', async t => {
    const page = await fixture(t);
    await open(page, 220);
    await leave(page);
    await page.evaluate(() => {
        window.ApiClient.getCurrentUserId = () => 'viewer';
        window.ApiClient.getItem = async () => ({ Id: 'film', Name: 'New viewer', Type: 'Movie', ImageTags: { Primary: 'still' } });
        window.ApiClient.getImageUrl = () => 'https://artwork.invalid/image.jpg';
    });
    await open(page, 220);
    assert.match(await page.locator(panel).textContent(), /New viewer/);
    assert.equal(await page.locator(panel + ' video').getAttribute('poster'), '');
});

test('failed save is visible and keeps the previous configuration', async t => {
    const { page, config } = await fixture(t, { InterfaceLanguage: 'en', DarkMode: true }, true);
    await page.evaluate(() => { window.ApiClient.ajax = async () => { throw new Error(); }; });
    await page.uncheck('#DarkMode');
    await page.locator('form').evaluate(form => form.requestSubmit());
    assert.match(await page.locator('#cinemaHoverStatus').textContent(), /Unable to save/);
    assert.equal(config().DarkMode, true);
});

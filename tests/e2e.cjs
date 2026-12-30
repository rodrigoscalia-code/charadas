const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const shots = process.env.SHOTS;

(async () => {
  const server = http.createServer((q, s) => {
    const f = path.join(root, q.url === '/' ? 'index.html' : q.url.split('?')[0]);
    if (!fs.existsSync(f)) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { 'content-type': types[path.extname(f)] || 'text/plain' });
    s.end(fs.readFileSync(f));
  }).listen(0);
  const url = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch();
  const errors = [];
  const open = async () => {
    const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true })).newPage();
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => m.type() === 'error' && errors.push(m.text()));
    page.setDefaultTimeout(5000);
    await page.clock.install();
    await page.goto(url);
    return page;
  };
  const tilt = (page, beta, gamma) => page.evaluate(([beta, gamma]) =>
    dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 0, beta, gamma })), [beta, gamma]);
  const shot = (page, name) => shots && page.screenshot({ path: `${shots}/${name}.png` });
  const bg = page => page.evaluate(() => document.body.dataset.color || '');
  const FOREHEAD = [0, -88], UP = [0, -30], DOWN = [180, -30];

  const comSensor = async () => {
  const p = await open();
  await shot(p, '1-inicio');
  await p.locator('.card').first().click();
  await tilt(p, 60, 0);
  await p.getByText('Coloque o celular na testa').waitFor();
  await shot(p, '2-preparo');
  await tilt(p, ...FOREHEAD); await p.clock.runFor(900); await tilt(p, ...FOREHEAD);
  assert.equal(await p.locator('#count').innerText(), '3');
  await p.clock.runFor(3100);
  const first = await p.locator('#word').innerText();
  assert.ok(first.length > 1);
  await shot(p, '3-palavra');
  await tilt(p, ...FOREHEAD); await tilt(p, ...UP);
  assert.equal(await bg(p), 'correct');
  await shot(p, '4-acerto');
  await p.clock.runFor(700); await tilt(p, ...UP);
  assert.equal(await bg(p), 'correct');
  await tilt(p, ...FOREHEAD); await p.clock.runFor(50);
  assert.equal(await bg(p), '');
  assert.notEqual(await p.locator('#word').innerText(), first);
  await tilt(p, ...DOWN);
  assert.equal(await bg(p), 'pass');
  await shot(p, '5-passou');
  await p.clock.runFor(700); await tilt(p, ...FOREHEAD); await p.clock.runFor(50);

  // Pausa
  await p.locator('#play').click();
  const t = await p.locator('#time').innerText();
  await shot(p, '6-pausa');
  await p.clock.runFor(5000);
  assert.equal(await p.locator('#time').innerText(), t);
  await p.getByRole('button', { name: 'Continuar' }).click();
  await tilt(p, ...FOREHEAD); await p.clock.runFor(900); await tilt(p, ...FOREHEAD);
  await p.clock.runFor(3100);
  await tilt(p, ...FOREHEAD); await tilt(p, ...UP);
  assert.equal(await bg(p), 'correct');
  await p.clock.runFor(700); await tilt(p, ...FOREHEAD);
  await p.clock.runFor(61000);
  assert.equal(await p.locator('#score').innerText(), '2');
  assert.equal(await p.locator('#list li').count(), 4);
  await shot(p, '7-resultado');

  };

  const comBotoes = async () => {
  const p = await open();
  await p.getByRole('button', { name: '90 s' }).click();
  await p.locator('.card').nth(1).click();
  await p.clock.runFor(2100);
  await p.getByRole('button', { name: 'Jogar com botões' }).click();
  await p.clock.runFor(3100);
  await shot(p, '8-botoes');
  await p.getByRole('button', { name: 'Acertou' }).click();
  assert.equal(await bg(p), 'correct');
  await p.clock.runFor(800);
  assert.equal(await bg(p), '');
  await p.getByRole('button', { name: 'Passou' }).click();
  await p.clock.runFor(91000);
  assert.equal(await p.locator('#score').innerText(), '1');
  await p.getByRole('button', { name: 'Categorias' }).click();
  await p.reload();
  assert.equal(await p.getByRole('button', { name: '90 s' }).getAttribute('aria-pressed'), 'true');

  };

  // Espiritismo: a dica aparece no jogo e no resultado
  const dicas = async () => {
    const p = await open();
    await p.evaluate(async () => {
      const { categories } = await import('/js/words.js');
      const words = categories.find(c => c.id === 'espiritismo').words;
      localStorage.setItem('charadas.used.espiritismo', JSON.stringify(words.filter(w => !w.startsWith('1857'))));
    });
    await p.locator('.card').last().click();
    await tilt(p, ...FOREHEAD); await p.clock.runFor(900); await tilt(p, ...FOREHEAD);
    await p.clock.runFor(3100);
    assert.equal(await p.locator('#word').innerText(), '1857');
    assert.equal(await p.locator('#hint').innerText(), 'O Livro dos Espíritos');
    await shot(p, '10-dica');
    await p.clock.runFor(61000);
    assert.match(await p.locator('#list li').first().innerText(), /1857\s+O Livro dos Espíritos/);
    await shot(p, '11-dica-resultado');
  };

  // Início: as 16 categorias aparecem sem rolar nos iPhones maiores, e o tempo fica sempre à vista, e o som liga e desliga
  const inicio = async () => {
    for (const [width, height] of [[390, 844], [375, 667], [430, 932]]) {
      const p = await (await browser.newContext({ viewport: { width, height } })).newPage();
      p.setDefaultTimeout(5000);
      await p.goto(url);
      assert.equal(await p.locator('.card svg').count(), 16);
      if (height > 800) assert.ok(await p.evaluate(() => document.documentElement.scrollHeight <= innerHeight), `rola em ${width}x${height}`);
      assert.ok(await p.evaluate(() => document.getElementById('times').getBoundingClientRect().bottom <= innerHeight), 'tempo fora da tela');
      assert.ok(await p.evaluate(() => [...document.querySelectorAll('.card')].every(c => c.scrollWidth <= c.clientWidth && c.scrollHeight <= c.clientHeight)));
      if (width === 375) await shot(p, '9-inicio-pequeno');
      await p.getByRole('button', { name: 'Desligar som' }).click();
      await p.getByRole('button', { name: 'Ligar som' }).waitFor();
    }
  };

  // Todas as palavras cabem, inclusive em iPhone pequeno
  const palavrasCabem = async () => {
    const p = await (await browser.newContext({ viewport: { width: 667, height: 375 } })).newPage();
    await p.goto(url);
    const bad = await p.evaluate(async () => {
      const { categories } = await import('/js/words.js');
      const { parseCard } = await import('/js/card.js');
      document.getElementById('home').hidden = true;
      const stage = document.getElementById('stage'), box = document.getElementById('wordbox'), word = document.getElementById('word'), hint = document.getElementById('hint');
      stage.hidden = false; stage.dataset.view = 'play';
      const out = [];
      for (const c of categories) for (const w of c.words) {
        const card = parseCard(w);
        word.textContent = card.word; hint.textContent = card.hint; word.style.fontSize = '50px';
        if (word.scrollWidth > box.clientWidth || word.offsetHeight + hint.offsetHeight > box.clientHeight) out.push(w);
      }
      return out;
    });
    assert.deepEqual(bad, []);
  };

  await Promise.all([comSensor(), comBotoes(), dicas(), inicio(), palavrasCabem()]);

  // Sem internet: com o servidor desligado, o app abre e joga
  const off = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  off.setDefaultTimeout(5000);
  await off.goto(url);
  await off.evaluate(() => new Promise(r => navigator.serviceWorker.controller ? r() : navigator.serviceWorker.addEventListener('controllerchange', r)));
  server.close(); server.closeAllConnections();
  await off.reload();
  assert.equal(await off.locator('.card').count(), 16);
  await off.locator('.card').last().click();
  await off.getByText('Coloque o celular na testa').waitFor();
  assert.deepEqual(errors, []);
  await browser.close();
  console.log('e2e ok');
})().catch(e => { console.error(e); process.exit(1); });

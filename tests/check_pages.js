// Opens every page of the website on a computer, a tablet and a phone, by day, by night and with less motion, and reports what is wrong:
// mistakes in scripts, files that are missing, pages that are too wide, and whatever axe-core finds against WCAG 2.2 AA.
// It changes nothing and sends no message. docs/publishing.md says what it needs.
const http = require('http'), fs = require('fs'), path = require('path');
const {chromium} = require('playwright');
const AXE = require.resolve('axe-core/axe.min.js');
const ROOT = path.join(__dirname, '..');
const KINDS = {html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', webp: 'image/webp', png: 'image/png',
	svg: 'image/svg+xml', woff2: 'font/woff2', mp4: 'video/mp4'};
const SCREENS = [[1440, 'light'], [1280, 'dark'], [820, 'dark'], [390, 'light'], [390, 'dark'], [320, 'light'], [1280, 'light', 'reduce'],
	[390, 'light', 'reduce']];
const RULES = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'];

const server = http.createServer((ask, reply) => {
	const file = path.join(ROOT, decodeURIComponent(ask.url.split('?')[0]).replace(/\/$/, '/index.html'));
	if (!file.startsWith(ROOT) || !fs.existsSync(file)) return reply.writeHead(404).end();
	reply.writeHead(200, {'Content-Type': KINDS[path.extname(file).slice(1)] ?? 'text/plain'});
	fs.createReadStream(file).pipe(reply);
});

const check = async page => {
	await page.addScriptTag({path: AXE});
	return page.evaluate(async rules => {
		const found = await axe.run(document.querySelector('dialog[open]') ?? document, {runOnly: rules});
		return found.violations.map(one => `${one.id}: ${one.nodes[0].target} ${one.nodes[0].any[0]?.message ?? ''}`);
	}, RULES);
};

server.listen(0, '127.0.0.1', async () => {
	const address = `http://127.0.0.1:${server.address().port}/`, pages = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/site.json'))).pages;
	const browser = await chromium.launch();
	let wrong = 0;
	const tell = (where, what) => { wrong++; console.log(`${where}: ${what}`); };
	for (const [width, colorScheme, reducedMotion] of SCREENS) {
		const context = await browser.newContext({viewport: {width, height: 800}, colorScheme, reducedMotion: reducedMotion ?? 'no-preference'});
		const page = await context.newPage();
		let where = '';
		page.on('pageerror', error => tell(where, error.message));
		page.on('console', line => ['error', 'warning'].includes(line.type()) && tell(where, line.text()));
		page.on('response', reply => reply.status() >= 400 && tell(where, `${reply.status()} ${reply.url()}`));
		for (const id of pages) {
			where = `${id}, ${width} wide, ${colorScheme}${reducedMotion ? ', less motion' : ''}`;
			await page.goto(`${address}#${id}`);
			await page.waitForSelector(`#${id}.on`);
			// Once down the page, so that everything arrives, loads and plays.
			await page.evaluate(async () => {
				for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(done => setTimeout(done, 60)); }
				for (const one of document.querySelectorAll('details')) one.open = true;
			});
			await page.waitForTimeout(1200);
			for (const problem of await check(page)) tell(where, problem);
			if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) tell(where, 'is wider than the window');
			const films = await page.evaluate(() => [...document.querySelectorAll('article.on .film')]
				.filter(film => film.flight && !film.flight.clip).length);
			if (films) tell(where, `${films} flights didn't play`);
		}
		if (width < 960) {
			where = `menu, ${width} wide, ${colorScheme}`;
			await page.click('.menu');
			await page.waitForTimeout(700);
			for (const problem of await check(page)) tell(where, problem);
			await page.keyboard.press('Escape');
		}
		where = `contact form, ${width} wide, ${colorScheme}`;
		await page.goto(`${address}#support`);
		await page.click('#support.on .button');
		await page.waitForTimeout(500);
		for (const problem of await check(page)) tell(where, problem);
		await context.close();
	}
	await browser.close();
	server.close();
	console.log(wrong ? `${wrong} problems` : 'Everything is fine');
	process.exitCode = wrong ? 1 : 0;
});

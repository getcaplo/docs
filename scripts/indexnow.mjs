// Submits docs.caplo.si URLs to IndexNow (Bing, Yandex, Seznam, Naver, Yep).
// node scripts/indexnow.mjs                 every URL in the live sitemap
// node scripts/indexnow.mjs --changed REV   pages whose source changed, was added or was removed since REV
// node scripts/indexnow.mjs URL...          the given URLs
import { execFileSync } from 'node:child_process';

const host = 'docs.caplo.si';
const key = '90f1f779a8669e046e26c12a35b2c2db';
const keyLocation = `https://${host}/${key}.txt`;
const contentDir = 'src/content/docs/';

async function locs(url) {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
	return [...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(([, loc]) => loc);
}

async function sitemapUrls() {
	const sitemaps = await locs(`https://${host}/sitemap-index.xml`);
	return (await Promise.all(sitemaps.map(locs))).flat();
}

function changedUrls(rev) {
	const files = execFileSync('git', ['diff', '--name-only', '--no-renames', rev, 'HEAD', '--', contentDir], { encoding: 'utf8' });
	return files
		.split('\n')
		.filter((file) => /\.mdx?$/.test(file))
		.map((file) => {
			const slug = file.slice(contentDir.length).replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '');
			return `https://${host}/${slug ? `${slug}/` : ''}`;
		});
}

const args = process.argv.slice(2);
let urlList;
if (args[0] === '--changed') {
	if (!args[1]) throw new Error('--changed needs a git revision');
	urlList = changedUrls(args[1]);
} else {
	urlList = args.length ? args : await sitemapUrls();
}
for (const url of urlList) {
	if (new URL(url).host !== host) throw new Error(`not a ${host} URL: ${url}`);
}
if (!urlList.length) {
	console.log('No URLs to submit.');
	process.exit(0);
}

const keyResponse = await fetch(keyLocation);
if (!keyResponse.ok || (await keyResponse.text()).trim() !== key) {
	throw new Error(`key file not live at ${keyLocation}`);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
	method: 'POST',
	headers: { 'Content-Type': 'application/json; charset=utf-8' },
	body: JSON.stringify({ host, key, keyLocation, urlList }),
});
console.log(`IndexNow: HTTP ${response.status} for ${urlList.length} URL(s)`);
urlList.forEach((url) => console.log(`  ${url}`));
if (response.status !== 200 && response.status !== 202) {
	throw new Error(await response.text());
}

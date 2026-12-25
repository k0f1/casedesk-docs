import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = file => readFileSync('build/' + file, 'utf8');
const origin = 'https://docs.getcasedesk.com';
const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert(urls.length > 0);
assert.equal(new Set(urls).size, urls.length);
assert(!urls.includes(origin + '/markdown-page'));
for (const url of urls) {
  const {pathname} = new URL(url);
  assert.equal(url, origin + pathname);
  read(pathname === '/' ? 'index.html' : pathname.slice(1) + '.html');
}
const sources = new Set();
for (const line of read('_redirects').trim().split(/\r?\n/)) {
  const [source, target, status] = line.split(/\s+/);
  assert.equal(status, '301');
  assert(!sources.has(source), source);
  sources.add(source);
  assert(!urls.includes(origin + source), source);
  const [path, anchor] = target.split('#');
  assert(urls.includes(origin + path), path);
  if (anchor) {
    const html = read(path.slice(1) + '.html');
    assert(html.includes('id=' + anchor + '>') || html.includes('id="' + anchor + '"'), anchor);
  }
}
console.log(urls.length, 'canonical pages and', sources.size, 'redirects verified');
